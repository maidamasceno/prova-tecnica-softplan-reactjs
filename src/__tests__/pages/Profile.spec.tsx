import React from 'react';
import { fireEvent, render, waitFor, act } from '@testing-library/react';
import MockAdapter from 'axios-mock-adapter';

import { ThemeProvider } from 'styled-components';
import Profile from '../../pages/Profile';
import theme from '../../styles/theme';
import api from '../../services/api';

const apiMock = new MockAdapter(api);

const mockedNavigate = jest.fn();
const mockedSetState = jest.fn();
const mockedSignUp = jest.fn();

jest.mock('react', () => {
  return {
    ...jest.requireActual('react'),
    useState: () => [false, mockedSetState],
  };
});

jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockedNavigate,
    Link: ({ children }: { children: React.ReactNode }) => children,
  };
});

jest.mock('../../hooks/auth', () => {
  return {
    useAuth: () => ({
      loggedUser: {
        id: 'user-id',
        name: 'John Doe',
        email: 'johndoe@example.com',
        role: 'user',
      },
      signOut: mockedSignUp,
    }),
  };
});

describe('Profile Page', () => {
  beforeEach(() => {
    mockedSetState.mockClear();
  });

  it('should be able to show the data of the logged in user', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const spanRole = getByTestId('span-role');
    const nameField = getByPlaceholderText('Nome') as HTMLInputElement;
    const emailField = getByPlaceholderText('E-mail') as HTMLInputElement;

    expect(spanRole.textContent).toEqual('Role: USER');
    expect(nameField.value).toEqual('John Doe');
    expect(emailField.value).toEqual('johndoe@example.com');
  });

  it('should be able to open remove account modal', () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const buttonElement = getByText('Excluir Conta');

    fireEvent.click(buttonElement);

    expect(mockedSetState).toHaveBeenCalledWith(true);
  });

  it('should be able to delete the account', () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const removeAccountButton = getByText('Excluir Conta');

    fireEvent.click(removeAccountButton);

    setTimeout(() => {
      const confirmButton = getByText('Confirmar');
      fireEvent.click(confirmButton);

      expect(mockedSignUp).toHaveBeenCalled();
    });
  });

  it('should be able to open the change password inputs', () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const buttonElement = getByText('Alterar Senha');

    fireEvent.click(buttonElement);

    expect(mockedSetState).toHaveBeenCalledWith(true);
  });

  it('should be able to close the password change inputs by cancel', () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const changePasswordButton = getByText('Alterar Senha');
    fireEvent.click(changePasswordButton);

    setTimeout(() => {
      const cancelChangePasswordButton = getByText('Cancelar');
      fireEvent.click(cancelChangePasswordButton);

      expect(mockedSetState).toHaveBeenCalledTimes(2);
    });
  });

  it('it should to not be possible for a password to be shorter than 8 digits', async () => {
    const { getByPlaceholderText, getByText } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const changePasswordButton = getByText('Alterar Senha');
    fireEvent.click(changePasswordButton);

    setTimeout(async () => {
      const passwordField = getByPlaceholderText('Nova Senha');
      const passwordConfirmationField = getByPlaceholderText(
        'Confirmação da Nova Senha',
      );
      const confirmButton = getByText('Confirmar');

      fireEvent.change(passwordField, { target: { value: '12345' } });
      fireEvent.change(passwordConfirmationField, {
        target: { value: '12345' },
      });
      fireEvent.click(confirmButton);

      await waitFor(async () => {
        await act(async () => {
          expect(mockedSetState).not.toHaveBeenCalled();
        });
      });
    });
  });

  it('it should not be possible for a passwordConfirmation to be different from the password', async () => {
    const { getByPlaceholderText, getByText } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const changePasswordButton = getByText('Alterar Senha');
    fireEvent.click(changePasswordButton);

    setTimeout(async () => {
      const passwordField = getByPlaceholderText('Nova Senha');
      const passwordConfirmationField = getByPlaceholderText(
        'Confirmação da Nova Senha',
      );
      const confirmButton = getByText('Confirmar');

      fireEvent.change(passwordField, { target: { value: '12345678' } });
      fireEvent.change(passwordConfirmationField, {
        target: { value: '12345' },
      });
      fireEvent.click(confirmButton);

      await waitFor(async () => {
        await act(async () => {
          expect(mockedSetState).not.toHaveBeenCalled();
        });
      });
    });
  });

  it('it should be possible to change the password', () => {
    const { getByPlaceholderText, getByText } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const changePasswordButton = getByText('Alterar Senha');
    fireEvent.click(changePasswordButton);

    setTimeout(async () => {
      apiMock.onDelete('/users').reply(200);

      const passwordField = getByPlaceholderText('Nova Senha');
      const passwordConfirmationField = getByPlaceholderText(
        'Confirmação da Nova Senha',
      );
      const confirmButton = getByText('Confirmar');

      fireEvent.change(passwordField, { target: { value: '12345678' } });
      fireEvent.change(passwordConfirmationField, {
        target: { value: '12345678' },
      });
      fireEvent.click(confirmButton);

      await waitFor(async () => {
        await act(async () => {
          expect(mockedSetState).toHaveBeenCalled();
        });
      });
    });
  });
});
