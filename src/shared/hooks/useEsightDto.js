import {
  buildDto,
  buildForm,
  buildGridDataset,
  buildFormProviderDataset,
  buildProviderDataset,
  buildFormStateFromHeader,
  setFormDataProvider,
  createFormDataProvider,
  createEsightDto,
} from "../api/dtoUtils";

export const useEsightDto = () => {
  return {
    buildDto,
    buildForm,
    buildGridDataset,
    buildFormProviderDataset,
    buildProviderDataset,
    buildFormStateFromHeader,
    setFormDataProvider,
    createFormDataProvider,
    createEsightDto,
  };
};
