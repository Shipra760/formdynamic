import { FormBuilder } from "./components/FormBuilder.tsx";
import { userFormSchema } from "./schema/userForm.schema.tsx";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <FormBuilder schema={userFormSchema} />
    </div>
  );
}
