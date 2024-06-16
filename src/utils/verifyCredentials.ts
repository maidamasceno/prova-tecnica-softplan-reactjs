import api from '../services/api';

import { type IUserProps } from '../common/interfaces/user';

export const verifyCredentials = async (
  email: string,
  password: string,
): Promise<IUserProps> => {
  const response = await api.get('/users', {
    params: {
      email,
      password,
    },
  });

  return response.data[0];
};
