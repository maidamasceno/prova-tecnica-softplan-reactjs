import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import notFoundBackgroundImg from '../../assets/not-found-background.svg';

import Button from '../../components/Button';

import { Container, Content, Image, Text } from './styles';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  const handleNavigateToLogin = useCallback(() => {
    navigate('/');
  }, [navigate]);

  return (
    <Container>
      <Content>
        <Image src={notFoundBackgroundImg} alt="404" />

        <Text>Não foi possível encontrar esta rota.</Text>

        <Button onClick={handleNavigateToLogin}>Voltar a Web</Button>
      </Content>
    </Container>
  );
};

export default NotFound;
