import { ApiError } from "./api-error";

export const getApiErrorMessage = (error: ApiError): string => {
  const firstFieldError = Object.values(
    error.errors?.fieldErrors ?? {}
  ).flat()[0];

  if (firstFieldError) return firstFieldError;

  const firstFormError = error.errors?.formErrors?.[0];

  if (firstFormError) return firstFormError;

  return error.message;
};