import axiosInstance from './axiosInstance';

export const getPlaces = async (params = {}) => {
  const { data } = await axiosInstance.get('/admin/places', { params });
  return data;
};

export const getAllPlaces = async () => {
  const { data } = await axiosInstance.get('/admin/places/all');
  return data;
};

export const getPlaceById = async (id) => {
  const { data } = await axiosInstance.get(`/admin/places/${id}`);
  return data;
};

export const createPlace = async (placeData) => {
  const { data } = await axiosInstance.post('/admin/places', placeData);
  return data;
};

export const updatePlace = async (id, placeData) => {
  const { data } = await axiosInstance.put(`/admin/places/${id}`, placeData);
  return data;
};

export const deletePlace = async (id) => {
  const { data } = await axiosInstance.delete(`/admin/places/${id}`);
  return data;
};
