import React from 'react';
import { FiPower, FiArrowLeft } from 'react-icons/fi';

import {
  Container,
  Content,
  Profile,
  LinkStyled,
  Back,
  LogoutButton,
} from './styles';

interface IHeaderProps {
  secondary?: boolean;
}

const Header: React.FC<IHeaderProps> = ({ secondary }) => {
  const user = {
    name: 'John Doe',
    email: 'johndoe@example.com',
  };

  return (
    <Container>
      <Content>
        {!secondary ? (
          <Profile>
            <span>Bem-vindo,</span>
            <LinkStyled to="/profile">{user.name}</LinkStyled>
          </Profile>
        ) : (
          <Back to="/home">
            <FiArrowLeft size={20} />
            <span>Voltar</span>
          </Back>
        )}

        <LogoutButton type="button" onClick={() => null}>
          <FiPower size={20} />
        </LogoutButton>
      </Content>
    </Container>
  );
};

export default Header;
