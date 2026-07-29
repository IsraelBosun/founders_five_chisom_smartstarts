"use client";

import { FieldGroup, ObjectListField, TextAreaField, TextField } from "./fields";

export default function ProcessForm({ value, onChange }) {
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

      <FieldGroup title="Five-step intro">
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
        <TextAreaField
          label="Description"
          value={value.intro.text}
          onChange={(v) => set("intro", "text", v)}
        />
      </FieldGroup>

      <FieldGroup title="Process steps">
        <ObjectListField
          label="Steps"
          items={value.steps}
          itemLabel="Step"
          onChange={(v) => onChange({ ...value, steps: v })}
          newItem={() => ({ title: "", short: "", text: "" })}
          renderItem={(item, update) => (
            <>
              <TextField
                label="Title"
                value={item.title}
                onChange={(v) => update({ ...item, title: v })}
              />
              <TextField
                label="Short label (compact view)"
                value={item.short}
                onChange={(v) => update({ ...item, short: v })}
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

      <FieldGroup title="Closing section">
        <TextField
          label="Section label"
          value={value.outro.label}
          onChange={(v) => set("outro", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.outro.titleLead}
          onChange={(v) => set("outro", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.outro.titleAccent}
          onChange={(v) => set("outro", "titleAccent", v)}
        />
        <TextAreaField
          label="Description"
          value={value.outro.text}
          onChange={(v) => set("outro", "text", v)}
        />
        <TextField
          label="Image caption"
          value={value.outro.imageCaption}
          onChange={(v) => set("outro", "imageCaption", v)}
        />
      </FieldGroup>
    </div>
  );
}
