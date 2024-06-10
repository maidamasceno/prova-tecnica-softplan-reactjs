import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Container = styled.div`
  position: absolute;
  top: 0;

  width: 100%;
  height: 100px;

  display: flex;
  align-items: center;

  background: ${({ theme }) => theme.colors.primary};
`;

export const Content = styled.div`
  min-width: 320px;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 850px) {
    min-width: 700px;
  }
`;

export const Profile = styled.div`
  display: flex;
  flex-direction: column;

  color: ${({ theme }) => theme.colors.white};
`;

export const LinkStyled = styled(Link)`
  text-decoration: none;
  color: ${({ theme }) => theme.colors.white};
  font-weight: 700;

  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

export const Back = styled(Link)`
  display: flex;

  text-decoration: none;
  color: ${({ theme }) => theme.colors.white};

  transition: color 0.2s;

  svg {
    margin-right: 8px;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

export const LogoutButton = styled.button`
  background: none;
  border: none;

  display: flex;
  align-items: center;
  justify-content: center;

  color: ${({ theme }) => theme.colors.white};

  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;
