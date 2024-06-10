import React from 'react';

import Header from '../../components/Header';

import { Container, Title } from './styles';

const Home: React.FC = () => {
  return (
    <Container>
      <Header />

      <Title>Prueba Técnica Softplan ReactJS - Maíse</Title>
    </Container>
  );
};

export default Home;
