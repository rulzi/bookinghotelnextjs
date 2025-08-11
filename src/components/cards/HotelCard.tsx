import { Star, MapPin } from 'lucide-react';
import Link from 'next/link';

interface HotelCardProps {
  hotel: {
    id: number;
    name: string;
    city: string;
    rating: number;
    price?: number;
    image?: string;
    facilities?: string[];
  };
}

export default function HotelCard({ hotel }: HotelCardProps) {
  return (
    <Link href={`/hotels/${hotel.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
        <img
          src={hotel.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400'}
          alt={hotel.name}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{hotel.name}</h3>
          <div className="flex items-center text-gray-600 mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">{hotel.city}</span>
          </div>
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < hotel.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">({hotel.rating})</span>
          </div>
          <div className="flex flex-wrap gap-1 mb-3">
            {hotel.facilities?.slice(0, 3).map((facility) => (
              <span
                key={facility}
                className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
              >
                {facility}
              </span>
            )) || <span className="text-xs text-gray-500">Fasilitas lengkap</span>}
          </div>
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-blue-600">
              Rp {(hotel.price || 500000).toLocaleString()}
            </span>
            <span className="text-sm text-gray-500">/malam</span>
          </div>
        </div>
      </div>
    </Link>
  );
}