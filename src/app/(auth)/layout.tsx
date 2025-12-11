import { PropsWithChildren } from 'react'

const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className='p-6'>
        {children}
    </div>
  );
};

export default AuthLayout;