const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/1234567890"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition-transform duration-300 hover:scale-105"
      aria-label="Chat on WhatsApp"
    >
      <span className="text-2xl">💬</span>
    </a>
  );
};

export default FloatingWhatsApp;
