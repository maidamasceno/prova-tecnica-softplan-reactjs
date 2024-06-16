import React, { createContext, useCallback, useContext, useState } from 'react';

import { type IUserProps } from '../common/interfaces/user';

import { verifyCredentials } from '../utils/verifyCredentials';

interface ISignInCredentialsProps {
  email: string;
  password: string;
}

type IUserWithPassword = Omit<IUserProps, 'password'>;

interface IAuthStateProps {
  user: IUserWithPassword;
}

interface IAuthContextProps {
  loggedUser: IUserWithPassword;
  signIn: (credentials: ISignInCredentialsProps) => Promise<void>;
  signOut: () => void;
  updateLoggedUser: (user: IUserWithPassword) => void;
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
      const { password: userPassword, ...user } = await verifyCredentials(
        email,
        password,
      );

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
    (user: IUserWithPassword) => {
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
