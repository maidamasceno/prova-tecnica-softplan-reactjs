import api from '../services/api';

import { USERS_PER_PAGE } from '../common/constants/usersPerPage';

export const getTotalPages = async (search: string): Promise<number> => {
  const response = await api.get('/users', {
    params: {
      name_like: search,
    },
  });

  return Math.ceil(response.data.length / USERS_PER_PAGE);
};
