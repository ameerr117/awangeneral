
import './WhatsApp.css';
import { useState } from 'react';
import { FaWhatsapp, FaTimes } from 'react-icons/fa';

const WhatsApp = () => {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = '971562700627';

  const openWhatsApp = (department) => {
    const message = encodeURIComponent(
      `Hello AWAN GENERAL CONTRACTING & ALUMINIUM WORK LLC,

I would like to contact your ${department} department.

Please provide me with more information about your services.

Thank you.`
    );

    const whatsappLink =
      `https://wa.me/${phoneNumber}?text=${message}`;

    window.open(
      whatsappLink,
      '_blank',
      'noopener,noreferrer'
    );

    setIsOpen(false);
  };

  return (
    <div className="whatsapp-wrapper">

      {/* DEPARTMENT POPUP */}
      {isOpen && (
        <div className="whatsapp-options">

          <button
            className="whatsapp-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close WhatsApp menu"
          >
            <FaTimes />
          </button>

          <h3>Welcome to AWAN!</h3>

          <p>
            How can we help you today?
          </p>

          <button
            className="whatsapp-option"
            onClick={() => openWhatsApp('General Enquiry')}
          >
            <FaWhatsapp />
            <span>General Enquiry</span>
          </button>

          <button
            className="whatsapp-option"
            onClick={() => openWhatsApp('Sales & Quotations')}
          >
            <FaWhatsapp />
            <span>Sales & Quotations</span>
          </button>

        </div>
      )}

      {/* FLOATING WHATSAPP ICON ONLY */}
      <button
        className="whatsapp-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open WhatsApp"
        title="WhatsApp"
        aria-expanded={isOpen}
      >
        {isOpen ? <FaTimes /> : <FaWhatsapp />}
      </button>

    </div>
  );
};

export default WhatsApp;
