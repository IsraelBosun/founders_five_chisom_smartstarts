"use client";

import {
  FieldGroup,
  ImageField,
  ObjectListField,
  TextAreaField,
  TextField,
} from "./fields";

export default function GeneralForm({ value, onChange }) {
  const set = (group, field, val) =>
    onChange({ ...value, [group]: { ...value[group], [field]: val } });

  return (
    <div className="space-y-6">
      <FieldGroup title="Contact details">
        <TextField
          label="Email address"
          value={value.contact.email}
          onChange={(v) => set("contact", "email", v)}
        />
        <TextField
          label="Phone (displayed)"
          value={value.contact.phoneDisplay}
          onChange={(v) => set("contact", "phoneDisplay", v)}
        />
        <TextField
          label="WhatsApp number (digits only, with country code)"
          value={value.contact.whatsappNumber}
          onChange={(v) => set("contact", "whatsappNumber", v)}
        />
        <TextAreaField
          label="WhatsApp default message"
          value={value.contact.whatsappMessage}
          onChange={(v) => set("contact", "whatsappMessage", v)}
        />
        <TextField
          label="Instagram URL"
          value={value.contact.instagramUrl}
          onChange={(v) => set("contact", "instagramUrl", v)}
        />
        <TextField
          label="Facebook URL"
          value={value.contact.facebookUrl}
          onChange={(v) => set("contact", "facebookUrl", v)}
        />
        <TextField
          label="LinkedIn URL"
          value={value.contact.linkedinUrl}
          onChange={(v) => set("contact", "linkedinUrl", v)}
        />
      </FieldGroup>

      <FieldGroup title="Navigation menu">
        <ObjectListField
          label="Menu items"
          items={value.nav.items}
          itemLabel="Link"
          onChange={(items) => set("nav", "items", items)}
          newItem={() => ({ label: "New link", href: "/" })}
          renderItem={(item, update) => (
            <>
              <TextField
                label="Label"
                value={item.label}
                onChange={(v) => update({ ...item, label: v })}
              />
              <TextField
                label="Link (path)"
                value={item.href}
                onChange={(v) => update({ ...item, href: v })}
              />
            </>
          )}
        />
        <TextField
          label="Book-a-call button label"
          value={value.nav.ctaLabel}
          onChange={(v) => set("nav", "ctaLabel", v)}
        />
      </FieldGroup>

      <FieldGroup title="Footer">
        <TextAreaField
          label="Footer blurb"
          value={value.footer.blurb}
          onChange={(v) => set("footer", "blurb", v)}
        />
        <TextField
          label="Working hours line"
          value={value.footer.hoursLine}
          onChange={(v) => set("footer", "hoursLine", v)}
        />
        <TextField
          label="Mode line (e.g. Online consultations)"
          value={value.footer.modeLine}
          onChange={(v) => set("footer", "modeLine", v)}
        />
        <TextField
          label="Copyright line"
          value={value.footer.copyright}
          onChange={(v) => set("footer", "copyright", v)}
        />
        <TextField
          label="Tagline"
          value={value.footer.tagline}
          onChange={(v) => set("footer", "tagline", v)}
        />
      </FieldGroup>

      <FieldGroup title="Booking CTA banner (shown on every page)">
        <TextField
          label="Label (e.g. Let's begin)"
          value={value.cta.label}
          onChange={(v) => set("cta", "label", v)}
        />
        <TextField
          label="Title - plain part"
          value={value.cta.titleLead}
          onChange={(v) => set("cta", "titleLead", v)}
        />
        <TextField
          label="Title - accent part (italic)"
          value={value.cta.titleAccent}
          onChange={(v) => set("cta", "titleAccent", v)}
        />
        <TextField
          label="Title - closing part"
          value={value.cta.titleEnd}
          onChange={(v) => set("cta", "titleEnd", v)}
        />
        <TextAreaField
          label="Description"
          value={value.cta.text}
          onChange={(v) => set("cta", "text", v)}
        />
        <TextField
          label="Primary button label"
          value={value.cta.primaryLabel}
          onChange={(v) => set("cta", "primaryLabel", v)}
        />
        <TextField
          label="Secondary (WhatsApp) button label"
          value={value.cta.secondaryLabel}
          onChange={(v) => set("cta", "secondaryLabel", v)}
        />
      </FieldGroup>

      <FieldGroup title="Site images">
        <ImageField
          label="Founder photo"
          value={value.images.founder}
          onChange={(v) => set("images", "founder", v)}
        />
        <ImageField
          label="Finance photo"
          value={value.images.finance}
          onChange={(v) => set("images", "finance", v)}
        />
        <ImageField
          label="Team photo"
          value={value.images.team}
          onChange={(v) => set("images", "team", v)}
        />
        <ImageField
          label="Meeting photo"
          value={value.images.meeting}
          onChange={(v) => set("images", "meeting", v)}
        />
        <ImageField
          label="Workspace photo"
          value={value.images.workspace}
          onChange={(v) => set("images", "workspace", v)}
        />
        <ImageField
          label="Documents photo"
          value={value.images.documents}
          onChange={(v) => set("images", "documents", v)}
        />
      </FieldGroup>
    </div>
  );
}
