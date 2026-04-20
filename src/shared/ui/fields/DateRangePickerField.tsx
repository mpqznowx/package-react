import { forwardRef } from "react";
import type { PickerRef } from "@rc-component/picker";
import { DatePicker as AntdDatePicker } from "antd";
import type { RangePickerProps as AntdRangePickerProps } from "antd/es/date-picker";
import clsx from "clsx";

import { FormField } from "./FormField";
import type { FormFieldProps } from "./FormField";

type DateRangePickerFieldProps = {
  field: Omit<FormFieldProps, "labelFor" | "children">;
  input: Omit<
    AntdRangePickerProps,
    | "bordered"
    | "dropdownClassName"
    | "popupClassName"
    | "popupStyle"
    | "locale"
    | "ranges"
    | "name"
  > & {
    name?: string;
  };
  required?: boolean;
};

export const DateRangePickerField = forwardRef<PickerRef, DateRangePickerFieldProps>(
  function DateRangePickerField({ field, input, required }, ref) {
    const resolvedField = required ? { ...field, required: true } : field;
    const resolvedInput = required ? { ...input, required: true } : input;

    const { className, name, ...inputRest } = resolvedInput;
    const labelFor = name;

    return (
      <FormField labelFor={labelFor} {...resolvedField}>
        <div className="col-md-auto px-0">
          <AntdDatePicker.RangePicker
            {...inputRest}
            ref={ref}
            id={name}
            className={clsx("legacy-range-picker", className)}
            separator=" ~ "
          />
        </div>
      </FormField>
    );
  }
);

DateRangePickerField.displayName = "DateRangePickerField";