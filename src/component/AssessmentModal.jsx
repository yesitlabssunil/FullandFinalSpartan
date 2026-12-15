import React, { useEffect } from "react";
import "./AssessmentModal.css";

const AssessmentModal = ({
  isOpen,
  onClose,
  redirectUrl = "https://lms.spartan-cs.com/",
  heading = "Dummy Heading",
  subHeading = "Thank you for providing the information.",
  paragraphs = [
    "Your cybersecurity policy request has been submitted successfully. Our team will review your details and get back to you shortly.",
    "Your cybersecurity policy request has been submitted successfully. Our team will review your details and get back to you shortly.",
    "Your cybersecurity policy request has been submitted successfully. Our team will review your details and get back to you shortly.",
    "Your cybersecurity policy request has been submitted successfully. Our team will review your details and get back to you shortly.",
    "Your cybersecurity policy request has been submitted successfully. Our team will review your details and get back to you shortly.",
    "Your cybersecurity policy request has been submitted successfully. Our team will review your details and get back to you shortly.",
  ],
}) => {
  // Close modal on Escape key press & prevent background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleContinue = () => {
    window.open(redirectUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div className="spartan-modal-overlay" onClick={onClose}>
      <div
        className="spartan-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dark Gradient Header */}
        <div className="spartan-modal-header">
          <button
            type="button"
            className="spartan-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13 1L1 13M1 1L13 13"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Red Glowing Shield Icon */}
          <div className="spartan-modal-icon-circle">
            <svg
              width="22"
              height="24"
              viewBox="0 0 24 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 1.5L2.5 5.7V12.2C2.5 18.25 6.55 23.88 12 25.2C17.45 23.88 21.5 18.25 21.5 12.2V5.7L12 1.5Z"
                stroke="white"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 13.2L10.8 15.5L15.8 10.5"
                stroke="white"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h2 className="spartan-modal-title">{heading}</h2>
          <p className="spartan-modal-subtitle">{subHeading}</p>
        </div>

        {/* Bottom White Body */}
        <div className="spartan-modal-body">
          <div className="spartan-modal-text-group">
            {paragraphs.map((text, idx) => (
              <p key={idx} className="spartan-modal-paragraph">
                {text}
              </p>
            ))}
          </div>

          <div className="spartan-modal-actions">
            <button
              type="button"
              className="spartan-modal-continue-btn"
              onClick={handleContinue}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentModal;