import Cookies from 'js-cookie';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'guest' | 'hotel_admin' | 'super_admin';
}

export const setAuth = (token: string, user: User) => {
  Cookies.set('token', token, { expires: 7, secure: true, sameSite: 'strict' });
  Cookies.set('user', JSON.stringify(user), { expires: 7, secure: true, sameSite: 'strict' });
};

export const getUser = (): User | null => {
  const userStr = Cookies.get('user');
  if (!userStr || userStr === 'undefined') return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

export const logout = () => {
  Cookies.remove('token');
  Cookies.remove('user');
  window.location.href = '/login';
};

export const isAuthenticated = () => {
  return !!Cookies.get('token');
};

export const hasRole = (role: string) => {
  const user = getUser();
  return user?.role === role;
};