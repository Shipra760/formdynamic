import { FieldRenderer } from "./FieldRenderer.tsx";

export const RepeaterField = ({ field, value, onChange }: any) => {
  const addItem = () => onChange([...value, {}]);

  const updateItem = (i: number, name: string, val: any) => {
    const copy = [...value];
    copy[i][name] = val;
    onChange(copy);
  };

  const removeItem = (i: number) => {
    onChange(value.filter((_: any, idx: number) => idx !== i));
  };

  return (
    <div className="border p-3 rounded">
      <h4 className="font-semibold mb-2">{field.label}</h4>

      {value.map((item: any, i: number) => (
        <div key={i} className="border p-2 mb-3 rounded">
          {field.fields.map((f: any) => (
            <FieldRenderer
              key={f.name}
              field={f}
              value={item[f.name]}
              onChange={(val: any) => updateItem(i, f.name, val)}
            />
          ))}
          <button
            onClick={() => removeItem(i)}
            className="text-red-600 mt-2"
          >
            Remove
          </button>
        </div>
      ))}

      <button onClick={addItem} className="text-blue-600">
        + Add
      </button>
    </div>
  );
};
