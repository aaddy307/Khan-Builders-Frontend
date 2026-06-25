import axiosInstance from './axiosInstance';

export const loginAdmin = async (email, password) => {
  const { data } = await axiosInstance.post('/admin/auth/login', { email, password });
  return data;
};

export const logoutAdmin = async () => {
  const { data } = await axiosInstance.post('/admin/auth/logout');
  return data;
};

export const getMe = async () => {
  const { data } = await axiosInstance.get('/admin/auth/me');
  return data;
};

export const refreshToken = async () => {
  const { data } = await axiosInstance.post('/admin/auth/refresh');
  return data;
};
