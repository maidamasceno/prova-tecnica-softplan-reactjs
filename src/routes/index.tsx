import React from 'react';
import { Routes, Route } from 'react-router-dom';

import { useAuth } from '../hooks/auth';

import RoutesPublic from './RoutesPublic';
import RoutesPrivate from './RoutesPrivate';

import SignIn from '../pages/SignIn';
import SignUp from '../pages/SignUp';

import Home from '../pages/Home';
import Profile from '../pages/Profile';

import NotFound from '../pages/NotFound';

const AppRoutes: React.FC = () => {
  const { loggedUser } = useAuth();

  return (
    <Routes>
      <Route element={<RoutesPublic isSignin={!!loggedUser} />}>
        <Route path="/" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>

      <Route element={<RoutesPrivate isSignin={!!loggedUser} />}>
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
