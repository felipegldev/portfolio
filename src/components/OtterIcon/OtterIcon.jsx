

export default function OtterIcon(props) {
  return (
    <svg
      xmlns="http://w3.org"
      viewBox="0 0 400 400"
      width="100"
      height="100"
      {...props}
    >
      {/* Cola */}
      <path
        d="M115,310 C60,310 45,250 65,235 C80,225 88,265 122,275 Z"
        className="otter-fur-main otter-outline"
      />

      {/* Orejas */}
      <circle cx="122" cy="92" r="18" className="otter-fur-main otter-outline" />
      <circle cx="122" cy="92" r="8" className="otter-fur-dark" />
      <circle cx="268" cy="92" r="18" className="otter-fur-main otter-outline" />
      <circle cx="268" cy="92" r="8" className="otter-fur-dark" />

      {/* Cuerpo */}
      <path
        d="M135,165 C115,210 100,290 125,335 C150,365 250,365 275,335 C300,290 275,210 255,165 Z"
        className="otter-fur-main otter-outline"
      />

      {/* Panza clara */}
      <path
        d="M155,170 C145,220 140,295 160,335 C180,350 220,350 240,335 C255,295 250,220 238,170 Z"
        className="otter-fur-light"
      />

      {/* Cabeza */}
      <path
        d="M115,120 C115,75 150,55 190,52 L185,42 L205,48 L215,40 L215,52 C255,56 278,80 278,120 C278,158 245,178 195,178 C145,178 115,158 115,120 Z"
        className="otter-fur-main otter-outline"
      />

      {/* Mejillas y hocico claro */}
      <path
        d="M120,132 C120,115 150,112 175,118 C185,105 205,105 215,118 C240,112 272,115 272,132 C272,162 238,178 195,178 C152,178 120,162 120,132 Z"
        className="otter-fur-light"
      />
      <path
        d="M117,130 C122,162 152,178 195,178 C238,178 270,162 275,130"
        fill="none"
        className="otter-outline"
      />

      {/* Cejas y Ojos */}
      <path d="M148,84 Q156,80 163,84" fill="none" stroke="#0C2340" strokeWidth="4" strokeLinecap="round" />
      <path d="M227,84 Q234,80 242,84" fill="none" stroke="#0C2340" strokeWidth="4" strokeLinecap="round" />

      <ellipse cx="158" cy="105" rx="9" ry="11" fill="#0C2340" />
      <circle cx="155" cy="101" r="3" fill="#FFFFFF" />

      <ellipse cx="234" cy="105" rx="9" ry="11" fill="#0C2340" />
      <circle cx="231" cy="101" r="3" fill="#FFFFFF" />

      {/* Nariz y Boca */}
      <ellipse cx="196" cy="118" rx="16" ry="10" fill="#0C2340" />
      <ellipse cx="192" cy="115" rx="5" ry="2" fill="#4B749F" />
      <path
        d="M196,128 L196,138 M172,135 Q184,148 196,138 Q208,148 220,135"
        fill="none"
        stroke="#0C2340"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Bigotes */}
      <g stroke="#0C2340" strokeWidth="3.5" strokeLinecap="round">
        <line x1="152" y1="125" x2="105" y2="128" />
        <line x1="154" y1="133" x2="108" y2="146" />
        <line x1="158" y1="141" x2="120" y2="162" />

        <line x1="240" y1="125" x2="287" y2="128" />
        <line x1="238" y1="133" x2="284" y2="146" />
        <line x1="234" y1="141" x2="272" y2="162" />
      </g>

      {/* Laptop */}
      <path d="M155,245 L205,245 L195,280 L165,280 Z" className="otter-laptop-light otter-outline" />
      <path
        d="M202,192 L322,185 C330,185 334,191 332,199 L312,265 C310,272 304,275 296,276 L192,282 C185,282 182,277 184,270 L196,200 C197,195 199,192 202,192 Z"
        className="otter-laptop-body otter-outline"
      />
      <path d="M204,197 L322,190" stroke="#5383B8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="262" cy="233" r="10" className="otter-laptop-light" />

      {/* Brazos */}
      <path
        d="M132,195 C115,230 120,265 155,275 C170,278 178,265 172,253 C165,242 150,240 148,225"
        className="otter-fur-dark otter-outline"
      />
      <path
        d="M308,242 C325,240 332,255 325,268 C318,280 300,278 296,268"
        className="otter-fur-dark otter-outline"
      />

      {/* Patas traseras */}
      <g transform="translate(158, 325) rotate(-18)">
        <ellipse cx="0" cy="0" rx="26" ry="36" className="otter-fur-dark otter-outline" />
        <ellipse cx="0" cy="8" rx="14" ry="18" fill="#523624" />
        <circle cx="-11" cy="-16" r="4" fill="#523624" />
        <circle cx="-3" cy="-20" r="4" fill="#523624" />
        <circle cx="5" cy="-20" r="4" fill="#523624" />
        <circle cx="12" cy="-15" r="4" fill="#523624" />
      </g>

      <g transform="translate(268, 325) rotate(22)">
        <ellipse cx="0" cy="0" rx="26" ry="36" className="otter-fur-dark otter-outline" />
        <ellipse cx="0" cy="8" rx="14" ry="18" fill="#523624" />
        <circle cx="-12" cy="-15" r="4" fill="#523624" />
        <circle cx="-5" cy="-20" r="4" fill="#523624" />
        <circle cx="3" cy="-20" r="4" fill="#523624" />
        <circle cx="11" cy="-16" r="4" fill="#523624" />
      </g>
    </svg>
  );
}
