import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../redux/productSlice';
import { RootState } from '../redux/store';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.products.favorites);

  const isFavorite = favorites.includes(product.id);

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(product.id));
  };

  return (
    <div className="border p-4 m-2 rounded-lg shadow">
      <img src={product.image} alt={product.title} className="w-32 h-32 mx-auto" />
      <h3 className="text-lg font-semibold">{product.title}</h3>
      <p className="text-gray-600">${product.price}</p>
      <button
        onClick={handleToggleFavorite}
        className={`mt-2 p-2 rounded ${isFavorite ? 'bg-red-500' : 'bg-gray-300'} text-white`}
      >
        {isFavorite ? 'Unfavorite' : 'Favorite'}
      </button>
    </div>
  );
};

export default ProductCard;