type JarakiIconProps = {
  className?: string;
};

export function JarakiIcon({ className = "h-12 w-12" }: JarakiIconProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      className={className}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="jBlue" x1="58" x2="198" y1="218" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#061A33" />
          <stop offset="0.55" stopColor="#0B3478" />
          <stop offset="1" stopColor="#1267FF" />
        </linearGradient>
        <linearGradient id="leafBlue" x1="139" x2="216" y1="71" y2="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0B45BD" />
          <stop offset="1" stopColor="#1687FF" />
        </linearGradient>
      </defs>

      <path
        d="M62 197C34 167 31 120 54 84C76 50 116 31 156 38"
        stroke="url(#jBlue)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M204 73C226 105 226 151 199 184"
        stroke="url(#jBlue)"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <path
        d="M148 58C159 58 168 67 168 78V160C168 195 140 223 105 223H97C70 223 48 201 48 174C48 147 70 125 97 125H113V153H97C88 153 80 162 80 174C80 187 88 195 97 195H105C124 195 139 179 139 160V78C139 67 137 58 148 58Z"
        fill="url(#jBlue)"
      />

      <path
        d="M155 61C160 33 183 18 212 15C211 43 194 64 166 71C161 72 157 68 155 61Z"
        fill="url(#leafBlue)"
      />
      <path
        d="M158 77C168 61 187 53 207 56C201 75 185 87 164 89C159 89 156 81 158 77Z"
        fill="#38A3FF"
      />
      <path
        d="M156 73C173 66 190 53 206 30"
        stroke="white"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <rect x="38" y="146" width="10" height="10" rx="1.5" fill="#061A33" />
      <rect x="25" y="162" width="8" height="8" rx="1.5" fill="#0B3478" />
      <rect x="52" y="164" width="12" height="12" rx="1.5" fill="#061A33" />
      <rect x="40" y="185" width="8" height="8" rx="1.5" fill="#1267FF" />
      <rect x="69" y="135" width="8" height="8" rx="1.5" fill="#1267FF" />
    </svg>
  );
}
