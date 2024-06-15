import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FiMail, FiLock } from 'react-icons/fi';

import { useAuth } from '../../hooks/auth';

import Input from '../../components/Input';
import Button from '../../components/Button';

import {
  Container,
  Content,
  Title,
  Form,
  SignUpLink,
  LinkStyled,
  Background,
} from './styles';

interface IFormDataProps {
  email: string;
  password: string;
}

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const { handleSubmit, register, formState, setError } =
    useForm<IFormDataProps>({
      mode: 'onChange',
      defaultValues: {
        email: '',
        password: '',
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
      try {
        await signIn({
          email: data.email,
          password: data.password,
        });

        navigate('/home');
      } catch (error) {
        setError('email', { message: 'E-mail ou senha inválido.' });
        setError('password', { message: 'E-mail ou senha inválido.' });
      }
    },
    [navigate, setError, signIn],
  );

  return (
    <Container>
      <Content>
        <Title>Faça seu Login</Title>

        <Form onSubmit={handleSubmit(handleSubmitForm)}>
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

          <Button type="submit">Entrar</Button>
        </Form>

        <SignUpLink>
          <p>Ainda não tem uma conta?</p>
          <LinkStyled to="/signup">Criar conta</LinkStyled>
        </SignUpLink>
      </Content>

      <Background />
    </Container>
  );
};

export default SignIn;
