import styled from 'styled-components';

export const Container = styled.div`
  height: 100vh;

  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 160px 30px 0 30px;
`;

export const Title = styled.h1`
  size: 30px;
  color: ${({ theme }) => theme.colors.primary};
`;

export const Role = styled.div`
  margin-top: 24px;
`;

export const Form = styled.form`
  width: 100%;
  max-width: 480px;
  padding: 32px 0;
`;

export const EditPasswordButton = styled.button`
  background: none;
  border: none;

  display: flex;
  align-items: center;

  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;

  svg {
    margin-right: 8px;
  }
`;

export const CancelEditPasswordButton = styled.button`
  width: 100%;
  margin-top: 24px;

  display: flex;
  align-items: center;
  justify-content: center;

  background: none;
  border: none;

  color: ${({ theme }) => theme.colors.secondary};

  transition: opacity 0.2s;

  &:hover {
    opacity: 0.8;
  }
`;
