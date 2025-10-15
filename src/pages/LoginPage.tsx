import Login from '../components/Login';

const LoginPage = () => {
  const handleLoginSuccess = () => {
    window.location.href = '/dashboard';
  };

  return <Login onLogin={handleLoginSuccess} />;
};

export default LoginPage;