import type { ReactNode } from 'react';

export type FormFieldProps = {
  label: ReactNode;
  labelFor: string;
  className: string;
  children: ReactNode;
  required?: boolean;
};
