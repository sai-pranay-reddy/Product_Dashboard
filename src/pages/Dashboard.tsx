import React, { useRef, useCallback, useLayoutEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../redux/productSlice';
import { addNotification } from '../redux/notificationSlice';
import { RootState, AppDispatch } from '../redux/store';

const Dashboard: React.FC<{ searchInputRef: React.RefObject<HTMLInputElement> }> = ({ searchInputRef }) => {
  const dispatch: AppDispatch = useDispatch();
  const { items, favorites, status, error } = useSelector((state: RootState) => state.products);
  const { temperature, status: weatherStatus, error: weatherError } = useSelector((state: RootState) => state.weather);
  const { token } = useSelector((state: RootState) => state.auth);
  const notifications = useSelector((state: RootState) => state.notifications.messages);
  const [searchTerm, setSearchTerm] = useState('');
  const [greeting, setGreeting] = useState('');

  useLayoutEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening');
  }, [searchInputRef]);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const filteredProducts = items.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToCart = (id: number) => {
    const product = items.find(p => p.id === id);
    if (product && product.stock > 0) {
      dispatch(addNotification(`Added ${product.title} to your cart!`));
      // Simulate cart action (in real app, this would update a cart slice)
    } else {
      dispatch(addNotification('Out of stock!'));
    }
  };

  if (status === 'loading' || weatherStatus === 'loading') return <div className="text-center mt-10">Loading...</div>;
  if (status === 'failed') return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (weatherStatus === 'failed') return <div className="text-center mt-10 text-red-500">{weatherError}</div>;

  const totalProducts = items.length;
  const totalFavorites = favorites.length;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">E-Commerce Dashboard</h1>
      <div className="mb-6 p-4 bg-gray-100 rounded">
        <p>{greeting}, [Your Name]! (Token: {token})</p>
        <p>Total Products: {totalProducts}</p>
        <p>Total Favorites: {totalFavorites}</p>
        {temperature !== null && <p>Current Temperature: {temperature}°C (Hyderabad)</p>}
      </div>
      <input
        ref={searchInputRef}
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search products..."
        className="w-full p-2 mb-4 border rounded"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="border p-4 rounded">
            <h3 className="font-bold">{product.title}</h3>
            <p>${product.price}</p>
            {product.image && <img src={product.image} alt={product.title} className="w-20 h-20 object-cover mt-2" />}
            <p>Stock: {product.stock}</p>
            <div className="mt-2 space-x-2">
              <button
                onClick={() => dispatch(toggleFavorite(product.id))}
                className={`p-1 rounded ${favorites.includes(product.id) ? 'bg-red-500' : 'bg-gray-300'} text-white`}
              >
                {favorites.includes(product.id) ? 'Unfavorite' : 'Favorite'}
              </button>
              <button
                onClick={() => handleAddToCart(product.id)}
                className="bg-green-500 p-1 rounded text-white hover:bg-green-600"
                disabled={product.stock === 0}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;