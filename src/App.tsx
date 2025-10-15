import React, { useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import Register from './components/Register';
import { RootState, AppDispatch } from './redux/store';
import { login } from './redux/authSlice';
import { fetchProducts, updateStock } from './redux/productSlice';
import { fetchWeather } from './redux/weatherSlice';

const App: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    if (storedToken && !isAuthenticated) {
      dispatch(login(storedToken));
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchProducts());
      dispatch(fetchWeather());
      const productInterval = setInterval(() => dispatch(updateStock()), 5000); // Update stock every 5 seconds
      const weatherInterval = setInterval(() => dispatch(fetchWeather()), 60000); // Update weather every minute
      return () => {
        clearInterval(productInterval);
        clearInterval(weatherInterval);
      };
    }
  }, [dispatch, isAuthenticated]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <Login onLogin={() => {}} /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={isAuthenticated ? <Dashboard searchInputRef={searchInputRef} /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;