import React from 'react';
import { FiX } from 'react-icons/fi';

import { type IUserProps } from '../../common/interfaces/user';

import Button from '../Button';

import {
  Container,
  Content,
  ButtonCloseContainer,
  ButtonClose,
  Title,
  Description,
} from './styles';

interface IUserCreateModalProps {
  user: IUserProps;
  closeModal: () => void;
  onSubmit: (userId: string) => void;
}

const RemoveUserFormModal: React.FC<IUserCreateModalProps> = ({
  user,
  closeModal,
  onSubmit,
}) => {
  return (
    <Container onClick={closeModal}>
      <Content>
        <ButtonCloseContainer>
          <ButtonClose>
            <FiX size={20} onClick={closeModal} />
          </ButtonClose>
        </ButtonCloseContainer>

        <Title>Remover Usuário</Title>

        <Description>
          Está seguro que deseja remover o usuário {user.name}?
        </Description>

        <Button
          type="button"
          onClick={() => {
            onSubmit(user.id);
            closeModal();
          }}
        >
          Confirmar
        </Button>
      </Content>
    </Container>
  );
};

export default RemoveUserFormModal;
