import { renderHook, act } from '@testing-library/react-hooks';
import MockAdapter from 'axios-mock-adapter';

import { useAuth, AuthProvider } from '../../hooks/auth';
import api from '../../services/api';

const apiMock = new MockAdapter(api);

describe('Auth hook', () => {
  it('should be able to sign in', async () => {
    const apiResponse = {
      id: 'user-id',
      name: 'John Doe',
      email: 'johndoe@example.com',
      role: 'user',
    };

    apiMock.onGet('/users').reply(200, apiResponse);

    setTimeout(async () => {
      const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');

      const { result, waitForNextUpdate } = renderHook(() => useAuth(), {
        wrapper: AuthProvider,
      });

      result.current.signIn({
        email: 'johndoe@example.com',
        password: '12345678',
      });

      await waitForNextUpdate();

      expect(setItemSpy).toHaveBeenCalledWith(
        '@App:user',
        JSON.stringify(apiResponse),
      );

      expect(result.current.loggedUser.email).toEqual('johndoe@example.com');
    });
  });

  it('should restore saved data from storage when auth inits', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(key => {
      switch (key) {
        case '@App:user':
          return JSON.stringify({
            id: 'user-id',
            name: 'John Doe',
            email: 'johndoe@example.com',
            role: 'user',
          });
        default:
          return null;
      }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    expect(result.current.loggedUser.email).toEqual('johndoe@example.com');
  });

  it('should be able to sign out', async () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(key => {
      switch (key) {
        case '@App:user':
          return JSON.stringify({
            id: 'user-id',
            name: 'John Doe',
            email: 'johndoe@example.com',
            role: 'user',
          });
        default:
          return null;
      }
    });

    const removeItemSpy = jest.spyOn(Storage.prototype, 'removeItem');

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    act(() => {
      result.current.signOut();
    });

    expect(removeItemSpy).toHaveBeenCalledTimes(1);
    expect(result.current.loggedUser).toBeUndefined();
  });
});
