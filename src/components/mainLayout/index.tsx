import React from 'react';
import { Outlet } from 'react-router-dom';
import '@/styles/mainLayout/_main.scss';
import Header from './header/header';

const MainLayout: React.FC = () => {
  return (
    <div className="public-layout">
      <Header />
      <main className="public-main">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
