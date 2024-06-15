import React, { useCallback, useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FiUser, FiMail, FiLock, FiEdit2, FiTrash2 } from 'react-icons/fi';

import { useAuth } from '../../hooks/auth';

import { updateUser } from '../../utils/updateUser';
import { removeUser } from '../../utils/removeUser';

import Header from '../../components/Header';
import Input from '../../components/Input';
import Button from '../../components/Button';
import DeleteAccountFormModal from '../../components/DeleteAccountFormModal';

import {
  Container,
  Content,
  Title,
  Role,
  Form,
  EditPasswordButton,
  RemoveAccountButton,
  CancelEditPasswordButton,
  ConfirmAndCancelButtons,
} from './styles';

interface IFormDataProps {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

const Profile: React.FC = () => {
  const [openEditPassword, setOpenEditPassword] = useState(false);
  const { loggedUser, updateLoggedUser, signOut } = useAuth();

  const [openDeleteAccountModal, setOpenDeleteAccountModal] = useState(false);

  const { handleSubmit, register, formState, watch, reset } =
    useForm<IFormDataProps>({
      mode: 'onChange',
      defaultValues: {
        name: loggedUser.name,
        email: loggedUser.email,
        password: '',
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

  const handleSubmitForm: SubmitHandler<IFormDataProps> = useCallback(
    async (data: IFormDataProps) => {
      const userEdited = { ...loggedUser, password: data.password };

      updateLoggedUser(await updateUser(userEdited));

      setOpenEditPassword(false);
      reset({
        password: '',
        passwordConfirmation: '',
      });
    },
    [reset, updateLoggedUser, loggedUser],
  );

  const handleOpenEditPassword = useCallback(() => {
    setOpenEditPassword(true);
  }, []);

  const handleCancelEditPassword = useCallback(() => {
    setOpenEditPassword(false);
    reset({
      password: '',
      passwordConfirmation: '',
    });
  }, [reset]);

  const handleOpenDeleteAccountModal = useCallback(() => {
    setOpenDeleteAccountModal(!openDeleteAccountModal);
  }, [openDeleteAccountModal, setOpenDeleteAccountModal]);

  const handleDeleteAccount = useCallback(async () => {
    await removeUser(loggedUser.id);
    signOut();
  }, [loggedUser.id, signOut]);

  return (
    <Container>
      <Header secondary />

      <Content>
        <Title>Meu Perfil</Title>

        <Role>
          <span>
            <strong>Role:</strong> {loggedUser.role.toUpperCase()}
          </span>
        </Role>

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

        {openEditPassword && (
          <Form onSubmit={handleSubmit(handleSubmitForm)}>
            <Input
              type="password"
              placeholder="Nova Senha"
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
            <Input
              type="password"
              placeholder="Confirmação da Nova Senha"
              icon={FiLock}
              error={formState.errors.passwordConfirmation?.message}
              {...registerWithInnerRef('passwordConfirmation', {
                required: 'Confirmação da nova senha obrigatória.',
                validate: (value: string) => {
                  if (
                    watch('password') === undefined &&
                    value !== loggedUser.password
                  ) {
                    return 'Confirmação de senha incorreta.';
                  }

                  if (value !== watch('password')) {
                    return 'Confirmação de senha incorreta.';
                  }
                },
              })}
            />

            <ConfirmAndCancelButtons>
              <Button type="submit">Confirmar</Button>

              <CancelEditPasswordButton
                type="button"
                onClick={handleCancelEditPassword}
              >
                Cancelar
              </CancelEditPasswordButton>
            </ConfirmAndCancelButtons>
          </Form>
        )}

        {!openEditPassword && (
          <>
            <EditPasswordButton type="button" onClick={handleOpenEditPassword}>
              <FiEdit2 size={20} />
              Alterar Senha
            </EditPasswordButton>

            <RemoveAccountButton
              type="button"
              onClick={handleOpenDeleteAccountModal}
            >
              <FiTrash2 size={20} />
              Excluir Conta
            </RemoveAccountButton>
          </>
        )}
      </Content>

      {openDeleteAccountModal && (
        <DeleteAccountFormModal
          closeModal={handleOpenDeleteAccountModal}
          onSubmit={handleDeleteAccount}
        />
      )}
    </Container>
  );
};

export default Profile;
