import api from '../api/api';









export const fetchInstructors = async (params = {}) => {
  const { page = 1, pageSize = 10, searchTerm } = params;

  const queryParams = {
    pageNumber: page,
    pageSize: pageSize,
  };

  if (searchTerm) {
    queryParams.searchTerm = searchTerm;
  }

  try {
    const response = await api.get('/Instructor', { params: queryParams });
    return response.data;
  } catch (error) {
    console.error('Error fetching instructors:', error);
    throw error;
  }
};
