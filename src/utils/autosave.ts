// Save current form data to localStorage
export const autosave = (data: any) => {
  localStorage.setItem("formAutosave", JSON.stringify(data));
};

// Load saved form data from localStorage
export const loadAutosave = () => {
  const saved = localStorage.getItem("formAutosave");
  return saved ? JSON.parse(saved) : {};
};

// Clear saved form data from localStorage
export const clearAutosave = () => {
  localStorage.removeItem("formAutosave");
};
