'use client';

import { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Star } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  completed: 'bg-blue-100 text-blue-800',
};

const statusLabels = {
  pending: 'Menunggu',
  confirmed: 'Terkonfirmasi',
  cancelled: 'Dibatalkan',
  completed: 'Selesai',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/bookings');
      setOrders(response.data.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    if (!confirm('Yakin ingin membatalkan pesanan ini?')) return;
    
    try {
      await api.patch(`/bookings/${orderId}/cancel`);
      fetchOrders();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Gagal membatalkan pesanan');
    }
  };

  const handleWriteReview = (hotelId: string, orderId: string) => {
    router.push(`/reviews/write?hotelId=${hotelId}&orderId=${orderId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Pesanan Saya</h1>
      
      {orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Belum ada pesanan</p>
          <Button onClick={() => router.push('/hotels')}>
            Cari Hotel
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order: any) => (
            <div key={order.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {order.hotel?.name}
                    </h3>
                    <div className="flex items-center text-gray-600 mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{order.hotel?.location}</span>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      statusColors[order.status as keyof typeof statusColors]
                    }`}
                  >
                    {statusLabels[order.status as keyof typeof statusLabels]}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <div>
                      <div className="text-sm">Check-in</div>
                      <div className="font-medium">
                        {new Date(order.checkIn).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <div>
                      <div className="text-sm">Check-out</div>
                      <div className="font-medium">
                        {new Date(order.checkOut).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-2" />
                    <div>
                      <div className="text-sm">Tamu</div>
                      <div className="font-medium">{order.guests} orang</div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <div className="text-sm text-gray-600">Tipe Kamar</div>
                      <div className="font-medium">{order.room?.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Total</div>
                      <div className="text-lg font-bold text-blue-600">
                        Rp {(order.total_price || order.totalPrice || 500000).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {order.status === 'pending' && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => router.push(`/payment?bookingId=${order.id}`)}
                        >
                          Bayar
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleCancelOrder(order.id)}
                        >
                          Batalkan
                        </Button>
                      </>
                    )}
                    
                    {order.status === 'completed' && !order.hasReview && (
                      <Button
                        size="sm"
                        onClick={() => handleWriteReview(order.hotel.id, order.id)}
                      >
                        <Star className="w-4 h-4 mr-1" />
                        Tulis Ulasan
                      </Button>
                    )}
                    
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => router.push(`/orders/${order.id}`)}
                    >
                      Detail
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}