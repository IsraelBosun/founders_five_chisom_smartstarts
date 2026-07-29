"use client";

import { FieldGroup, TextAreaField, TextField } from "./fields";

export default function ContactForm({ value, onChange }) {
  const set = (group, field, val) =>
    onChange({ ...value, [group]: { ...value[group], [field]: val } });

  return (
    <div className="space-y-6">
      <FieldGroup title="Page header">
        <TextField
          label="Section label"
          value={value.hero.label}
          onChange={(v) => set("hero", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.hero.titleLead}
          onChange={(v) => set("hero", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.hero.titleAccent}
          onChange={(v) => set("hero", "titleAccent", v)}
        />
        <TextAreaField
          label="Description"
          value={value.hero.text}
          onChange={(v) => set("hero", "text", v)}
        />
      </FieldGroup>

      <FieldGroup title="Booking form">
        <TextField
          label="Submit button label"
          value={value.form.buttonLabel}
          onChange={(v) => set("form", "buttonLabel", v)}
        />
        <p className="text-xs text-neutral-400">
          Email, phone, and WhatsApp shown on this page come from the
          "General" tab.
        </p>
      </FieldGroup>
    </div>
  );
}
