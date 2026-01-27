export const userFormSchema = [
  {
    name: "name",
    label: "Name",
    type: "text",
    required: true
  },
  {
    name: "age",
    label: "Age",
    type: "number"
  },
  {
    name: "gender",
    label: "Gender",
    type: "select",
    options: ["Male", "Female"]
  },
  {
    name: "addresses",
    label: "Addresses",
    type: "repeater",
    fields: [
      { name: "city", label: "City", type: "text" },
      { name: "pincode", label: "Pincode", type: "text" }
    ]
  }
];
