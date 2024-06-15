import api from '../services/api';

import { type IUserProps } from '../common/interfaces/user';

export const updateUser = async (
  userEdited: IUserProps,
): Promise<IUserProps> => {
  const response = await api.put(`/users/${userEdited.id}`, userEdited);

  return response.data;
};
