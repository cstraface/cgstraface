import { useState } from "react";
import {
  BUDGET_LABELS,
  BUSINESS_MODELS,
  DESCRIPTION_MAX,
  MARKET_SIZES,
  PLATFORMS,
  PRIORITY_DIMS,
  PRIORITY_LEVELS,
  PRODUCT_TYPES,
  ROLES,
  TIMELINES,
} from "@/src/content/intakeOptions";
import Turnstile from "./Turnstile";
import useProtectedSubmit from "./useProtectedSubmit";

const EMPTY_FORM = {
  fullName: "",
  company: "",
  email: "",
  role: "",
  projectName: "",
  summary: "",
  description: "",
  solution: "",
  targetUsers: "",
  marketSize: "",
  businessModel: "",
  competitors: "",
  productTypes: [],
  platforms: [],
  priSpeed: "",
  priDesign: "",
  priScale: "",
  priSecurity: "",
  budget: 3,
  timeline: "",
  techStack: "",
  integrations: "",
  referenceUrl: "",
  successMetric: "",
  anythingElse: "",
};

const PROGRESS_KEYS = [
  "fullName", "email", "projectName", "summary", "description",
  "targetUsers", "role", "company", "solution", "businessModel",
  "marketSize", "timeline", "techStack", "successMetric",
];

function Step({ num, title }) {
  return (
    <div className="step">
      <span>{num}</span>
      <h2>{title}</h2>
    </div>
  );
}

function Field({ label, required, hint, error, children }) {
  return (
    <label className={`field${error ? " has-error" : ""}`}>
      <span>
        {label}
        {required && <em className="req" aria-label="required">*</em>}
      </span>
      {hint && <small className="hint">{hint}</small>}
      {children}
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}

function Pills({ options, selected, onToggle }) {
  return (
    <div className="pills">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          className="pill"
          aria-pressed={selected.includes(o)}
          onClick={() => onToggle(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export default function IntakeForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const { submit, status, error, setToken, turnstile, honeypotField } =
    useProtectedSubmit("/api/intake");

  const filled =
    PROGRESS_KEYS.filter((k) => String(form[k]).trim()).length +
    (form.productTypes.length > 0 ? 1 : 0);
  const progress = Math.round((filled / (PROGRESS_KEYS.length + 1)) * 100);

  const set = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };
  const onChange = (e) => set(e.target.name, e.target.value);
  const toggle = (field, value) =>
    set(
      field,
      form[field].includes(value)
        ? form[field].filter((v) => v !== value)
        : [...form[field], value]
    );

  function validate() {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (!form.projectName.trim()) e.projectName = "Please give the project a name.";
    if (!form.summary.trim()) e.summary = "Please provide a brief summary.";
    if (!form.description.trim()) e.description = "Please describe the problem.";
    if (!form.targetUsers.trim()) e.targetUsers = "Please describe your target users.";
    if (form.productTypes.length === 0) e.productTypes = "Please select at least one product type.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!validate()) {
      requestAnimationFrame(() =>
        document.querySelector(".has-error")?.scrollIntoView({ behavior: "smooth", block: "center" })
      );
      return;
    }
    if (await submit(form)) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (status === "sent") {
    return (
      <div className="form-card form-success" role="status">
        <div className="check" aria-hidden="true">✓</div>
        <h2>You&rsquo;re all set.</h2>
        <p>
          Your project brief has been received. We&rsquo;ll review it carefully and follow up
          within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form className="intake" onSubmit={onSubmit} noValidate>
      <div className="progress" aria-label={`Form ${progress}% complete`}>
        <div className="progress__meta">
          <span>Completion</span>
          <span>{progress}%</span>
        </div>
        <div className="progress__track">
          <div className="progress__fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <Step num="01" title="About You" />
      <div className="field-row">
        <Field label="Full Name" required error={errors.fullName}>
          <input name="fullName" value={form.fullName} onChange={onChange} placeholder="Jane Smith" autoComplete="name" maxLength={100} />
        </Field>
        <Field label="Company / Organization">
          <input name="company" value={form.company} onChange={onChange} placeholder="Acme Corp" autoComplete="organization" maxLength={150} />
        </Field>
      </div>
      <div className="field-row">
        <Field label="Email Address" required error={errors.email}>
          <input type="email" name="email" value={form.email} onChange={onChange} placeholder="jane@acmecorp.com" autoComplete="email" maxLength={254} />
        </Field>
        <Field label="Your Role">
          <select name="role" value={form.role} onChange={onChange}>
            <option value="">Select your role</option>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </Field>
      </div>

      <Step num="02" title="Project Overview" />
      <Field label="Project / Product Name" required error={errors.projectName}>
        <input name="projectName" value={form.projectName} onChange={onChange} placeholder="e.g. TaskFlow, Launchpad, etc." maxLength={150} />
      </Field>
      <Field label="One-Line Summary" required error={errors.summary}>
        <input name="summary" value={form.summary} onChange={onChange} placeholder="e.g. A mobile app that helps teams track field service jobs in real time" maxLength={300} />
      </Field>
      <Field
        label="Describe the Problem You’re Solving"
        required
        hint="What’s broken or missing today? Who feels this pain most?"
        error={errors.description}
      >
        <textarea name="description" value={form.description} onChange={onChange} maxLength={DESCRIPTION_MAX} rows={5} placeholder="Right now, field technicians have to call dispatch to update job status..." />
        <small className="count">{form.description.length} / {DESCRIPTION_MAX}</small>
      </Field>
      <Field label="What Does Your Solution Look Like?" hint="High-level product idea — rough ideas are helpful too.">
        <textarea name="solution" value={form.solution} onChange={onChange} rows={4} maxLength={3000} placeholder="A mobile app where techs can tap to update status, add photos..." />
      </Field>

      <Step num="03" title="Users & Market" />
      <Field label="Who Are the Primary Users?" required error={errors.targetUsers}>
        <input name="targetUsers" value={form.targetUsers} onChange={onChange} placeholder="e.g. Field service technicians at mid-size HVAC companies" maxLength={300} />
      </Field>
      <div className="field-row">
        <Field label="Estimated Market Size">
          <select name="marketSize" value={form.marketSize} onChange={onChange}>
            <option value="">Select range</option>
            {MARKET_SIZES.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>
        <Field label="Business Model">
          <select name="businessModel" value={form.businessModel} onChange={onChange}>
            <option value="">Select model</option>
            {BUSINESS_MODELS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Who Are Your Competitors? (Optional)">
        <input name="competitors" value={form.competitors} onChange={onChange} placeholder="e.g. ServiceTitan, Jobber — or 'None that we know of'" maxLength={300} />
      </Field>

      <Step num="04" title="Product Type & Platform" />
      <div className={`field${errors.productTypes ? " has-error" : ""}`}>
        <span>
          What are you building? <em className="req" aria-label="required">*</em>{" "}
          <small className="hint-inline">(select all that apply)</small>
        </span>
        <Pills options={PRODUCT_TYPES} selected={form.productTypes} onToggle={(v) => toggle("productTypes", v)} />
        {errors.productTypes && <small className="field-error">{errors.productTypes}</small>}
      </div>
      <div className="field">
        <span>
          Platforms Needed <small className="hint-inline">(select all that apply)</small>
        </span>
        <Pills options={PLATFORMS} selected={form.platforms} onToggle={(v) => toggle("platforms", v)} />
      </div>

      <Step num="05" title="Priorities & Constraints" />
      <div className="field">
        <span>Rate the importance of each dimension</span>
        <div className="priorities">
          {PRIORITY_DIMS.map(({ key, label }) => (
            <div className="priority" key={key} role="group" aria-label={label}>
              <span>{label}</span>
              <div className="segmented">
                {PRIORITY_LEVELS.map((lvl) => (
                  <button key={lvl} type="button" aria-pressed={form[key] === lvl} onClick={() => set(key, lvl)}>
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Field label="Estimated Budget Range">
        <output className="budget">{BUDGET_LABELS[form.budget]}</output>
        <input type="range" min="0" max={BUDGET_LABELS.length - 1} step="1" value={form.budget} onChange={(e) => set("budget", Number(e.target.value))} />
        <span className="range-labels">
          <small>&lt; $5K</small>
          <small>$500K+</small>
        </span>
      </Field>
      <Field label="Desired Go-Live Timeline">
        <select name="timeline" value={form.timeline} onChange={onChange}>
          <option value="">Select timeline</option>
          {TIMELINES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>

      <Step num="06" title="Additional Context" />
      <Field label="Existing Tech Stack / Preferences" hint="Languages, frameworks, platforms, or cloud providers you already use or prefer.">
        <input name="techStack" value={form.techStack} onChange={onChange} placeholder="e.g. React, Node.js, AWS, PostgreSQL" maxLength={300} />
      </Field>
      <Field label="Key Integrations Needed" hint="Third-party tools, APIs, or data sources this product needs to connect to.">
        <input name="integrations" value={form.integrations} onChange={onChange} placeholder="e.g. Stripe, Salesforce, Google Maps, internal ERP" maxLength={300} />
      </Field>
      <Field label="Reference / Inspiration URL">
        <input type="url" name="referenceUrl" value={form.referenceUrl} onChange={onChange} placeholder="https://" maxLength={500} />
      </Field>
      <Field label="How Will You Measure Success?" hint="What does a successful outcome look like 6 months after launch?">
        <textarea name="successMetric" value={form.successMetric} onChange={onChange} rows={3} maxLength={2000} placeholder="e.g. 500 active subscribers, 40% reduction in call volume, <2s load time..." />
      </Field>
      <Field label="Anything Else We Should Know?">
        <textarea name="anythingElse" value={form.anythingElse} onChange={onChange} rows={3} maxLength={3000} placeholder="Known blockers, stakeholder constraints, regulatory considerations, previous attempts..." />
      </Field>

      {honeypotField}

      <div className="submit-row">
        <Turnstile ref={turnstile} onToken={setToken} />
        <p className="muted">
          Fields marked <em className="req">*</em> are required. We&rsquo;ll follow up within{" "}
          <strong>1–2 business days</strong>.
        </p>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Submit project brief →"}
        </button>
      </div>

      <div className="legal">
        <p><strong>Mutual Confidentiality</strong></p>
        <p>
          By submitting this form, both you and Brick Enterprises LLC agree to treat all
          information exchanged in connection with this project discussion as confidential.
          Neither party will disclose the other&rsquo;s proprietary information, business
          details, technical concepts, or project specifics to any third party without prior
          written consent. This mutual obligation of confidentiality applies from the date of
          submission and remains in effect for two (2) years, or until the information
          becomes publicly available through no fault of either party. Submission of this
          form does not create a binding contract or obligate either party to enter into a
          formal agreement.
        </p>
      </div>
    </form>
  );
}
