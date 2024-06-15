/* eslint-disable @typescript-eslint/consistent-type-assertions */
import React, { createContext, useCallback, useContext, useState } from 'react';

import { type IUserProps } from '../common/interfaces/user';

import api from '../services/api';

interface ISignInCredentialsProps {
  email: string;
  password: string;
}

interface IAuthStateProps {
  user: IUserProps;
}

interface IAuthContextProps {
  loggedUser: IUserProps;
  signIn: (credentials: ISignInCredentialsProps) => Promise<void>;
  signOut: () => void;
  updateLoggedUser: (user: IUserProps) => void;
}

interface IAuthProviderProps {
  children: React.ReactNode;
}

const AuthContext = createContext<IAuthContextProps>({} as IAuthContextProps);

const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [data, setData] = useState<IAuthStateProps>(() => {
    const user = localStorage.getItem('@App:user');

    if (user) {
      return { user: JSON.parse(user) };
    }

    return {} as IAuthStateProps;
  });

  const signIn = useCallback(
    async ({ email, password }: ISignInCredentialsProps) => {
      const response = await api.get('/users', {
        params: {
          email,
          password,
        },
      });

      const user = response.data[0];

      if (user) {
        localStorage.setItem('@App:user', JSON.stringify(user));
        setData({ user });
      } else {
        throw new Error();
      }
    },
    [],
  );

  const signOut = useCallback(() => {
    localStorage.removeItem('@App:user');

    setData({} as IAuthStateProps);
  }, []);

  const updateLoggedUser = useCallback(
    (user: IUserProps) => {
      localStorage.setItem('@App:user', JSON.stringify(user));

      setData({
        user,
      });
    },
    [setData],
  );

  return (
    <AuthContext.Provider
      value={{ loggedUser: data.user, signIn, signOut, updateLoggedUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = (): IAuthContextProps => {
  const context = useContext(AuthContext);
  return context;
};

export { AuthProvider, useAuth };
