import { forwardRef } from "react";

function FieldShell({ label, hint, error, children }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {children}
      <span className={`field__hint ${error ? "field__hint--error" : ""}`}>
        {error ?? hint ?? ""}
      </span>
    </label>
  );
}

export const Input = forwardRef(function Input(
  { label, hint, error, className = "", ...props },
  ref
) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <input
        ref={ref}
        className={`field__control ${className}`.trim()}
        {...props}
      />
    </FieldShell>
  );
});

export const Select = forwardRef(function Select(
  { label, hint, error, className = "", children, ...props },
  ref
) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <select
        ref={ref}
        className={`field__control ${className}`.trim()}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
});

export const Textarea = forwardRef(function Textarea(
  { label, hint, error, className = "", ...props },
  ref
) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <textarea
        ref={ref}
        className={`field__control field__control--textarea ${className}`.trim()}
        {...props}
      />
    </FieldShell>
  );
});