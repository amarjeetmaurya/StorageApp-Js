// SwitchText.jsx
import { Link } from "react-router-dom";
import PropTypes from 'prop-types';

export default function SwitchText({ text, link, linkText }) {
  return (
    <p className="text-center text-sm text-slate-600">
      {text}{" "}
      <Link to={link} className="text-blue-600 hover:underline">
        {linkText}
      </Link>
    </p>
  );
}

SwitchText.propTypes = {
  text: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
  linkText: PropTypes.string.isRequired,
};
