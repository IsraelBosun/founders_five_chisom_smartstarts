"use client";

import { FieldGroup, ObjectListField, TextAreaField, TextField } from "./fields";

export default function ResourcesForm({ value, onChange }) {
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

      <FieldGroup title="Field notes intro">
        <TextField
          label="Section label"
          value={value.intro.label}
          onChange={(v) => set("intro", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.intro.titleLead}
          onChange={(v) => set("intro", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.intro.titleAccent}
          onChange={(v) => set("intro", "titleAccent", v)}
        />
        <TextField
          label="'Request resource' button label"
          value={value.intro.buttonLabel}
          onChange={(v) => set("intro", "buttonLabel", v)}
        />
      </FieldGroup>

      <FieldGroup title="Resources">
        <ObjectListField
          label="Resource cards"
          items={value.items}
          itemLabel="Resource"
          onChange={(v) => onChange({ ...value, items: v })}
          newItem={() => ({ title: "", type: "", text: "" })}
          renderItem={(item, update) => (
            <>
              <TextField
                label="Title"
                value={item.title}
                onChange={(v) => update({ ...item, title: v })}
              />
              <TextField
                label="Type (e.g. Checklist, Guide)"
                value={item.type}
                onChange={(v) => update({ ...item, type: v })}
              />
              <TextAreaField
                label="Description"
                value={item.text}
                onChange={(v) => update({ ...item, text: v })}
              />
            </>
          )}
        />
      </FieldGroup>

      <FieldGroup title="Resource philosophy section">
        <TextField
          label="Section label"
          value={value.philosophy.label}
          onChange={(v) => set("philosophy", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.philosophy.titleLead}
          onChange={(v) => set("philosophy", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.philosophy.titleAccent}
          onChange={(v) => set("philosophy", "titleAccent", v)}
        />
        <TextAreaField
          label="Description"
          value={value.philosophy.text}
          onChange={(v) => set("philosophy", "text", v)}
        />
        <TextField
          label="Image caption"
          value={value.philosophy.imageCaption}
          onChange={(v) => set("philosophy", "imageCaption", v)}
        />
      </FieldGroup>
    </div>
  );
}
