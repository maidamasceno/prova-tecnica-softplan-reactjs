import React from 'react';
import { fireEvent, render } from '@testing-library/react';

import { ThemeProvider } from 'styled-components';
import NotFound from '../../pages/NotFound';
import theme from '../../styles/theme';

const mockedNavigate = jest.fn();

jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockedNavigate,
  };
});

describe('NotFound Page', () => {
  it('should be able to navigate to login', () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <NotFound />
      </ThemeProvider>,
    );

    const returnButton = getByText('Voltar a Web');

    fireEvent.click(returnButton);

    expect(mockedNavigate).toHaveBeenCalledWith('/');
  });
});
