// +91 93726 54062 (country code, digits only)
const WHATSAPP_NUMBER = "919372654062";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CoolWell on WhatsApp"
      className="glass fixed right-px bottom-[calc(26.9vw+11px)] z-40 flex h-12 w-12 items-center justify-center rounded-full shadow-[inset_1.3px_0_0.6px_-0.6px_rgb(255_255_255/0.85),inset_-1.7px_0_2px_-0.7px_rgb(255_255_255/0.65),inset_0_-0.9px_1.1px_-0.7px_rgb(255_255_255/0.2),3px_-3px_11.4px_rgb(0_0_0/0.25)]! transition-transform hover:scale-105 active:scale-95 sm:right-6 sm:bottom-8 sm:h-14 sm:w-14"
    >
      <WhatsAppLogo className="h-[25px] w-[25px] sm:h-[29px] sm:w-[29px]" />
    </a>
  );
}

function WhatsAppLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <defs>
        <linearGradient
          id="wa-green"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="2"
          x2="0"
          y2="21.2"
        >
          <stop offset="0" stopColor="#4FCB5A" />
          <stop offset="1" stopColor="#0F8A38" />
        </linearGradient>
      </defs>
      {/* white outer bubble with tail at bottom-left */}
      <circle cx="12.4" cy="11.6" r="11.2" fill="#fff" />
      <path d="M3.4 16.2 1 23.2l7.4-2.3z" fill="#fff" />
      {/* green inner bubble */}
      <circle cx="12.4" cy="11.6" r="9.6" fill="url(#wa-green)" />
      <path d="M4.9 16.6 3.4 21l4.6-1.4z" fill="url(#wa-green)" />
      {/* phone handset */}
      <path
        fill="#fff"
        transform="translate(1.8 1) scale(0.9)"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
      />
    </svg>
  );
}
