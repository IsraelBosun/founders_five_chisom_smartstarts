"use client";

import { useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { uploadImage } from "../../lib/storage";

const inputClass =
  "w-full rounded-md border border-[var(--line)] bg-[var(--paper)] px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--gold-2)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/30";

export function Field({ label, children }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-[var(--green)]">{label}</span>
      {children}
    </label>
  );
}

export function TextField({ label, value, onChange }) {
  return (
    <Field label={label}>
      <input
        type="text"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </Field>
  );
}

export function TextAreaField({ label, value, onChange, rows = 3 }) {
  return (
    <Field label={label}>
      <textarea
        value={value ?? ""}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </Field>
  );
}

export function PasswordField({ label, value, onChange, autoComplete }) {
  const [visible, setVisible] = useState(false);
  return (
    <Field label={label}>
      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          required
          autoComplete={autoComplete}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} pr-10`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex items-center px-3 text-[var(--muted)] hover:text-[var(--green)]"
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </Field>
  );
}

export function CheckboxField({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={!!checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-[var(--line)] accent-[var(--gold-2)]"
      />
      <span className="font-medium text-[var(--green)]">{label}</span>
    </label>
  );
}

export function ImageField({ label, value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const url = await uploadImage(file);
      onChange(url);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <Field label={label}>
      <div className="space-y-2">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="text"
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/example.jpg"
            className={`flex-1 ${inputClass}`}
          />
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt=""
              className="h-12 w-16 shrink-0 rounded object-cover border border-[var(--line)]"
            />
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="cursor-pointer rounded-md bg-[var(--green)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--green-3)]">
            {uploading ? "Uploading..." : "Upload image"}
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
          </label>
          {error ? <span className="text-xs text-red-600">{error}</span> : null}
        </div>
      </div>
    </Field>
  );
}

export function StringListField({ label, items, onChange }) {
  const list = items || [];
  return (
    <div>
      <span className="mb-1 block text-sm font-medium text-[var(--green)]">{label}</span>
      <div className="space-y-2">
        {list.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const next = [...list];
                next[index] = e.target.value;
                onChange(next);
              }}
              className={`flex-1 ${inputClass}`}
            />
            <button
              type="button"
              onClick={() => onChange(list.filter((_, i) => i !== index))}
              className="rounded-md border border-[var(--line)] px-2 py-2 text-xs text-[var(--muted)] hover:border-red-300 hover:text-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...list, ""])}
        className="mt-2 rounded-md border border-[var(--gold-2)]/50 px-3 py-1.5 text-xs font-medium text-[var(--green)] hover:bg-[var(--cream)]"
      >
        + Add item
      </button>
    </div>
  );
}

export function ObjectListField({ label, items, onChange, renderItem, newItem, itemLabel }) {
  const list = items || [];
  return (
    <div>
      <span className="mb-2 block text-sm font-medium text-[var(--green)]">{label}</span>
      <div className="space-y-4">
        {list.map((item, index) => (
          <div
            key={index}
            className="rounded-lg border border-[var(--line)] bg-[var(--paper)] p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--gold-2)]">
                {itemLabel || "Item"} {index + 1}
              </span>
              <button
                type="button"
                onClick={() => onChange(list.filter((_, i) => i !== index))}
                className="rounded-md border border-[var(--line)] px-2 py-1 text-xs text-[var(--muted)] hover:border-red-300 hover:text-red-600"
              >
                Remove
              </button>
            </div>
            <div className="space-y-3">
              {renderItem(item, (updated) => {
                const next = [...list];
                next[index] = updated;
                onChange(next);
              })}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...list, newItem()])}
        className="mt-3 rounded-md border border-[var(--gold-2)]/50 px-3 py-1.5 text-xs font-medium text-[var(--green)] hover:bg-[var(--cream)]"
      >
        + Add {itemLabel || "item"}
      </button>
    </div>
  );
}

export function FieldGroup({ title, children }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white shadow-sm">
      <div className="border-b border-[var(--line)] bg-[var(--cream)] px-5 py-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--green)]">
          {title}
        </h3>
      </div>
      <div className="space-y-4 p-5">{children}</div>
    </div>
  );
}

export function setPath(obj, key, value) {
  return { ...obj, [key]: value };
}
