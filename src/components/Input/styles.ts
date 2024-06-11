import styled, { css } from 'styled-components';

interface IInputContentProps {
  $isFocused: boolean;
  $isError: boolean;
  $isDisabled: boolean;
}

export const Container = styled.div`
  margin-bottom: 20px;
`;

export const InputContent = styled.div<IInputContentProps>`
  display: flex;
  align-items: center;

  width: 100%;
  height: 56px;

  padding: 4px 16px;

  border: 1px solid ${({ theme }) => theme.colors.secondary};
  border-radius: 8px;

  svg {
    margin-right: 16px;
  }

  ${props =>
    props.$isFocused &&
    css`
      border-color: ${({ theme }) => theme.colors.primary};
    `}

  ${props =>
    props.$isError &&
    css`
      border-color: ${({ theme }) => theme.colors.error};
    `}

    ${props =>
    props.$isDisabled &&
    css`
      border-color: ${({ theme }) => theme.colors.gray};
      color: ${({ theme }) => theme.colors.gray};
    `}
`;

export const InputStyled = styled.input`
  width: 100%;
  border: 0;
  font-size: 14px;
  background: transparent;

  &:-webkit-autofill {
    -webkit-box-shadow: inset 0 0 0 30px ${({ theme }) => theme.colors.white};
  }
`;

export const ButtonEye = styled.button`
  background: none;
  border: none;

  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    margin: 0 0 0 16px;
  }
`;

export const Error = styled.span`
  display: flex;
  margin-top: 2px;
  margin-bottom: -16px;

  font-size: 12px;
  color: ${({ theme }) => theme.colors.error};
`;
