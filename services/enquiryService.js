import axiosInstance from './axiosInstance';

export const getEnquiries = async (params = {}) => {
  const { data } = await axiosInstance.get('/admin/enquiries', { params });
  return data;
};

export const getEnquiryById = async (id) => {
  const { data } = await axiosInstance.get(`/admin/enquiries/${id}`);
  return data;
};

export const updateEnquiry = async (id, enquiryData) => {
  const { data } = await axiosInstance.put(`/admin/enquiries/${id}`, enquiryData);
  return data;
};

export const deleteEnquiry = async (id) => {
  const { data } = await axiosInstance.delete(`/admin/enquiries/${id}`);
  return data;
};
