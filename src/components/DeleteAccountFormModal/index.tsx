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
  closeModal: () => void;
  onSubmit: () => void;
}

export type IFormDataProps = Omit<IUserProps, 'id'>;

const DeleteAccountFormModal: React.FC<IUserCreateModalProps> = ({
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

        <Title>Excluir Conta</Title>

        <Description>
          Está seguro que deseja excluir sua conta de usuário?
        </Description>

        <Button type="button" onClick={onSubmit}>
          Confirmar
        </Button>
      </Content>
    </Container>
  );
};

export default DeleteAccountFormModal;
