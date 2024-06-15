import api from '../services/api';

import { USERS_PER_PAGE } from '../common/constants/usersPerPage';
import { type IUserProps } from '../common/interfaces/user';

export const getUsers = async (
  search: string,
  currentPage: number,
): Promise<IUserProps[]> => {
  const response = await api.get('/users', {
    params: {
      name_like: search,
      _sort: 'name',
      _order: 'asc',
      _page: currentPage,
      _limit: USERS_PER_PAGE,
    },
  });

  return response.data;
};
