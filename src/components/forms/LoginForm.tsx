'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@/lib/validations';
import { setAuth } from '@/lib/auth';
import api from '@/lib/api';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', data);
      console.log('Login response:', response.data);
      const { access_token, user } = response.data.data || response.data;
      
      setAuth(access_token, user);
      
      // Force navbar refresh
      window.dispatchEvent(new Event('storage'));
      
      // Redirect based on role
      if (user.role === 'super_admin') {
        router.push('/admin/dashboard');
      } else if (user.role === 'hotel_admin') {
        router.push('/hotel-admin/dashboard');
      } else {
        router.push('/');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      setError('root', {
        message: error.response?.data?.message || error.message || 'Login gagal',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
      />
      
      <Input
        label="Password"
        type="password"
        {...register('password')}
        error={errors.password?.message}
      />
      
      {errors.root && (
        <p className="text-red-600 text-sm">{errors.root.message}</p>
      )}
      
      <Button type="submit" loading={loading} className="w-full">
        Masuk
      </Button>
    </form>
  );
}