import api from '../services/api';

export const removeUser = async (userId: string): Promise<void> => {
  await api.delete(`/users/${userId}`);
};
