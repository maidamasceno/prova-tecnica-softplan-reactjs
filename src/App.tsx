import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import { AuthProvider } from './hooks/auth';

import GlobalStyle from './styles/global';
import theme from './styles/theme';

import AppRoutes from './routes';

const App: React.FC = () => (
  <ThemeProvider theme={theme}>
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>

    <GlobalStyle />
  </ThemeProvider>
);

export default App;
