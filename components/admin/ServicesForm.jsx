"use client";

import {
  FieldGroup,
  ObjectListField,
  StringListField,
  TextAreaField,
  TextField,
} from "./fields";

export default function ServicesForm({ value, onChange }) {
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

      <FieldGroup title="Services list intro">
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
      </FieldGroup>

      <FieldGroup title="Services">
        <ObjectListField
          label="Service cards"
          items={value.items}
          itemLabel="Service"
          onChange={(v) => onChange({ ...value, items: v })}
          newItem={() => ({ title: "", kicker: "", text: "" })}
          renderItem={(item, update) => (
            <>
              <TextField
                label="Title"
                value={item.title}
                onChange={(v) => update({ ...item, title: v })}
              />
              <TextField
                label="Kicker"
                value={item.kicker}
                onChange={(v) => update({ ...item, kicker: v })}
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

      <FieldGroup title="Best fit section">
        <TextField
          label="Section label"
          value={value.bestFit.label}
          onChange={(v) => set("bestFit", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.bestFit.titleLead}
          onChange={(v) => set("bestFit", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.bestFit.titleAccent}
          onChange={(v) => set("bestFit", "titleAccent", v)}
        />
        <TextAreaField
          label="Description"
          value={value.bestFit.text}
          onChange={(v) => set("bestFit", "text", v)}
        />
        <StringListField
          label="Pills"
          items={value.bestFit.pills}
          onChange={(v) => set("bestFit", "pills", v)}
        />
        <TextField
          label="Image caption"
          value={value.bestFit.imageCaption}
          onChange={(v) => set("bestFit", "imageCaption", v)}
        />
      </FieldGroup>
    </div>
  );
}
