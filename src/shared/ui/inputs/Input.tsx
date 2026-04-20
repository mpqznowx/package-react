import type { InputHTMLAttributes } from 'react';

import clsx from 'clsx';

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> & {
  name: string;
};

export function Input({ name, type = 'text', className, ...rest }: InputProps) {
  return (
    <input
      id={name}
      name={name}
      type={type}
      className={clsx('form-control', className)}
      placeholder="값을 입력하세요"
      {...rest}
    />
  );
}
