import styled from 'styled-components';

export const Container = styled.button`
  width: 100%;
  height: 56px;

  padding: 0 16px;

  border: 0;
  border-radius: 8px;

  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  font-weight: 500;

  transition: background-color 0.2s;
`;
