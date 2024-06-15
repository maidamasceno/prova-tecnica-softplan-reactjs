import React from 'react';
import { FiPower, FiArrowLeft } from 'react-icons/fi';

import { useAuth } from '../../hooks/auth';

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
  const { signOut, loggedUser } = useAuth();

  return (
    <Container>
      <Content>
        {!secondary ? (
          <Profile>
            <span>Bem-vindo,</span>
            <LinkStyled to="/profile">{loggedUser.name}</LinkStyled>
          </Profile>
        ) : (
          <Back to="/home">
            <FiArrowLeft size={20} />
            <span>Voltar</span>
          </Back>
        )}

        <LogoutButton type="button" onClick={signOut}>
          <FiPower size={20} />
        </LogoutButton>
      </Content>
    </Container>
  );
};

export default Header;
