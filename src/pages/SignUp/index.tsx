import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';

import { type ICreateFormDataProps } from '../../common/interfaces/createUserFormData';
import { userRoles } from '../../common/enums/userRoles';

import { verifyEmail } from '../../utils/verifyEmail';
import { createUser } from '../../utils/createUser';

import Input from '../../components/Input';
import Button from '../../components/Button';

import {
  Container,
  Content,
  Title,
  Form,
  SignInLink,
  LinkStyled,
  Background,
} from './styles';

const SignUp: React.FC = () => {
  const navigate = useNavigate();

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
      const emailExist = await verifyEmail(data.email);

      if (!emailExist) {
        await createUser(data);
        navigate('/');
      }

      setError('email', { message: 'O e-mail já existe.' });
    },
    [navigate, setError],
  );

  return (
    <Container>
      <Background />

      <Content>
        <Title>Faça seu Cadastro</Title>

        <Form onSubmit={handleSubmit(handleSubmitForm)}>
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

          <Button type="submit">Cadastrar</Button>
        </Form>

        <SignInLink>
          <p>Já possui uma conta?</p>
          <LinkStyled to="/">Acessar</LinkStyled>
        </SignInLink>
      </Content>
    </Container>
  );
};

export default SignUp;
