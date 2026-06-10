import React from "react";
import "../Modal/modal.css";

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
      <div className="modal-overlay" onClick={onClose} />
    </>
  );
};

export default Modal;
