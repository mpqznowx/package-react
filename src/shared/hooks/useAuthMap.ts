import { useEffect, useRef, useState } from "react";

export const useAuthMap = <T,>(initialValue: T) => {
  const [value, setValue] = useState<T>(initialValue);
  const valueRef = useRef<T>(initialValue);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  const getValue = () => valueRef.current;

  return [value, setValue, getValue] as const;
};
