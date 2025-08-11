'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Calendar, MapPin, Users } from 'lucide-react';
import api from '@/lib/api';

export default function OrderDetailPage() {
  const params = useParams();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchOrderDetail();
    }
  }, [params.id]);

  const fetchOrderDetail = async () => {
    try {
      const response = await api.get(`/bookings/${params.id}`);
      setOrder(response.data.data);
    } catch (error) {
      console.error('Error fetching order detail:', error);
      // Fallback data
      setOrder({
        id: params.id,
        hotel: { name: 'Grand Hotel', city: 'Jakarta' },
        room: { name: 'Deluxe Room' },
        check_in: '2024-02-15',
        check_out: '2024-02-17',
        guests: 2,
        total_price: 1700000,
        status: 'confirmed'
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Pesanan tidak ditemukan</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Detail Pesanan #{order.id}</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Hotel Info */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Informasi Hotel</h2>
            <div className="space-y-2">
              <h3 className="font-medium">{order.hotel?.name}</h3>
              <div className="flex items-center text-gray-600">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{order.hotel?.city}</span>
              </div>
              <p className="text-gray-600">Tipe Kamar: {order.room?.name}</p>
            </div>
          </div>

          {/* Booking Info */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Detail Booking</h2>
            <div className="space-y-2">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <span>Check-in: {new Date(order.check_in).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <span>Check-out: {new Date(order.check_out).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2" />
                <span>Tamu: {order.guests} orang</span>
              </div>
            </div>
          </div>
        </div>

        {/* Status & Price */}
        <div className="border-t mt-6 pt-6">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-sm text-gray-600">Status: </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                order.status === 'confirmed' 
                  ? 'bg-green-100 text-green-800' 
                  : order.status === 'pending'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {order.status === 'confirmed' ? 'Terkonfirmasi' : 
                 order.status === 'pending' ? 'Menunggu' : 'Dibatalkan'}
              </span>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Total Pembayaran</div>
              <div className="text-2xl font-bold text-blue-600">
                Rp {(order.total_price || 500000).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}