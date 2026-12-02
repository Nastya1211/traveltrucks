export const FORMS = [
  { label: "Alcove", value: "alcove" },
  { label: "Panel Van", value: "panel_van" },
  { label: "Integrated", value: "integrated" },
  { label: "Semi Integrated", value: "semi_integrated" },
];

export const ENGINES = [
  { label: "Diesel", value: "diesel" },
  { label: "Petrol", value: "petrol" },
  { label: "Hybrid", value: "hybrid" },
  { label: "Electric", value: "electric" },
];

export const TRANSMISSIONS = [
  { label: "Automatic", value: "automatic" },
  { label: "Manual", value: "manual" },
];

export const getLabel = (
  list: { label: string; value: string }[],
  value: string,
) => list.find((item) => item.value === value)?.label ?? value;
