import React, { createContext, useCallback, useContext, useState } from 'react';

import { type IUserWithoutPasswordProps } from '../common/interfaces/userWithoutPassword';

import { verifyCredentials } from '../utils/verifyCredentials';

interface ISignInCredentialsProps {
  email: string;
  password: string;
}

interface IAuthStateProps {
  loggedUser: IUserWithoutPasswordProps;
}

interface IAuthContextProps {
  loggedUser: IUserWithoutPasswordProps;
  signIn: (credentials: ISignInCredentialsProps) => Promise<void>;
  signOut: () => void;
}

interface IAuthProviderProps {
  children: React.ReactNode;
}

const AuthContext = createContext<IAuthContextProps>({} as IAuthContextProps);

const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [data, setData] = useState<IAuthStateProps>(() => {
    const loggedUser = localStorage.getItem('@App:user');

    if (loggedUser) {
      return { loggedUser: JSON.parse(loggedUser) };
    }

    return {} as IAuthStateProps;
  });

  const signIn = useCallback(
    async ({ email, password }: ISignInCredentialsProps) => {
      const loggedUser = await verifyCredentials(email, password);

      if (loggedUser) {
        localStorage.setItem('@App:user', JSON.stringify(loggedUser));
        setData({ loggedUser });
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

  return (
    <AuthContext.Provider
      value={{ loggedUser: data.loggedUser, signIn, signOut }}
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
