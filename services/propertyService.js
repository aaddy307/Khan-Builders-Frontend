import axiosInstance from './axiosInstance';

export const getProperties = async (params = {}) => {
  const { data } = await axiosInstance.get('/admin/properties', { params });
  return data;
};

export const getPropertyById = async (id) => {
  const { data } = await axiosInstance.get(`/admin/properties/${id}`);
  return data;
};

export const createProperty = async (propertyData) => {
  const { data } = await axiosInstance.post('/admin/properties', propertyData);
  return data;
};

export const updateProperty = async (id, propertyData) => {
  const { data } = await axiosInstance.put(`/admin/properties/${id}`, propertyData);
  return data;
};

export const deleteProperty = async (id) => {
  const { data } = await axiosInstance.delete(`/admin/properties/${id}`);
  return data;
};

export const toggleFeatured = async (id) => {
  const { data } = await axiosInstance.patch(`/admin/properties/${id}/toggle-featured`);
  return data;
};

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  const { data } = await axiosInstance.post('/admin/properties/upload-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};
