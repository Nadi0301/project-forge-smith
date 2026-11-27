type ServiceResponseFailure = 'INVALID_DATA' | 'UNAUTHORIZED' | 'NOT_FOUND';

export type ServiceResponseError = {
  status: ServiceResponseFailure,
  data: { message: string }
};

export type ServiceResponseSuccess<Type> = {
  status: 'SUCCESSFUL',
  data: Type
};

export type ServiceResponse<Type> = ServiceResponseError | ServiceResponseSuccess<Type>;