import type { ChangeEvent, ReactNode, SelectHTMLAttributes } from 'react';
import type { SelectProps as AntdSelectProps } from 'antd';

type RawSelectValue = string | number;
type SelectValue = RawSelectValue | RawSelectValue[];
type AntdValueProps = AntdSelectProps<SelectValue, Record<string, any>>;

export type SelectChangeEvent = ChangeEvent<HTMLSelectElement> & {
  value?: SelectValue;
  option?: unknown;
};

export type SelectProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'children' | 'defaultValue' | 'multiple' | 'name' | 'onChange' | 'size' | 'value'
> & {
  name: string;
  options?: Record<string, any>[];
  code?: string;
  label?: string;
  selType?: string;
  children?: ReactNode;
  value?: SelectValue;
  defaultValue?: SelectValue;
  multiple?: boolean;
  allowClear?: AntdValueProps['allowClear'];
  classNames?: AntdValueProps['classNames'];
  defaultActiveFirstOption?: AntdValueProps['defaultActiveFirstOption'];
  listHeight?: AntdValueProps['listHeight'];
  loading?: AntdValueProps['loading'];
  maxCount?: AntdValueProps['maxCount'];
  maxTagCount?: AntdValueProps['maxTagCount'];
  maxTagPlaceholder?: AntdValueProps['maxTagPlaceholder'];
  notFoundContent?: AntdValueProps['notFoundContent'];
  onClear?: AntdValueProps['onClear'];
  onPopupScroll?: AntdValueProps['onPopupScroll'];
  optionRender?: AntdValueProps['optionRender'];
  placeholder?: AntdValueProps['placeholder'];
  popupMatchSelectWidth?: AntdValueProps['popupMatchSelectWidth'];
  styles?: AntdValueProps['styles'];
  size?: AntdValueProps['size'];
  status?: AntdValueProps['status'];
  suffixIcon?: AntdValueProps['suffixIcon'];
  virtual?: AntdValueProps['virtual'];
  onChange?: (event: SelectChangeEvent) => void;
  autoWidthByOptions?: boolean;
  minAutoWidth?: number;
};
