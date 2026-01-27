import { useEffect, useState } from "react";
import { FieldRenderer } from "./FieldRenderer.tsx";
import { validateForm } from "../utils/validator.ts";
import { autosave, loadAutosave, clearAutosave } from "../utils/autosave.ts";

/* CLEAN DATA BY SCHEMA */
const cleanDataBySchema = (schema: any[], data: any) => {
  const cleaned: any = {};
  schema.forEach((field) => {
    if (field.type === "repeater") {
      cleaned[field.name] = (data[field.name] || []).map((item: any) => {
        const obj: any = {};
        field.fields.forEach((f: any) => {
          if (item[f.name] !== undefined) obj[f.name] = item[f.name];
        });
        return obj;
      });
    } else if (data[field.name] !== undefined) {
      cleaned[field.name] = data[field.name];
    }
  });
  return cleaned;
};

export const FormBuilder = ({ schema }: any) => {
  const [data, setData] = useState<any>(loadAutosave() || {});
  const [errors, setErrors] = useState<any>({});
  const [submittedData, setSubmittedData] = useState<any>(null);

  // Autosave every 4 seconds
  useEffect(() => {
    const id = setInterval(() => autosave(data), 4000);
    return () => clearInterval(id);
  }, [data]);

  const submit = () => {
    const errs = validateForm(schema, data);
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      const cleaned = cleanDataBySchema(schema, data);
      setSubmittedData(cleaned);

      // Clear input fields after submit
      setData({});
      clearAutosave(); // remove saved data so refresh doesn't restore it
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow space-y-4">

      {/* Render fields */}
      {schema.map((field: any) => {
        if (field.condition && !field.condition(data)) return null;

        return (
          <FieldRenderer
            key={field.name}
            field={field}
            value={data[field.name] || ""}
            error={errors[field.name]}
            onChange={(val: any) =>
              setData((prev: any) => ({ ...prev, [field.name]: val }))
            }
          />
        );
      })}

      {/* Submit button */}
      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
      >
        Submit
      </button>

      {/* JSON Output */}
      {submittedData && (
        <div className="mt-6 bg-black text-green-400 p-4 rounded text-sm">
          <h3 className="text-white mb-2 font-semibold">
            Submitted Form Data
          </h3>
          <pre>{JSON.stringify(submittedData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};
