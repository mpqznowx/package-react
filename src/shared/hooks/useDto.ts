import { useRef } from "react";
import { createDto as createDtoFactory } from "../api/dtoUtils";

export const useDto = () => {
  const dtoRef = useRef<any>(null);

  const createDto = (paramMap = {}) => {
    dtoRef.current = createDtoFactory(paramMap);
    return dtoRef.current;
  };

  const getDto = () => dtoRef.current;

  return {
    getDto,
    createDto,
  };
};
