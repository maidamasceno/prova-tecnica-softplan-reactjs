import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  align-items: center;
`;

export const InputStyled = styled.input`
  accent-color: ${({ theme }) => theme.colors.primary};
`;

export const InputValue = styled.span`
  margin-left: 8px;
`;
