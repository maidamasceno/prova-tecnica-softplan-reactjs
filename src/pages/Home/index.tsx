import React, { useCallback, useEffect, useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FiSearch } from 'react-icons/fi';

import { useAuth } from '../../hooks/auth';

import { userRoles } from '../../common/enums/userRoles';
import { type IUserProps } from '../../common/interfaces/user';
import { type ICreateFormDataProps } from '../../common/interfaces/createUserFormData';

import { getTotalPages } from '../../utils/getTotalPages';
import { getUsers } from '../../utils/getUsers';
import { verifyEmail } from '../../utils/verifyEmail';
import { createUser } from '../../utils/createUser';
import { updateUser } from '../../utils/updateUser';
import { removeUser } from '../../utils/removeUser';

import Header from '../../components/Header';
import Input from '../../components/Input';
import UserCard from '../../components/UserCard';
import Pagination from '../../components/Pagination';
import CreateUserFormModal from '../../components/CreateUserFormModal';

import {
  Container,
  Content,
  Title,
  Actions,
  Form,
  ButtonStyled,
  UsersList,
} from './styles';

interface IFormDataProps {
  search: string;
}

const Home: React.FC = () => {
  const { loggedUser } = useAuth();
  const [users, setUsers] = useState<IUserProps[]>([]);

  const [openCreateUserModal, setOpenCreateUserModal] = useState(false);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const { handleSubmit, register, getValues } = useForm<IFormDataProps>({
    mode: 'onChange',
    defaultValues: {
      search: '',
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
      setTotalPages(await getTotalPages(data.search));
      setUsers(await getUsers(data.search, currentPage));

      setCurrentPage(1);
    },
    [currentPage],
  );

  const handleChangePage = useCallback(
    (page: number) => {
      setCurrentPage(page);
    },
    [setCurrentPage],
  );

  const handleOpenCreateUserModal = useCallback(() => {
    setOpenCreateUserModal(!openCreateUserModal);
  }, [openCreateUserModal, setOpenCreateUserModal]);

  const handleCreateUser = useCallback(
    async (newUser: ICreateFormDataProps): Promise<void> => {
      const emailExist = await verifyEmail(newUser.email);

      if (emailExist) {
        throw new Error('E-mail já existe.');
      }

      await createUser(newUser);

      setTotalPages(await getTotalPages(getValues('search')));
      setUsers(await getUsers(getValues('search'), currentPage));
    },
    [currentPage, getValues],
  );

  const handleEditUser = useCallback(
    async (oldUserEmail: string, userEdited: IUserProps): Promise<void> => {
      if (oldUserEmail !== userEdited.email) {
        const emailExist = await verifyEmail(userEdited.email);

        if (emailExist) {
          throw new Error('E-mail já existe.');
        }
      }

      await updateUser(userEdited);

      setUsers(await getUsers(getValues('search'), currentPage));
    },
    [currentPage, getValues],
  );

  const handleRemoveUser = useCallback(
    async (userId: string) => {
      await removeUser(userId);

      const response = await getTotalPages(getValues('search'));

      if (response !== totalPages) {
        setCurrentPage(response);
      }
      setTotalPages(response);
      setUsers(await getUsers(getValues('search'), currentPage));
    },
    [currentPage, getValues, totalPages],
  );

  useEffect(() => {
    getTotalPages(getValues('search'))
      .then(response => {
        setTotalPages(response);
      })
      .catch(error => {
        console.log(error);
      });

    getUsers(getValues('search'), currentPage)
      .then(response => {
        setUsers(response);
      })
      .catch(error => {
        console.log(error);
      });
  }, [currentPage, getValues]);

  return (
    <Container>
      <Header />

      <Content>
        <Title>Lista de Usuários</Title>

        <Actions>
          <Form onSubmit={handleSubmit(handleSubmitForm)}>
            <Input
              type="text"
              placeholder="Buscar por nome"
              icon={FiSearch}
              {...registerWithInnerRef('search')}
            />
          </Form>

          {loggedUser.role === userRoles.admin && (
            <ButtonStyled onClick={handleOpenCreateUserModal}>
              Criar Usuário
            </ButtonStyled>
          )}
        </Actions>

        <UsersList data-testid="user-list">
          {users.map(user => (
            <li key={user.id}>
              <UserCard
                user={user}
                onEditUser={handleEditUser}
                onRemoveUser={handleRemoveUser}
              />
            </li>
          ))}
        </UsersList>

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          changePage={handleChangePage}
        />
      </Content>

      {openCreateUserModal && (
        <CreateUserFormModal
          closeModal={handleOpenCreateUserModal}
          onSubmit={handleCreateUser}
        />
      )}
    </Container>
  );
};

export default Home;
