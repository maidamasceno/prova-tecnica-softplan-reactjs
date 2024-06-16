import React, { useCallback } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FiX, FiUser, FiMail, FiLock } from 'react-icons/fi';

import { userRoles } from '../../common/enums/userRoles';
import { type ICreateFormDataProps } from '../../common/interfaces/createUserFormData';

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
  closeModal: () => void;
  onSubmit: (newUser: ICreateFormDataProps) => Promise<void>;
}

const CreateUserFormModal: React.FC<IUserCreateModalProps> = ({
  closeModal,
  onSubmit,
}) => {
  const { handleSubmit, register, formState, setError } =
    useForm<ICreateFormDataProps>({
      mode: 'onChange',
      defaultValues: {
        name: '',
        email: '',
        password: '',
        role: userRoles.user,
      },
    });

  const registerWithInnerRef = useCallback(
    (...args: Parameters<typeof register>) => {
      const { ref: innerRef, ...registerResult } = register(...args);
      return { innerRef, ...registerResult };
    },
    [register],
  );

  const handleSubmitForm: SubmitHandler<ICreateFormDataProps> = useCallback(
    async (data: ICreateFormDataProps) => {
      try {
        await onSubmit(data);
        closeModal();
      } catch (error) {
        let message;
        if (error instanceof Error) message = error.message;
        else message = String(error);

        setError('email', { message });
      }
    },
    [closeModal, onSubmit, setError],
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

        <Title>Criar Usuário</Title>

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
          <Input
            type="password"
            placeholder="Senha"
            icon={FiLock}
            error={formState.errors.password?.message}
            {...registerWithInnerRef('password', {
              required: 'Campo obrigatório.',
              validate: (value: string) => {
                if (value.length < 8) {
                  return 'No mínimo 8 dígitos.';
                }
              },
            })}
          />

          <Button type="submit">Criar</Button>
        </Form>
      </Content>
    </Container>
  );
};

export default CreateUserFormModal;
