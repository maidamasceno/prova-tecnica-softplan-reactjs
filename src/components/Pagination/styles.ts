import styled, { css } from 'styled-components';

interface IPageNumberListProps {
  $pageActive?: boolean;
}

export const Container = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  margin: 20px 0 40px 0;
`;

export const Content = styled.ul`
  width: 60%;

  display: flex;
  align-items: center;
  justify-content: center;

  list-style: none;
  transition: background-color 0.2s;

  button + button {
    margin-left: 8px;
  }

  @media (max-width: 850px) {
    width: 80%;
  }

  @media (max-width: 550px) {
    width: 84%;
  }
`;

const PageItem = styled.button<IPageNumberListProps>`
  width: 40px;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 4px;
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.secondary};

  transition: background-color 0.2s;

  ${props =>
    props.$pageActive &&
    css`
      background: ${({ theme }) => theme.colors.primary};
      border-color: ${({ theme }) => theme.colors.primary};
      color: ${({ theme }) => theme.colors.white};
      font-weight: 500;
    `}

  &:hover {
    cursor: pointer;
    background: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
  }

  &:disabled {
    background: ${({ theme }) => theme.colors.white};
    border-color: ${({ theme }) => theme.colors.gray};
    color: ${({ theme }) => theme.colors.gray};
    cursor: default;
  }
`;

export const PrevPage = styled(PageItem)``;
export const NextPage = styled(PageItem)``;
export const PageNumber = styled(PageItem)``;
