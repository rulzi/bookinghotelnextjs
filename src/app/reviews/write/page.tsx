'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Star } from 'lucide-react';
import { reviewSchema } from '@/lib/validations';
import api from '@/lib/api';
import Button from '@/components/ui/Button';

type ReviewFormData = {
  rating: number;
  comment: string;
};

export default function WriteReviewPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [hotel, setHotel] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating] = useState(0);

  const hotelId = searchParams.get('hotelId');
  const orderId = searchParams.get('orderId');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    setError,
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
  });

  useEffect(() => {
    if (hotelId) {
      fetchHotel();
    }
  }, [hotelId]);

  useEffect(() => {
    setValue('rating', rating);
  }, [rating, setValue]);

  const fetchHotel = async () => {
    try {
      const response = await api.get(`/hotels/${hotelId}`);
      setHotel(response.data.data);
    } catch (error) {
      console.error('Error fetching hotel:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: ReviewFormData) => {
    setSubmitting(true);
    try {
      await api.post(`/hotels/${hotelId}/reviews`, {
        ...data,
        orderId,
      });
      
      router.push('/orders?success=review');
    } catch (error: any) {
      setError('root', {
        message: error.response?.data?.message || 'Gagal mengirim ulasan',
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

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Hotel tidak ditemukan</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Tulis Ulasan</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">{hotel.name}</h2>
          <p className="text-gray-600">{hotel.location}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating
            </label>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            {errors.rating && (
              <p className="mt-1 text-sm text-red-600">{errors.rating.message}</p>
            )}
          </div>

          {/* Comment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ulasan
            </label>
            <textarea
              {...register('comment')}
              rows={5}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Ceritakan pengalaman Anda menginap di hotel ini..."
            />
            {errors.comment && (
              <p className="mt-1 text-sm text-red-600">{errors.comment.message}</p>
            )}
          </div>

          {errors.root && (
            <p className="text-red-600 text-sm">{errors.root.message}</p>
          )}

          <div className="flex gap-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.back()}
            >
              Batal
            </Button>
            <Button type="submit" loading={submitting}>
              Kirim Ulasan
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}