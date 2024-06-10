import styled from 'styled-components';
import { Link } from 'react-router-dom';

import signInBackgroundImg from '../../assets/sign-up-background.svg';

export const Container = styled.div`
  height: 100vh;

  display: flex;
  align-items: stretch;
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;
  padding: 0 30px;

  background: ${({ theme }) => theme.colors.background};

  @media (min-width: 850px) {
    max-width: 480px;
    padding: 0 48px;
  }

  @media (min-width: 1200px) {
    max-width: 700px;
    padding: 0 120px;
  }
`;

export const Title = styled.h1`
  size: 30px;
  text-align: center;
  color: ${({ theme }) => theme.colors.primary};
`;

export const Form = styled.form`
  width: 100%;
  max-width: 480px;
  padding: 32px 0;
`;

export const SignInLink = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  a {
    margin-left: 4px;
    font-weight: 700;
  }
`;

export const LinkStyled = styled(Link)`
  display: flex;
  align-items: center;

  text-decoration: none;
  color: ${({ theme }) => theme.colors.primary};

  transition: opacity 0.2s;

  svg {
    margin-right: 4px;
  }

  &:hover {
    opacity: 0.8;
  }
`;

export const Background = styled.div`
  flex: 1;
  background: url(${signInBackgroundImg}) no-repeat center;
  background-size: 600px;

  display: none;

  @media (min-width: 850px) {
    display: block;
  }

  @media (max-width: 1200px) {
    background-size: 480px;
  }
`;
