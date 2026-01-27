export const validateForm = (schema: any[], data: any) => {
  const errors: any = {};

  schema.forEach((field) => {
    if (field.required && !data[field.name]) {
      errors[field.name] = "Required";
    }
  });

  return errors;
};
