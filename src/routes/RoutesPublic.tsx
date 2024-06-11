import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

interface IRoutesAuthProps {
  isSignin: boolean;
}

const RoutesPublic: React.FC<IRoutesAuthProps> = ({ isSignin }) => {
  return !isSignin ? <Outlet /> : <Navigate to="/home" />;
};

export default RoutesPublic;
