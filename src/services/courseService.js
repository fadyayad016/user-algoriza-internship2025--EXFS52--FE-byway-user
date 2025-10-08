import api from '../api/api';






export const getCourses = async (params = {}) => {
  const response = await api.get('/Course', { params });
  return response.data;
};



