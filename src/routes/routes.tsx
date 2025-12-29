import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';
import App from '../App';

const Login = lazy(() => import('../pages/Login/Login'));

export const router = createBrowserRouter([
  { path: '/', element: <App /> },
  {
    path: '/login',
    element: <Login />,
  },
]);
