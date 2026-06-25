import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const publicApi = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const getPublicProperties = async (params = {}) => {
  const { data } = await publicApi.get('/public/properties', { params });
  return data;
};

export const getFeaturedProperties = async () => {
  const { data } = await publicApi.get('/public/properties/featured');
  return data;
};

export const getPublicPropertyBySlug = async (slug) => {
  const { data } = await publicApi.get(`/public/properties/${slug}`);
  return data;
};

export const getPublicCategories = async () => {
  const { data } = await publicApi.get('/public/categories');
  return data;
};

export const getPublicPlaces = async () => {
  const { data } = await publicApi.get('/public/places');
  return data;
};

export const getPublicContact = async () => {
  const { data } = await publicApi.get(`/public/contact?t=${Date.now()}`);
  return data;
};

export const submitEnquiry = async (enquiryData) => {
  const { data } = await publicApi.post('/public/enquiries', enquiryData);
  return data;
};
