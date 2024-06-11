import React, { useCallback, useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FiUser, FiMail, FiLock, FiEdit2 } from 'react-icons/fi';

import api from '../../services/api';

import { useAuth } from '../../hooks/auth';

import Header from '../../components/Header';
import Input from '../../components/Input';
import Button from '../../components/Button';

import {
  Container,
  Title,
  Role,
  Form,
  EditPasswordButton,
  CancelEditPasswordButton,
} from './styles';

interface IFormData {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

const Profile: React.FC = () => {
  const [editPassword, setEditPassword] = useState(false);
  const { user, updateUser } = useAuth();

  const { handleSubmit, register, formState, watch, reset } =
    useForm<IFormData>({
      mode: 'onChange',
      defaultValues: {
        name: user.name,
        email: user.email,
        password: user.password,
        passwordConfirmation: '',
      },
    });

  const registerWithInnerRef = useCallback(
    (...args: Parameters<typeof register>) => {
      const { ref: innerRef, ...registerResult } = register(...args);
      return { innerRef, ...registerResult };
    },
    [register],
  );

  const handleEditPassword = useCallback(() => {
    setEditPassword(true);
  }, []);

  const handleCancelEditPassword = useCallback(() => {
    setEditPassword(false);
    reset({
      password: user.password,
    });
  }, [reset, user.password]);

  const handleSubmitForm: SubmitHandler<IFormData> = useCallback(
    async (data: IFormData) => {
      const userEdited = { ...user, password: data.password };

      const response = await api.put(`/users/${user.id}`, userEdited);

      updateUser(response.data);

      setEditPassword(false);
      reset({
        passwordConfirmation: '',
      });
    },
    [reset, updateUser, user],
  );

  return (
    <Container>
      <Header secondary />

      <Title>Meu Perfil</Title>

      <Role>
        <span>
          <strong>Role:</strong> {user.role.toUpperCase()}
        </span>
      </Role>

      <Form onSubmit={handleSubmit(handleSubmitForm)}>
        <Input
          type="text"
          placeholder="Nome"
          icon={FiUser}
          {...registerWithInnerRef('name')}
          disabled
        />
        <Input
          type="email"
          placeholder="E-mail"
          icon={FiMail}
          {...registerWithInnerRef('email')}
          disabled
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
          disabled={!editPassword}
        />

        {editPassword && (
          <Input
            type="password"
            placeholder="Confirmação de Senha"
            icon={FiLock}
            error={formState.errors.passwordConfirmation?.message}
            {...registerWithInnerRef('passwordConfirmation', {
              required: 'Confirmação de senha obrigatória.',
              validate: (value: string) => {
                if (
                  watch('password') === undefined &&
                  value !== user.password
                ) {
                  return 'Confirmação de senha incorreta.';
                }

                if (value !== watch('password')) {
                  return 'Confirmação de senha incorreta.';
                }
              },
            })}
            disabled={!editPassword}
          />
        )}

        {!editPassword && (
          <EditPasswordButton type="button" onClick={handleEditPassword}>
            <FiEdit2 size={20} />
            Alterar Senha
          </EditPasswordButton>
        )}

        {editPassword && (
          <>
            <Button type="submit">Confirmar</Button>

            <CancelEditPasswordButton
              type="button"
              onClick={handleCancelEditPassword}
            >
              Cancelar
            </CancelEditPasswordButton>
          </>
        )}
      </Form>
    </Container>
  );
};

export default Profile;
