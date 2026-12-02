"use client";

import { useState } from "react";
import Icon from "@/components/Icon/Icon";
import { ENGINES, FORMS, TRANSMISSIONS } from "@/lib/constants";
import type { CampersFilters } from "@/types/camper";
import css from "./Filters.module.css";

type Option = { label: string; value: string };

type Props = {
  onSearch: (filters: CampersFilters) => void;
  onReset: () => void;
};

type GroupProps = {
  title: string;
  name: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
};

function RadioGroup({ title, name, options, value, onChange }: GroupProps) {
  return (
    <fieldset className={css.group}>
      <legend className={css.legend}>{title}</legend>
      {options.map((option) => (
        <label key={option.value} className={css.radio}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

export default function Filters({ onSearch, onReset }: Props) {
  const [location, setLocation] = useState("");
  const [form, setForm] = useState("");
  const [engine, setEngine] = useState("");
  const [transmission, setTransmission] = useState("");

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const filters: CampersFilters = {};
    if (location.trim()) filters.location = location.trim();
    if (form) filters.form = form;
    if (engine) filters.engine = engine;
    if (transmission) filters.transmission = transmission;
    onSearch(filters);
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <label className={css.locationLabel} htmlFor="location">
        Location
      </label>
      <div className={css.locationField}>
        <Icon name="map" />
        <input
          id="location"
          type="text"
          placeholder="City"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      <h2 className={css.title}>Filters</h2>
      <RadioGroup
        title="Camper form"
        name="form"
        options={FORMS}
        value={form}
        onChange={setForm}
      />
      <RadioGroup
        title="Engine"
        name="engine"
        options={ENGINES}
        value={engine}
        onChange={setEngine}
      />
      <RadioGroup
        title="Transmission"
        name="transmission"
        options={TRANSMISSIONS}
        value={transmission}
        onChange={setTransmission}
      />

      <button type="submit" className={css.search}>
        Search
      </button>
      <button type="button" className={css.clear} onClick={onReset}>
        <Icon name="close" width={12} height={12} /> Clear filters
      </button>
    </form>
  );
}
