import styled from 'styled-components';

import Button from '../../components/Button';

export const Container = styled.div`
  height: 100vh;

  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 160px 30px 0 30px;
`;

export const Content = styled.div`
  width: 320px;

  @media (min-width: 850px) {
    width: 700px;
  }
`;

export const Title = styled.h1`
  size: 30px;
  color: ${({ theme }) => theme.colors.primary};
  text-align: center;
`;

export const Actions = styled.div`
  margin-top: 20px;

  display: flex;
  flex-direction: column;
`;

export const Form = styled.form``;

export const ButtonStyled = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;

  height: 32px;
  margin: -12px 0 12px 0;
`;

export const UsersList = styled.ul`
  list-style: none;
  padding-bottom: 30px;

  li + li {
    margin-top: 8px;
  }
`;
