import { type IUserProps } from './user';

export type ICreateFormDataProps = Omit<IUserProps, 'id'>;
