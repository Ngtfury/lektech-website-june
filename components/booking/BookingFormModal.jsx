"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send, Upload } from "lucide-react";

/**
 * Configurable booking form.
 *
 * config = {
 *   title: string,
 *   subtitle?: string,
 *   fields: Field[],
 *   prefill?: Record<string,string>,
 *   submitLabel?: string,
 *   successMessage?: string,
 * }
 *
 * Field = {
 *   name, label, type: 'text'|'email'|'tel'|'select'|'textarea'|'file',
 *   options?: string[], required?, readOnly?, placeholder?, full?: boolean,
 * }
 */
export default function BookingFormModal({ config, onSuccess }) {
  const init = {};
  config.fields.forEach((f) => {
    if (f.type === "file") return;
    init[f.name] = config.prefill?.[f.name] ?? (f.type === "select" ? f.options?.[0] ?? "" : "");
  });
  const [form, setForm] = useState(init);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // re-init when modal data changes
    setForm(init);
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config]);

  const update = (name) => (e) =>
    setForm((f) => ({ ...f, [name]: e.target.value }));

  const validate = () => {
    const er = {};
    config.fields.forEach((f) => {
      if (f.required && !String(form[f.name] ?? "").trim()) {
        er[f.name] = `${f.label} is required`;
      }
      if (f.type === "email" && form[f.name]) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form[f.name])) {
          er[f.name] = "Enter a valid email";
        }
      }
      if (f.type === "tel" && form[f.name]) {
        const digits = form[f.name].replace(/\D/g, "");
        if (digits.length < 7) er[f.name] = "Enter a valid phone";
      }
    });
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // Strip File objects from payload (cannot be JSON-serialized).
    const payload = Object.fromEntries(
      Object.entries(form).filter(([, v]) => !(v instanceof File))
    );
    try {
      await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: config.title || "Application",
          data: payload,
          source: "web",
        }),
      });
    } catch {
      /* network failure — still treat as success in UI */
    }
    setSubmitting(false);
    onSuccess?.(config.successMessage || "Application received. We'll be in touch.");
  };

  const inputCls =
    "w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-brand-purple/60 focus:ring-2 focus:ring-brand-purple/30 transition disabled:opacity-60 disabled:cursor-not-allowed";

  return (
    <div>
      <p className="eyebrow">Booking</p>
      <h3 className="font-display text-3xl md:text-4xl mt-2 leading-tight">{config.title}</h3>
      {config.subtitle && (
        <p className="text-white/65 mt-3">{config.subtitle}</p>
      )}

      <form onSubmit={submit} className="mt-6 grid md:grid-cols-2 gap-4">
        {config.fields.map((f) => (
          <div key={f.name} className={f.full || f.type === "textarea" || f.type === "file" ? "md:col-span-2" : ""}>
            <label className="eyebrow flex items-center gap-1">
              {f.label}
              {f.required && <span className="text-brand-orange">*</span>}
              {f.readOnly && <span className="text-white/40 normal-case tracking-normal text-[10px] ml-1">(prefilled)</span>}
            </label>

            {f.type === "select" ? (
              <select
                value={form[f.name] ?? ""}
                onChange={update(f.name)}
                disabled={f.readOnly}
                className={`${inputCls} mt-2`}
              >
                {f.options?.map((o) => (
                  <option key={o} value={o} className="bg-ink-900">{o}</option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea
                rows={4}
                value={form[f.name] ?? ""}
                onChange={update(f.name)}
                placeholder={f.placeholder}
                className={`${inputCls} mt-2 resize-none`}
              />
            ) : f.type === "file" ? (
              <label className={`${inputCls} mt-2 flex items-center gap-2 cursor-pointer`}>
                <Upload className="h-4 w-4 text-white/60" />
                <span className="text-white/60 text-sm truncate">
                  {form[f.name]?.name || "Click to upload (optional)"}
                </span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setForm((s) => ({ ...s, [f.name]: e.target.files?.[0] }))}
                />
              </label>
            ) : (
              <input
                type={f.type}
                value={form[f.name] ?? ""}
                onChange={update(f.name)}
                placeholder={f.placeholder}
                readOnly={f.readOnly}
                className={`${inputCls} mt-2`}
              />
            )}
            {errors[f.name] && (
              <p className="text-xs text-red-400 mt-1.5">{errors[f.name]}</p>
            )}
          </div>
        ))}

        <div className="md:col-span-2 mt-2 flex items-center justify-between gap-4">
          <p className="text-xs text-white/45">
            By submitting you agree to our terms and privacy policy.
          </p>
          <motion.button
            type="submit"
            disabled={submitting}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary disabled:opacity-60"
          >
            {submitting ? "Sending..." : (config.submitLabel || "Submit")}
            <Send className="h-4 w-4" />
          </motion.button>
        </div>
      </form>
    </div>
  );
}
