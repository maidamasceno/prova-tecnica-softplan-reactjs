import api from '../services/api';

import { type ICreateFormDataProps } from '../common/interfaces/createUserFormData';

export const createUser = async (
  newUser: ICreateFormDataProps,
): Promise<void> => {
  await api.post('/users', newUser);
};
