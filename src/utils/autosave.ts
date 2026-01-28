
export const autosave = (data: any) => {
  localStorage.setItem("formAutosave", JSON.stringify(data));
};

export const loadAutosave = () => {
  const saved = localStorage.getItem("formAutosave");
  return saved ? JSON.parse(saved) : {};
};

export const clearAutosave = () => {
  localStorage.removeItem("formAutosave");
};
