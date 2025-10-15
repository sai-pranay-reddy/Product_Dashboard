import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../redux/authSlice'; // Only logout from authSlice
import { addNotification, removeNotification } from '../redux/notificationSlice'; // Correct imports from notificationSlice
import { fetchUserAvatar } from '../redux/userSlice';
import { RootState, AppDispatch } from '../redux/store';

const Navbar: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const notifications = useSelector((state: RootState) => state.notifications.messages);
  const { avatar } = useSelector((state: RootState) => state.user);
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      if (isAuthenticated) {
        dispatch(fetchUserAvatar()); // Refresh avatar periodically
        if (Math.random() > 0.7) {
          const hour = new Date().getHours();
          const message = hour === 12 ? 'Lunch Special: 20% off all items!' : `New offer on ${Math.random() > 0.5 ? 'Product 1' : 'Product 2'}!`;
          dispatch(addNotification(message));
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  const handleBellClick = () => {
    setIsNotificationOpen(!isNotificationOpen);
    if (!isNotificationOpen && notifications.length > 0) {
      dispatch(removeNotification(0)); // Remove the oldest notification on open
    }
  };

  return (
    <nav className="bg-gray-800 p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex space-x-4">
          <Link to="/login" className="hover:text-gray-300">Login</Link>
          <Link to="/register" className="hover:text-gray-300">Register</Link>
          <Link to="/dashboard" className="hover:text-gray-300">Dashboard</Link>
        </div>
        <div className="flex items-center space-x-4">
          <span>{time.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</span>
          {isAuthenticated && (
            <>
              {avatar && <img src={avatar} alt="User Avatar" className="w-10 h-10 rounded-full" />}
              <div className="relative" ref={notificationRef}>
                <span className="cursor-pointer relative" onClick={handleBellClick}>
                  🔔{notifications.length > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">{notifications.length}</span>}
                </span>
                {isNotificationOpen && notifications.length > 0 && (
                  <div className="absolute right-0 mt-2 w-48 bg-white text-black p-2 rounded shadow-lg">
                    {notifications.map((msg, index) => (
                      <p key={index} className="text-sm">{msg}</p>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={handleLogout} className="bg-red-500 p-2 rounded hover:bg-red-600">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;