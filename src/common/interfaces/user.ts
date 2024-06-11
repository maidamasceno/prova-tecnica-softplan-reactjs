export interface IUserProps {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
}
