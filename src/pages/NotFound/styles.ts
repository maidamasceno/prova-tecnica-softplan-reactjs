import styled from 'styled-components';

export const Container = styled.div`
  height: 100vh;
  width: 100%;

  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Content = styled.div`
  width: 320px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (min-width: 850px) {
    width: 600px;
  }
`;

export const Image = styled.img`
  width: 320px;

  @media (min-width: 850px) {
    width: 600px;
  }
`;

export const Text = styled.span`
  font-size: 16px;
  margin-bottom: 24px;
`;
