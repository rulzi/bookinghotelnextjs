'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Star, MapPin, Wifi, Car, Coffee, Utensils } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/Button';
import { isAuthenticated } from '@/lib/auth';

const facilityIcons: { [key: string]: any } = {
  wifi: Wifi,
  parking: Car,
  breakfast: Coffee,
  restaurant: Utensils,
};

export default function HotelDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [hotel, setHotel] = useState<any>(null);
  const [rooms, setRooms] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchHotelDetail();
    }
  }, [params.id]);

  const fetchHotelDetail = async () => {
    try {
      const [hotelRes, roomsRes, reviewsRes] = await Promise.all([
        api.get(`/hotels/${params.id}`),
        api.get(`/hotels/${params.id}/rooms`),
        api.get(`/hotels/${params.id}/reviews`),
      ]);
      
      setHotel(hotelRes.data.data);
      setRooms(roomsRes.data.data || []);
      setReviews(reviewsRes.data.data || []);
    } catch (error) {
      console.error('Error fetching hotel detail:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookRoom = (roomId: string) => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    router.push(`/booking?hotelId=${params.id}&roomId=${roomId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Hotel tidak ditemukan</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hotel Header */}
      <div className="mb-8">
        <img
          src={hotel.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600'}
          alt={hotel.name}
          className="w-full h-64 md:h-96 object-cover rounded-lg mb-6"
        />
        
        <div className="flex flex-col md:flex-row md:justify-between md:items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{hotel.name}</h1>
            <div className="flex items-center text-gray-600 mb-4">
              <MapPin className="w-5 h-5 mr-2" />
              <span>{hotel.location}</span>
            </div>
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < hotel.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  }`}
                />
              ))}
              <span className="ml-2 text-gray-600">({hotel.rating}/5)</span>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600">
              Rp {(rooms[0]?.price || 500000).toLocaleString()}
            </div>
            <div className="text-gray-500">mulai dari /malam</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Description */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Tentang Hotel</h2>
            <p className="text-gray-700">{hotel.description}</p>
          </div>

          {/* Facilities */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Fasilitas</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {hotel.facilities?.map((facility: string) => {
                const Icon = facilityIcons[facility.toLowerCase()] || Coffee;
                return (
                  <div key={facility} className="flex items-center">
                    <Icon className="w-5 h-5 mr-2 text-blue-600" />
                    <span className="capitalize">{facility}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Room Types */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Tipe Kamar</h2>
            <div className="space-y-4">
              {rooms.map((room: any) => (
                <div key={room.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-medium">{room.name}</h3>
                    <div className="text-right">
                      <div className="text-xl font-bold text-blue-600">
                        Rp {room.price?.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">/malam</div>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-3">{room.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      Tersedia: {room.available} kamar
                    </span>
                    <Button
                      onClick={() => handleBookRoom(room.id)}
                      disabled={room.available === 0}
                    >
                      {room.available === 0 ? 'Penuh' : 'Pesan Sekarang'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar - Reviews */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Ulasan Tamu</h2>
            <div className="space-y-4">
              {reviews.slice(0, 5).map((review: any) => (
                <div key={review.id} className="border-b pb-4">
                  <div className="flex items-center mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">{review.user?.name}</span>
                  </div>
                  <p className="text-sm text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}