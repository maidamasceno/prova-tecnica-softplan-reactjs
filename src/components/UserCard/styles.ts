import styled, { css } from 'styled-components';

interface IContainerProps {
  $isDisabled: boolean;
}

export const Container = styled.div<IContainerProps>`
  width: 100%;
  padding: 8px 14px;

  background: ${({ theme }) => theme.colors.width};
  border: 1px solid ${({ theme }) => theme.colors.secondary};
  border-radius: 8px;

  ${props =>
    props.$isDisabled &&
    css`
      border-color: ${({ theme }) => theme.colors.gray};
      color: ${({ theme }) => theme.colors.gray};
    `}
`;

export const Content = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  justify-content: space-between;
`;

export const UserInfo = styled.div`
  span {
    margin-left: 4px;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
`;

export const EditButton = styled.button`
  background: none;
  border: none;
  margin-bottom: 8px;
`;

export const RemoveButton = styled.button`
  background: none;
  border: none;
`;
