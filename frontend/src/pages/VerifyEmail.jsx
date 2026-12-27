import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { api } from "../api/client";

const VerifyEmail = () => {
  const { verificationToken } = useParams();
  const [status, setStatus] = useState("loading"); 
  const navigate = useNavigate();

  useEffect(() => {
    const triggerVerification = async () => {
      try {
        await api.get(`/auth/verify-email/${verificationToken}`);
        setStatus("success");
      } catch (err) {
        setStatus("error");
      }
    };
    triggerVerification();
  }, [verificationToken]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full text-center bg-card p-8 rounded-xl shadow-lg border border-border">
        {status === "loading" && (
          <div className="animate-pulse text-foreground">Verifying your email...</div>
        )}

        {status === "success" && (
          <>
            <div className="text-green-500 dark:text-green-400 text-5xl mb-4">✅</div>
            <h2 className="text-2xl font-bold mb-2 text-foreground">Email Verified!</h2>
            <p className="text-muted-foreground mb-6">Your account is now active. You can now login.</p>
            <Link to="/login" className="bg-amber-600 text-white dark:bg-amber-400 dark:text-slate-900 px-6 py-2 rounded-lg">
              Go to Login
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <div className="text-red-500 dark:text-red-400 text-5xl mb-4">X</div>
            <h2 className="text-2xl font-bold mb-2 text-foreground">Verification Failed</h2>
            <p className="text-muted-foreground mb-6">The link is invalid or has expired.</p>
            <Link to="/resend-verification" className="text-amber-600 dark:text-amber-400 font-medium">
              Resend verification link?
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
