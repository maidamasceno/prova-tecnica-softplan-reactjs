import React, { useCallback, useState } from 'react';
import { FiEdit, FiTrash2 } from 'react-icons/fi';

import { useAuth } from '../../hooks/auth';

import { type IUserProps } from '../../common/interfaces/user';
import { userRoles } from '../../common/enums/userRoles';

import EditUserFormModal from '../EditUserFormModal';
import RemoveUserFormModal from '../RemoveUserFormModal';

import {
  Container,
  Content,
  UserInfo,
  Actions,
  EditButton,
  RemoveButton,
} from './styles';

interface IUserCardProps {
  user: IUserProps;
  onEditUser: (
    oldUserEmail: string,
    userEdited: IUserProps,
  ) => Promise<boolean>;
  onRemoveUser: (userId: string) => void;
}

const UserCard: React.FC<IUserCardProps> = ({
  user,
  onEditUser,
  onRemoveUser,
}) => {
  const { loggedUser } = useAuth();

  const [openEditUserModal, setOpenEditUserModal] = useState(false);
  const [openRemoveUserModal, setOpenRemoveUserModal] = useState(false);

  const handleOpenEditUserModal = useCallback(() => {
    setOpenEditUserModal(!openEditUserModal);
  }, [openEditUserModal, setOpenEditUserModal]);

  const handleOpenRemoveUserModal = useCallback(() => {
    setOpenRemoveUserModal(!openRemoveUserModal);
  }, [openRemoveUserModal, setOpenRemoveUserModal]);

  return (
    <Container $isDisabled={user.email === loggedUser.email}>
      <Content>
        <UserInfo>
          <strong>{user.name}</strong>
          <p>{user.email}</p>
          <small>
            <strong>Role:</strong>
            <span>{user.role.toUpperCase()}</span>
          </small>
        </UserInfo>

        {user.email === loggedUser.email ||
          (loggedUser.role === userRoles.admin && (
            <Actions>
              <EditButton type="button" onClick={handleOpenEditUserModal}>
                <FiEdit size={20} />
              </EditButton>
              <RemoveButton type="button" onClick={handleOpenRemoveUserModal}>
                <FiTrash2 size={20} />
              </RemoveButton>
            </Actions>
          ))}
      </Content>

      {openEditUserModal && (
        <EditUserFormModal
          user={user}
          closeModal={handleOpenEditUserModal}
          onSubmit={onEditUser}
        />
      )}

      {openRemoveUserModal && (
        <RemoveUserFormModal
          user={user}
          closeModal={handleOpenRemoveUserModal}
          onSubmit={onRemoveUser}
        />
      )}
    </Container>
  );
};

export default UserCard;
