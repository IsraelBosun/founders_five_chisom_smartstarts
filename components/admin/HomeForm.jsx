"use client";

import {
  CheckboxField,
  FieldGroup,
  ObjectListField,
  StringListField,
  TextAreaField,
  TextField,
} from "./fields";

export default function HomeForm({ value, onChange }) {
  const set = (group, field, val) =>
    onChange({ ...value, [group]: { ...value[group], [field]: val } });

  return (
    <div className="space-y-6">
      <FieldGroup title="Hero section">
        <TextField
          label="Meta line (e.g. Est. 2024 - Online - Pan-Africa)"
          value={value.hero.metaLine}
          onChange={(v) => set("hero", "metaLine", v)}
        />
        <TextField
          label="Headline - plain part"
          value={value.hero.titleLead}
          onChange={(v) => set("hero", "titleLead", v)}
        />
        <TextField
          label="Headline - accent part (italic)"
          value={value.hero.titleAccent}
          onChange={(v) => set("hero", "titleAccent", v)}
        />
        <TextAreaField
          label="Hero paragraph"
          value={value.hero.text}
          onChange={(v) => set("hero", "text", v)}
        />
        <TextField
          label="Primary button label"
          value={value.hero.primaryLabel}
          onChange={(v) => set("hero", "primaryLabel", v)}
        />
        <TextField
          label="WhatsApp button label"
          value={value.hero.whatsappLabel}
          onChange={(v) => set("hero", "whatsappLabel", v)}
        />
        <TextField
          label="Hero image caption"
          value={value.hero.imageCaption}
          onChange={(v) => set("hero", "imageCaption", v)}
        />
        <TextField
          label="Top stat label"
          value={value.hero.statTopLabel}
          onChange={(v) => set("hero", "statTopLabel", v)}
        />
        <TextField
          label="Top stat value"
          value={value.hero.statTopValue}
          onChange={(v) => set("hero", "statTopValue", v)}
        />
        <TextField
          label="Bottom stat label"
          value={value.hero.statBottomLabel}
          onChange={(v) => set("hero", "statBottomLabel", v)}
        />
        <TextField
          label="Bottom stat value"
          value={value.hero.statBottomValue}
          onChange={(v) => set("hero", "statBottomValue", v)}
        />
        <TextAreaField
          label="Hero quote note"
          value={value.hero.note}
          onChange={(v) => set("hero", "note", v)}
        />
      </FieldGroup>

      <FieldGroup title="Scrolling ticker">
        <StringListField
          label="Ticker items"
          items={value.ticker.items}
          onChange={(v) => set("ticker", "items", v)}
        />
      </FieldGroup>

      <FieldGroup title="Problem section">
        <TextField
          label="Section label"
          value={value.problem.label}
          onChange={(v) => set("problem", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.problem.titleLead}
          onChange={(v) => set("problem", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.problem.titleAccent}
          onChange={(v) => set("problem", "titleAccent", v)}
        />
        <ObjectListField
          label="Problem cards"
          items={value.problem.cards}
          itemLabel="Card"
          onChange={(v) => set("problem", "cards", v)}
          newItem={() => ({ quote: "", label: "", featured: false })}
          renderItem={(item, update) => (
            <>
              <TextAreaField
                label="Quote"
                value={item.quote}
                onChange={(v) => update({ ...item, quote: v })}
              />
              <TextField
                label="Label"
                value={item.label}
                onChange={(v) => update({ ...item, label: v })}
              />
              <CheckboxField
                label="Featured (highlighted card)"
                checked={item.featured}
                onChange={(v) => update({ ...item, featured: v })}
              />
            </>
          )}
        />
      </FieldGroup>

      <FieldGroup title="Process intro (5-step teaser)">
        <TextField
          label="Section label"
          value={value.processIntro.label}
          onChange={(v) => set("processIntro", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.processIntro.titleLead}
          onChange={(v) => set("processIntro", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.processIntro.titleAccent}
          onChange={(v) => set("processIntro", "titleAccent", v)}
        />
        <TextAreaField
          label="Description"
          value={value.processIntro.text}
          onChange={(v) => set("processIntro", "text", v)}
        />
      </FieldGroup>

      <FieldGroup title="Before / after comparison">
        <TextField
          label="Section label"
          value={value.difference.label}
          onChange={(v) => set("difference", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.difference.titleLead}
          onChange={(v) => set("difference", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.difference.titleAccent}
          onChange={(v) => set("difference", "titleAccent", v)}
        />
        <TextField
          label="Title - closing part"
          value={value.difference.titleEnd}
          onChange={(v) => set("difference", "titleEnd", v)}
        />
        <TextField
          label="'Before' card title"
          value={value.difference.beforeTitle}
          onChange={(v) => set("difference", "beforeTitle", v)}
        />
        <TextField
          label="'Before' card subtitle"
          value={value.difference.beforeSubtitle}
          onChange={(v) => set("difference", "beforeSubtitle", v)}
        />
        <StringListField
          label="'Before' bullet points"
          items={value.difference.beforePoints}
          onChange={(v) => set("difference", "beforePoints", v)}
        />
        <TextField
          label="'After' card title"
          value={value.difference.afterTitle}
          onChange={(v) => set("difference", "afterTitle", v)}
        />
        <TextField
          label="'After' card subtitle"
          value={value.difference.afterSubtitle}
          onChange={(v) => set("difference", "afterSubtitle", v)}
        />
        <StringListField
          label="'After' bullet points"
          items={value.difference.afterPoints}
          onChange={(v) => set("difference", "afterPoints", v)}
        />
      </FieldGroup>

      <FieldGroup title="Featured testimonial quote">
        <TextField
          label="Section label"
          value={value.testimonialFeature.label}
          onChange={(v) => set("testimonialFeature", "label", v)}
        />
        <TextAreaField
          label="Quote - opening part"
          value={value.testimonialFeature.quoteLead}
          onChange={(v) => set("testimonialFeature", "quoteLead", v)}
        />
        <TextField
          label="Quote - accent part"
          value={value.testimonialFeature.quoteAccent}
          onChange={(v) => set("testimonialFeature", "quoteAccent", v)}
        />
        <TextAreaField
          label="Quote - closing part"
          value={value.testimonialFeature.quoteEnd}
          onChange={(v) => set("testimonialFeature", "quoteEnd", v)}
        />
        <p className="text-xs text-neutral-400">
          This uses the first entry in "Client testimonials" below as its name/role.
        </p>
      </FieldGroup>

      <FieldGroup title="More client notes label">
        <TextField
          label="Section label"
          value={value.moreNotes.label}
          onChange={(v) => set("moreNotes", "label", v)}
        />
      </FieldGroup>

      <FieldGroup title="Client testimonials">
        <ObjectListField
          label="Testimonials"
          items={value.testimonials.items}
          itemLabel="Testimonial"
          onChange={(v) => set("testimonials", "items", v)}
          newItem={() => ({ quote: "", name: "", role: "" })}
          renderItem={(item, update) => (
            <>
              <TextAreaField
                label="Quote"
                value={item.quote}
                onChange={(v) => update({ ...item, quote: v })}
              />
              <TextField
                label="Name"
                value={item.name}
                onChange={(v) => update({ ...item, name: v })}
              />
              <TextField
                label="Role"
                value={item.role}
                onChange={(v) => update({ ...item, role: v })}
              />
            </>
          )}
        />
      </FieldGroup>

      <FieldGroup title="Why it matters section">
        <TextField
          label="Section label"
          value={value.why.label}
          onChange={(v) => set("why", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.why.titleLead}
          onChange={(v) => set("why", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.why.titleAccent}
          onChange={(v) => set("why", "titleAccent", v)}
        />
        <TextField
          label="Title - closing part"
          value={value.why.titleEnd}
          onChange={(v) => set("why", "titleEnd", v)}
        />
        <TextAreaField
          label="Description"
          value={value.why.text}
          onChange={(v) => set("why", "text", v)}
        />
        <TextField
          label="Image caption"
          value={value.why.imageCaption}
          onChange={(v) => set("why", "imageCaption", v)}
        />
        <ObjectListField
          label="Benefits"
          items={value.why.benefits}
          itemLabel="Benefit"
          onChange={(v) => set("why", "benefits", v)}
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

      <FieldGroup title="Services teaser">
        <TextField
          label="Section label"
          value={value.servicesIntro.label}
          onChange={(v) => set("servicesIntro", "label", v)}
        />
        <TextField
          label="'View all' button label"
          value={value.servicesIntro.buttonLabel}
          onChange={(v) => set("servicesIntro", "buttonLabel", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.servicesIntro.titleLead}
          onChange={(v) => set("servicesIntro", "titleLead", v)}
        />
        <TextField
          label="Title - accent part"
          value={value.servicesIntro.titleAccent}
          onChange={(v) => set("servicesIntro", "titleAccent", v)}
        />
      </FieldGroup>
    </div>
  );
}
