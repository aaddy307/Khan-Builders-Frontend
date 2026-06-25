import axiosInstance from './axiosInstance';

export const getContact = async () => {
  const { data } = await axiosInstance.get('/admin/contact');
  return data;
};

export const updateContact = async (contactData) => {
  const { data } = await axiosInstance.put('/admin/contact', contactData);
  return data;
};
