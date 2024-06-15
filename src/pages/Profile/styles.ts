import styled from 'styled-components';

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

export const Role = styled.div`
  margin: 24px 0 20px 0;
  text-align: center;
`;

export const Form = styled.form``;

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

export const RemoveAccountButton = styled.button`
  background: none;
  border: none;

  display: flex;
  align-items: center;
  margin-top: 12px;

  color: ${({ theme }) => theme.colors.error};
  font-weight: 700;

  svg {
    margin-right: 8px;
  }
`;

export const CancelEditPasswordButton = styled.button`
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

export const ConfirmAndCancelButtons = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;
