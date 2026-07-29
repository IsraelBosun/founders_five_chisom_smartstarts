"use client";

import {
  FieldGroup,
  ObjectListField,
  StringListField,
  TextAreaField,
  TextField,
} from "./fields";

export default function AboutForm({ value, onChange }) {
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

      <FieldGroup title="Our belief section">
        <TextField
          label="Section label"
          value={value.belief.label}
          onChange={(v) => set("belief", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.belief.titleLead}
          onChange={(v) => set("belief", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.belief.titleAccent}
          onChange={(v) => set("belief", "titleAccent", v)}
        />
        <StringListField
          label="Paragraphs"
          items={value.belief.paragraphs}
          onChange={(v) => set("belief", "paragraphs", v)}
        />
      </FieldGroup>

      <FieldGroup title="What makes us different">
        <TextField
          label="Section label"
          value={value.different.label}
          onChange={(v) => set("different", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.different.titleLead}
          onChange={(v) => set("different", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.different.titleAccent}
          onChange={(v) => set("different", "titleAccent", v)}
        />
        <TextAreaField
          label="Description"
          value={value.different.text}
          onChange={(v) => set("different", "text", v)}
        />
        <StringListField
          label="Pills"
          items={value.different.pills}
          onChange={(v) => set("different", "pills", v)}
        />
        <TextField
          label="Image caption"
          value={value.different.imageCaption}
          onChange={(v) => set("different", "imageCaption", v)}
        />
      </FieldGroup>

      <FieldGroup title="Values">
        <ObjectListField
          label="Value cards"
          items={value.values}
          itemLabel="Value"
          onChange={(v) => onChange({ ...value, values: v })}
          newItem={() => ({ title: "", text: "" })}
          renderItem={(item, update) => (
            <>
              <TextField
                label="Title"
                value={item.title}
                onChange={(v) => update({ ...item, title: v })}
              />
              <TextAreaField
                label="Text"
                value={item.text}
                onChange={(v) => update({ ...item, text: v })}
              />
            </>
          )}
        />
      </FieldGroup>
    </div>
  );
}
