import { type IUserProps } from './user';

export type IUserWithoutPasswordProps = Omit<IUserProps, 'password'>;
