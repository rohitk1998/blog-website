import { PRIVATE_PATH, PUBLIC_PATH } from './routesPath.route';
import { Dashboard, Login, Registration } from '@/pages/index';
import { AuthLayout, MainLayout } from '@/components';

const { login, registration } = PUBLIC_PATH;
const { dashboard } = PRIVATE_PATH;

export const publicRoutesData = [
  {
    path: login,
    component: <Login />,
    layout: MainLayout,
  },
  {
    path: registration,
    component: <Registration />,
    layout: MainLayout,
  },
];

export const privateRoutesData = [
  {
    path: dashboard,
    component: <Dashboard />,
    layout: AuthLayout,
  },
];
