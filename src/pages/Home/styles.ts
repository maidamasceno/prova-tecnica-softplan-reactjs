import styled from 'styled-components';

export const Container = styled.div`
  height: 100vh;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const Title = styled.h1`
  size: 30px;
  text-align: center;
  color: ${({ theme }) => theme.colors.primary};
`;
