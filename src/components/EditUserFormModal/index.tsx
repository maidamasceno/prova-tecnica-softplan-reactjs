import React, { useCallback } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FiX, FiUser, FiMail } from 'react-icons/fi';

import { type IUserProps } from '../../common/interfaces/user';
import { userRoles } from '../../common/enums/userRoles';

import Input from '../Input';
import InputRadio from '../InputRadio';
import Button from '../Button';

import {
  Container,
  Content,
  ButtonCloseContainer,
  ButtonClose,
  Title,
  Form,
  InputRole,
} from './styles';

interface IUserCreateModalProps {
  user: IUserProps;
  closeModal: () => void;
  onSubmit: (oldUserEmail: string, userEdited: IUserProps) => Promise<void>;
}

export type IEditFormDataProps = Omit<IUserProps, 'password'>;

const EditUserFormModal: React.FC<IUserCreateModalProps> = ({
  user,
  closeModal,
  onSubmit,
}) => {
  const { handleSubmit, register, formState, setError } =
    useForm<IEditFormDataProps>({
      mode: 'onChange',
      defaultValues: user,
    });

  const registerWithInnerRef = useCallback(
    (...args: Parameters<typeof register>) => {
      const { ref: innerRef, ...registerResult } = register(...args);
      return { innerRef, ...registerResult };
    },
    [register],
  );

  const handleSubmitForm: SubmitHandler<IEditFormDataProps> = useCallback(
    async (data: IEditFormDataProps) => {
      try {
        await onSubmit(user.email, {
          ...data,
          password: user.password,
        });
        closeModal();
      } catch (error) {
        let message;
        if (error instanceof Error) message = error.message;
        else message = String(error);

        setError('email', { message });
      }
    },
    [closeModal, onSubmit, setError, user.email, user.password],
  );

  return (
    <Container onClick={closeModal}>
      <Content
        onClick={event => {
          event.stopPropagation();
        }}
      >
        <ButtonCloseContainer>
          <ButtonClose>
            <FiX size={20} onClick={closeModal} />
          </ButtonClose>
        </ButtonCloseContainer>

        <Title>Editar Usuário</Title>

        <Form onSubmit={handleSubmit(handleSubmitForm)}>
          <InputRole>
            <InputRadio
              value={userRoles.user}
              {...registerWithInnerRef('role')}
            />
            <InputRadio
              value={userRoles.admin}
              {...registerWithInnerRef('role')}
            />
          </InputRole>

          <Input
            type="text"
            placeholder="Nome"
            icon={FiUser}
            error={formState.errors.name?.message}
            {...registerWithInnerRef('name', {
              required: 'Campo obrigatório.',
            })}
          />
          <Input
            type="email"
            placeholder="E-mail"
            icon={FiMail}
            error={formState.errors.email?.message}
            {...registerWithInnerRef('email', {
              required: 'Campo obrigatório.',
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: 'Informa um e-mail válido.',
              },
            })}
          />

          <Button type="submit">Salvar</Button>
        </Form>
      </Content>
    </Container>
  );
};

export default EditUserFormModal;
