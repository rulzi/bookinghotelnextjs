'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { bookingSchema } from '@/lib/validations';
import api from '@/lib/api';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { format } from 'date-fns';

type BookingFormData = {
  checkIn: string;
  checkOut: string;
  guests: number;
};

export default function BookingPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [hotel, setHotel] = useState<any>(null);
  const [room, setRoom] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const hotelId = searchParams.get('hotelId');
  const roomId = searchParams.get('roomId');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setError,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema.omit({ hotelId: true, roomTypeId: true })),
    defaultValues: {
      guests: 1,
    },
  });

  const checkIn = watch('checkIn');
  const checkOut = watch('checkOut');

  useEffect(() => {
    if (hotelId && roomId) {
      fetchBookingData();
    }
  }, [hotelId, roomId]);

  const fetchBookingData = async () => {
    try {
      const [hotelRes, roomsRes] = await Promise.all([
        api.get(`/hotels/${hotelId}`),
        api.get(`/hotels/${hotelId}/rooms`),
      ]);
      
      setHotel(hotelRes.data.data);
      const rooms = roomsRes.data.data || [];
      const selectedRoom = rooms.find((r: any) => r.id.toString() === roomId);
      setRoom(selectedRoom);
    } catch (error) {
      console.error('Error fetching booking data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    if (!checkIn || !checkOut || !room) return 0;
    
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    
    return nights * room.price;
  };

  const onSubmit = async (data: BookingFormData) => {
    setSubmitting(true);
    try {
      const bookingData = {
        hotelId,
        roomTypeId: roomId,
        checkIn: new Date(data.checkIn),
        checkOut: new Date(data.checkOut),
        guests: data.guests,
        totalPrice: calculateTotal(),
      };

      const response = await api.post('/bookings', bookingData);
      router.push(`/payment?bookingId=${response.data.data.id}`);
    } catch (error: any) {
      setError('root', {
        message: error.response?.data?.message || 'Booking gagal',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!hotel || !room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Data tidak ditemukan</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Booking Kamar</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Booking Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-6">Detail Booking</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Check-in"
              type="date"
              {...register('checkIn')}
              error={errors.checkIn?.message}
              min={format(new Date(), 'yyyy-MM-dd')}
            />
            
            <Input
              label="Check-out"
              type="date"
              {...register('checkOut')}
              error={errors.checkOut?.message}
              min={checkIn || format(new Date(), 'yyyy-MM-dd')}
            />
            
            <Input
              label="Jumlah Tamu"
              type="number"
              min="1"
              max="10"
              {...register('guests', { valueAsNumber: true })}
              error={errors.guests?.message}
            />
            
            {errors.root && (
              <p className="text-red-600 text-sm">{errors.root.message}</p>
            )}
            
            <Button type="submit" loading={submitting} className="w-full">
              Lanjut ke Pembayaran
            </Button>
          </form>
        </div>

        {/* Booking Summary */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-6">Ringkasan Booking</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900">{hotel.name}</h3>
              <p className="text-gray-600">{hotel.city}</p>
            </div>
            
            <div className="border-t pt-4">
              <h4 className="font-medium text-gray-900">{room.name}</h4>
              <p className="text-gray-600">{room.description}</p>
              <p className="text-lg font-semibold text-blue-600">
                Rp {room.price?.toLocaleString()}/malam
              </p>
            </div>
            
            {checkIn && checkOut && (
              <div className="border-t pt-4">
                <div className="flex justify-between mb-2">
                  <span>Check-in:</span>
                  <span>{format(new Date(checkIn), 'dd MMM yyyy')}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Check-out:</span>
                  <span>{format(new Date(checkOut), 'dd MMM yyyy')}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Lama menginap:</span>
                  <span>
                    {Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))} malam
                  </span>
                </div>
                <div className="flex justify-between text-lg font-semibold border-t pt-2">
                  <span>Total:</span>
                  <span className="text-blue-600">
                    Rp {calculateTotal().toLocaleString()}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}