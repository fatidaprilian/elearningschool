import { useEffect, useState } from "react";
import { useAppStore } from "../hooks/useAppStore";
import { CheckCircle, AlertCircle, X } from "lucide-react";

const Toast = () => {
  const { toast, clearToast } = useAppStore();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (toast) {
      setVisible(true);
      setExiting(false);
      const timer = setTimeout(() => {
        setExiting(true);
        setTimeout(() => {
          setVisible(false);
          clearToast();
        }, 300);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, clearToast]);

  if (!visible || !toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: "var(--space-sm)",
        padding: "14px 20px",
        backgroundColor: isSuccess ? "#065f46" : "#7f1d1d",
        color: "#ffffff",
        borderRadius: "var(--radius-md)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        border: `1px solid ${isSuccess ? "#10b981" : "#ef4444"}`,
        fontSize: "15px",
        fontWeight: 500,
        transform: exiting ? "translateY(20px)" : "translateY(0)",
        opacity: exiting ? 0 : 1,
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        animation: "toast-slide-in 0.3s ease-out",
        maxWidth: "400px",
      }}
    >
      {isSuccess ? (
        <CheckCircle size={20} style={{ flexShrink: 0 }} />
      ) : (
        <AlertCircle size={20} style={{ flexShrink: 0 }} />
      )}
      <span>{toast.message}</span>
      <button
        onClick={() => {
          setExiting(true);
          setTimeout(() => {
            setVisible(false);
            clearToast();
          }, 300);
        }}
        style={{
          background: "none",
          border: "none",
          color: "#ffffff",
          cursor: "pointer",
          padding: "2px",
          marginLeft: "8px",
          opacity: 0.7,
          flexShrink: 0,
        }}
      >
        <X size={16} />
      </button>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes toast-slide-in {
          from {
            transform: translateY(40px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}} />
    </div>
  );
};

export default Toast;
