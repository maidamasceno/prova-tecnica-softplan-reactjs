import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

interface IRoutesPrivateProps {
  isSignin: boolean;
}

const RoutesPrivate: React.FC<IRoutesPrivateProps> = ({ isSignin }) => {
  return isSignin ? <Outlet /> : <Navigate to="/" />;
};

export default RoutesPrivate;
