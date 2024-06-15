import { type userRoles } from '../enums/userRoles';

export interface IUserProps {
  id: string;
  name: string;
  email: string;
  password: string;
  role: userRoles;
}
