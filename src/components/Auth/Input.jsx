// Input.jsx
export default function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = true,
}) {
  return (
    <div className="relative mb-3">
      <label
        htmlFor={name}
        className="block mb-1 text-sm font-semibold text-slate-700"
      >
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-colors"
      />
    </div>
  );
}
