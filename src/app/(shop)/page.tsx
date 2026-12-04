'use client';

import { useEffect } from 'react';

const Page = () => {
  useEffect(() => {
    const registerUser = async () => {
      const res = await fetch('/api/books', {
        method: 'GET',
      });
      console.log(await res.json());
    };

    registerUser();
  }, []);

  return <div>Hello Wolrd!</div>;
};

export default Page;
