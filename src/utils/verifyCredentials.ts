import api from '../services/api';

import { type IUserWithoutPasswordProps } from '../common/interfaces/userWithoutPassword';

export const verifyCredentials = async (
  email: string,
  password: string,
): Promise<IUserWithoutPasswordProps> => {
  const response = await api.get('/users', {
    params: {
      email,
      password,
    },
  });

  const { password: userPassword, ...userWithoutPassword } = response.data[0];

  return userWithoutPassword;
};
