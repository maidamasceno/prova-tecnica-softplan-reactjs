import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react';
import MockAdapter from 'axios-mock-adapter';

import { ThemeProvider } from 'styled-components';
import SignUp from '../../pages/SignUp';
import theme from '../../styles/theme';
import api from '../../services/api';

const apiMock = new MockAdapter(api);

const mockedNavigate = jest.fn();
const mockedSetError = jest.fn();

jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockedNavigate,
    Link: ({ children }: { children: React.ReactNode }) => children,
  };
});

jest.mock('react-hook-form', () => {
  const module = jest.requireActual('react-hook-form');
  return {
    ...module,
    useForm: () => ({
      ...module.useForm(),
      setError: mockedSetError,
    }),
  };
});

describe('SignUp page', () => {
  beforeEach(() => {
    mockedNavigate.mockClear();
  });

  it('should be able to sign up', async () => {
    const { getByPlaceholderText, getByText } = render(
      <ThemeProvider theme={theme}>
        <SignUp />
      </ThemeProvider>,
    );

    apiMock.onGet('/users').reply(200, false);
    apiMock.onPost('/users').reply(200);

    const nameField = getByPlaceholderText('Nome');
    const emailField = getByPlaceholderText('E-mail');
    const passwordField = getByPlaceholderText('Senha');
    const buttonElement = getByText('Cadastrar');

    fireEvent.change(nameField, { target: { value: 'John Doe' } });
    fireEvent.change(emailField, { target: { value: 'johndoe@example.com' } });
    fireEvent.change(passwordField, { target: { value: '12345678' } });

    fireEvent.click(buttonElement);

    await waitFor(async () => {
      expect(mockedNavigate).toHaveBeenCalledWith('/');
    });
  });

  it('should not be able to sign up with invalid data', async () => {
    const { getByPlaceholderText, getByText } = render(
      <ThemeProvider theme={theme}>
        <SignUp />
      </ThemeProvider>,
    );

    apiMock.onGet('/users').reply(200, false);
    apiMock.onPost('/users').reply(400);

    const nameField = getByPlaceholderText('Nome');
    const emailField = getByPlaceholderText('E-mail');
    const passwordField = getByPlaceholderText('Senha');
    const buttonElement = getByText('Cadastrar');

    fireEvent.change(nameField, { target: { value: 'John Doe' } });
    fireEvent.change(emailField, { target: { value: 'not-valid-email' } });
    fireEvent.change(passwordField, { target: { value: '12345678' } });

    fireEvent.click(buttonElement);

    await waitFor(async () => {
      expect(mockedNavigate).not.toHaveBeenCalled();
    });
  });

  it('it should not be possible to log in if password less than 8 digits', async () => {
    const { getByPlaceholderText, getByText } = render(
      <ThemeProvider theme={theme}>
        <SignUp />
      </ThemeProvider>,
    );

    apiMock.onGet('/users').reply(200, false);
    apiMock.onPost('/users').reply(400);

    const nameField = getByPlaceholderText('Nome');
    const emailField = getByPlaceholderText('E-mail');
    const passwordField = getByPlaceholderText('Senha');
    const buttonElement = getByText('Cadastrar');

    fireEvent.change(nameField, { target: { value: 'John Doe' } });
    fireEvent.change(emailField, { target: { value: 'johndoe@example.com' } });
    fireEvent.change(passwordField, { target: { value: '12345' } });

    fireEvent.click(buttonElement);

    await waitFor(async () => {
      await act(async () => {
        expect(mockedNavigate).not.toHaveBeenCalled();
      });
    });
  });
});
