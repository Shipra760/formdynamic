import { FormBuilder } from "../components/FormBuilder";
import { userFormSchema } from "../schema/userForm.schema";

export default {
  title: "FormBuilder",
  component: FormBuilder,
};

export const Default = () => (
  <FormBuilder schema={userFormSchema} />
);
