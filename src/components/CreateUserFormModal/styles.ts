import styled from 'styled-components';

export const Container = styled.div`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;

  display: flex;
  justify-content: center;
  align-items: center;

  background: ${({ theme }) => theme.colors.overlay};
`;

export const Content = styled.div`
  width: 320px;
  min-height: auto;
  padding: 24px 32px;

  background: ${({ theme }) => theme.colors.white};
  border-radius: 8px;

  @media (min-width: 850px) {
    width: 480px;
  }
`;

export const ButtonCloseContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: end;

  margin-bottom: 12px;
`;

export const ButtonClose = styled.button`
  background: transparent;
  border: 0;

  &:hover {
    opacity: 0.8;
  }
`;

export const Title = styled.h1`
  size: 30px;
  color: ${({ theme }) => theme.colors.primary};
  text-align: center;
`;

export const Form = styled.form`
  margin-top: 20px;
`;

export const InputRole = styled.div`
  display: flex;

  margin-bottom: 20px;

  div + div {
    margin-left: 20px;
  }
`;
