import { useState } from "react";
import { Check, AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";

const FREQUENCIES = ["Real-time", "Daily digest", "Weekly digest", "Off"];

const initialValues = {
  displayName: "",
  email: "",
  password: "",
  confirmPassword: "",
  frequency: "Daily digest",
};

function validate(values) {
  const errors = {};

  if (!values.displayName.trim()) {
    errors.displayName = "Display name is required.";
  } else if (values.displayName.trim().length < 2) {
    errors.displayName = "Must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  // Password is optional here — only validate if the user starts typing one.
  if (values.password || values.confirmPassword) {
    if (values.password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }
    if (values.confirmPassword !== values.password) {
      errors.confirmPassword = "Passwords don't match.";
    }
  }

  return errors;
}

function Field({ label, error, touched, children }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {touched && error && (
        <p className="flex items-center gap-1 text-xs text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (hasError) =>
  `w-full rounded-lg border px-3 py-2 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:ring-2 ${
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-100"
      : "border-slate-300 focus:border-slate-400 focus:ring-slate-100"
  }`;

export default function SettingsForm() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | saving | saved

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  const setField = (name) => (e) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));

  const markTouched = (name) => () =>
    setTouched((t) => ({ ...t, [name]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      displayName: true,
      email: true,
      password: true,
      confirmPassword: true,
    });
    if (!isValid) return;

    setStatus("saving");
    setTimeout(() => setStatus("saved"), 900);
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Account settings
        </h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Update your profile and notification preferences.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field
          label="Display name"
          error={errors.displayName}
          touched={touched.displayName}
        >
          <input
            type="text"
            value={values.displayName}
            onChange={setField("displayName")}
            onBlur={markTouched("displayName")}
            placeholder="Hamza Ahmed"
            className={inputClass(touched.displayName && errors.displayName)}
          />
        </Field>

        <Field label="Email" error={errors.email} touched={touched.email}>
          <input
            type="email"
            value={values.email}
            onChange={setField("email")}
            onBlur={markTouched("email")}
            placeholder="you@example.com"
            className={inputClass(touched.email && errors.email)}
          />
        </Field>

        <Field
          label="New password"
          error={errors.password}
          touched={touched.password}
        >
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={values.password}
              onChange={setField("password")}
              onBlur={markTouched("password")}
              placeholder="Leave blank to keep current"
              className={inputClass(touched.password && errors.password) + " pr-9"}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </Field>

        <Field
          label="Confirm password"
          error={errors.confirmPassword}
          touched={touched.confirmPassword}
        >
          <input
            type={showPassword ? "text" : "password"}
            value={values.confirmPassword}
            onChange={setField("confirmPassword")}
            onBlur={markTouched("confirmPassword")}
            placeholder="Repeat new password"
            className={inputClass(
              touched.confirmPassword && errors.confirmPassword
            )}
          />
        </Field>

        <Field label="Notification frequency">
          <div className="grid grid-cols-2 gap-2">
            {FREQUENCIES.map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => setValues((v) => ({ ...v, frequency: freq }))}
                className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
                  values.frequency === freq
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-300 text-slate-600 hover:border-slate-400"
                }`}
              >
                {freq}
              </button>
            ))}
          </div>
        </Field>

        <button
          type="submit"
          disabled={status === "saving"}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:opacity-60"
        >
          {status === "saving" && <Loader2 className="h-4 w-4 animate-spin" />}
          {status === "saved" && <Check className="h-4 w-4" />}
          {status === "saving"
            ? "Saving..."
            : status === "saved"
            ? "Saved"
            : "Save changes"}
        </button>
      </form>
    </div>
  );
}
