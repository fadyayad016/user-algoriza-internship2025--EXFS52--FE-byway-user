

import api from '../api/api';





export const fetchCategories = async () => {
  try {
    const response = await api.get('/Category');
    
    return response.data; 

  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};
