'use client';
import { useAuth } from '@/features/auth/hooks/useAuth';
import Footer from '@/shared/components/layout/Footer';
import Header from '@/shared/components/layout/Header';
import { useState } from 'react';

const Layout = ({ children }: LayoutProps<'/'>) => {
  const [dark, setDark] = useState(false);
  const { data } = useAuth();
  return (
    <div className={`${dark ? 'dark' : ''}`}>
      <Header
        dark={dark}
        toggleDark={() => setDark(!dark)}
        userData={data}
      />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
