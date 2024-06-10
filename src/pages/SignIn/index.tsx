import React, { useCallback } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FiMail, FiLock } from 'react-icons/fi';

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

interface IFormData {
  email: string;
  password: string;
}

const SignIn: React.FC = () => {
  const { handleSubmit, register, formState } = useForm<IFormData>({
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

  const handleSubmitForm: SubmitHandler<IFormData> = useCallback(
    async (data: IFormData) => {
      console.log(data);
    },
    [],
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
            })}
          />

          <Button type="submit" loading={false}>
            Entrar
          </Button>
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
