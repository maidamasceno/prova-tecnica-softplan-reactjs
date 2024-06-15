import api from '../services/api';

export const verifyEmail = async (email: string): Promise<boolean> => {
  const response = await api.get('/users', {
    params: {
      email,
    },
  });

  return !!response.data[0];
};
