import { forwardRef } from "react";
import type { PickerRef } from "@rc-component/picker";
import { DatePicker as AntdDatePicker } from "antd";
import type { DatePickerProps as AntdDatePickerProps } from "antd";
import clsx from "clsx";

import { FormField } from "./FormField";
import type { FormFieldProps } from "./FormField";

type DatePickerFieldProps = {
  field: Omit<FormFieldProps, "labelFor" | "children">;
  input: Omit<
    AntdDatePickerProps,
    "bordered" | "dropdownClassName" | "popupClassName" | "popupStyle" | "locale" | "name"
  > & {
    name?: string;
  };
  required?: boolean;
};

export const DatePickerField = forwardRef<PickerRef, DatePickerFieldProps>(
  function DatePickerField({ field, input, required }, ref) {
    const resolvedField = required ? { ...field, required: true } : field;
    const resolvedInput = required ? { ...input, required: true } : input;

    const { className, name, ...inputRest } = resolvedInput;
    const labelFor = name;

    return (
      <FormField labelFor={labelFor} {...resolvedField}>
        <div className="col-md-auto px-0">
          <AntdDatePicker
            {...inputRest}
            ref={ref}
            id={name}
            className={clsx("legacy-date-picker", className)}
          />
        </div>
      </FormField>
    );
  }
);

DatePickerField.displayName = "DatePickerField";