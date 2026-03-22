import { GoogleLogin } from "@react-oauth/google";
import { loginWithGoogle } from "../../api/loginWithGoogle";
import { Github } from "lucide-react";
import PropTypes from "prop-types";

export const SocialLogin = ({ setServerError }) => {
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const handleLogin = () => {
    console.log("hey you click")
    window.location.href = `${BASE_URL}/auth/github`;
  };

  return (
    <div className="mt-6 space-y-3">
      <div className="flex justify-center">
        <GoogleLogin
          onSuccess={async (credentialResponse) => {
            const data = await loginWithGoogle(credentialResponse.credential);
            if (data.error) {
              setServerError(data.error);
              return;
            }
            window.location.href = "/";
          }}
          width={360}
          theme="outline"
          text="continue_with"
          onError={() => {
            setServerError("Google login failed");
          }}
          useOneTap
        />
      </div>

      <button
        type="button"
        onClick={handleLogin}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700"
      >
        <Github className="w-5 h-5" />
        Continue with GitHub
      </button>
    </div>
  );
};

// props types
SocialLogin.PropTypes = {
  setServerError: PropTypes.string.isRequired,
};
