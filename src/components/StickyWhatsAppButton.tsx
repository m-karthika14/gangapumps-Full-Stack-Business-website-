import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS } from '../data/business';

const StickyWhatsAppButton = () => {
  const prefilledMessage = encodeURIComponent(
    'Hi Ganga Pumps, I need help with a pump.\nName: \nArea: \nRequirement: '
  );

  return (
    <a
      href={`https://wa.me/${BUSINESS.whatsapp}?text=${prefilledMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 bg-[#25D366] hover:bg-[#1DA851] text-white p-3 sm:p-4 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
      aria-label="Chat with Ganga Pumps on WhatsApp"
    >
      <FaWhatsapp size={24} aria-hidden="true" />
    </a>
  );
};

export default StickyWhatsAppButton;
