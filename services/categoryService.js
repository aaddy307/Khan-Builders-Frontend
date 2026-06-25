import axiosInstance from './axiosInstance';

export const getCategories = async (params = {}) => {
  const { data } = await axiosInstance.get('/admin/categories', { params });
  return data;
};

export const getAllCategories = async () => {
  const { data } = await axiosInstance.get('/admin/categories/all');
  return data;
};

export const getCategoryById = async (id) => {
  const { data } = await axiosInstance.get(`/admin/categories/${id}`);
  return data;
};

export const createCategory = async (categoryData) => {
  const { data } = await axiosInstance.post('/admin/categories', categoryData);
  return data;
};

export const updateCategory = async (id, categoryData) => {
  const { data } = await axiosInstance.put(`/admin/categories/${id}`, categoryData);
  return data;
};

export const deleteCategory = async (id) => {
  const { data } = await axiosInstance.delete(`/admin/categories/${id}`);
  return data;
};
