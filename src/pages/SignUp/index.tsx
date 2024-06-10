import React, { useCallback } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';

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

interface IFormData {
  name: string;
  email: string;
  password: string;
}

const SignUp: React.FC = () => {
  const { handleSubmit, register, formState } = useForm<IFormData>({
    mode: 'onChange',
    defaultValues: {
      name: '',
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

          <Button type="submit" loading={false}>
            Cadastrar
          </Button>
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
