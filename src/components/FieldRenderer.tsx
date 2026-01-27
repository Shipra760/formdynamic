import { RepeaterField } from "./RepeaterField.tsx";

export const FieldRenderer = ({ field, value, onChange, error }: any) => {
  switch (field.type) {
    case "text":
    case "number":
      return (
        <div>
          <label className="block font-medium">{field.label}</label>
          <input
            type={field.type}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            className="border p-2 w-full  px-3 py-2 border border-gray-300 rounded
         hover:border-blue-500
         focus:border-blue-600 focus:ring-2 focus:ring-blue-300
         outline-none"
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
      );

    case "select":
      return (
        <div>
          <label className="block font-medium">{field.label}</label>
          <select
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            className="border p-2 w-full px-3 py-2 border border-gray-300 rounded
         hover:border-blue-500
         focus:border-blue-600 focus:ring-2 focus:ring-blue-300
         outline-none"
          >
            <option value="">Select</option>
            {field.options.map((opt: string) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      );

    case "repeater":
      return (
        <RepeaterField
          field={field}
          value={value || []}
          onChange={onChange}
        />
      );

    default:
      return null;
  }
};
