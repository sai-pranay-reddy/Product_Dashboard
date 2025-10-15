import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Changed <a> to <Link>
import { useDispatch } from 'react-redux';
import { login } from '../redux/authSlice'; // Assuming login is now exported

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const validUsers = JSON.parse(localStorage.getItem('users') || '[]');
    if (validUsers.some((user: { email: string }) => user.email === email)) {
      setError('Email already registered. Please use a different email.');
      return;
    }
    const newUser = { email, password };
    validUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(validUsers));
    const token = 'static-token-123';
    dispatch(login(token));
    localStorage.setItem('authToken', token);
    navigate('/login');
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full p-2 mb-4 border rounded"
          required
          autoComplete="username"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full p-2 mb-4 border rounded"
          required
          autoComplete="new-password"
        />
        <button type="submit" className="w-full p-2 bg-green-500 text-white rounded">
          Register
        </button>
        <p className="mt-2 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-500 underline">Login</Link> {/* Changed <a> to <Link> */}
        </p>
      </form>
    </div>
  );
};

export default Register;