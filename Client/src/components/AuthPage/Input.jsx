import { Mail, Lock, User, Eye, EyeOff, X } from "lucide-react";
import { useState } from "react";
import PropTypes from 'prop-types';

export default function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = true,
  placeholder = "",
  error = "", // optional error message
  withIcon = true, // show icon based on type
}) {
  const [showPassword, setShowPassword] = useState(false);

  // Decide icon based on type
  const getIcon = () => {
    if (!withIcon) return null;
    switch (type) {
      case "email":
        return <Mail className="w-4 h-4 text-slate-400" />;
      case "password":
        return <Lock className="w-4 h-4 text-slate-400" />;
      case "text":
        return <User className="w-4 h-4 text-slate-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative mb-4">
      <label
        htmlFor={name}
        className="block mb-1 text-sm font-semibold text-slate-700"
      >
        {label}
      </label>

      <div className="relative flex items-center">
        {/* Left icon */}
        {getIcon() && <span className="absolute left-3">{getIcon()}</span>}

        <input
          id={name}
          type={type === "password" && showPassword ? "text" : type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className={`w-full rounded-lg border ${
            error ? "border-red-500" : "border-gray-300"
          } ${getIcon() ? "pl-10" : "pl-3"} pr-10 py-2 text-sm 
          focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 
          outline-none transition-colors`}
        />

        {/* Right side controls */}
        <div className="absolute right-3 flex items-center gap-2">
          {/* Clear button — only for non-password inputs */}
          {value && type !== "password" && (
            <button
              type="button"
              onClick={() => onChange({ target: { name, value: "" } })}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Password toggle */}
          {type === "password" && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-slate-400 hover:text-slate-600"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Error message */}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

Input.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  error: PropTypes.string,
  withIcon: PropTypes.bool,
};
