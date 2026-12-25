import type { ReactNode } from "react";
import type { ChapterArt } from "@/data/anniversary";
import styles from "./PhotoArt.module.css";

function DawnArt() {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dawn-sky" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#05271f" />
          <stop offset="0.34" stopColor="#0c4537" />
          <stop offset="0.62" stopColor="#8f6638" />
          <stop offset="0.86" stopColor="#e6b872" />
          <stop offset="1" stopColor="#f8e1b4" />
        </linearGradient>
        <radialGradient id="dawn-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff8e7" />
          <stop offset="0.45" stopColor="#ffe3ab" />
          <stop offset="0.8" stopColor="#f0b765" stopOpacity="0.75" />
          <stop offset="1" stopColor="#e3a14e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dawn-hill-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d4c3c" />
          <stop offset="1" stopColor="#031a14" />
        </linearGradient>
        <linearGradient id="dawn-hill-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#072f25" />
          <stop offset="1" stopColor="#02120e" />
        </linearGradient>
        <linearGradient id="dawn-mist" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f7dfb1" stopOpacity="0" />
          <stop offset="0.5" stopColor="#f7dfb1" stopOpacity="0.5" />
          <stop offset="1" stopColor="#f7dfb1" stopOpacity="0" />
        </linearGradient>
        <filter id="dawn-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="dawn-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#dawn-sky)" />

      <g opacity="0.7" fill="#fbe8c2">
        <circle cx="58" cy="74" r="1.2" />
        <circle cx="112" cy="42" r="0.9" />
        <circle cx="318" cy="64" r="1.1" />
        <circle cx="352" cy="118" r="0.8" />
        <circle cx="232" cy="54" r="0.7" />
        <circle cx="164" cy="108" r="0.8" />
      </g>

      <circle cx="274" cy="192" r="148" fill="url(#dawn-sun)" opacity="0.48" filter="url(#dawn-soft)" />
      <circle cx="274" cy="192" r="74" fill="url(#dawn-sun)" filter="url(#dawn-glow)" />
      <circle cx="274" cy="192" r="51" fill="#ffe9bf" opacity="0.92" />

      <g fill="none" stroke="#f8e2b8">
        <ellipse cx="274" cy="192" rx="104" ry="104" strokeOpacity="0.28" />
        <ellipse cx="274" cy="192" rx="136" ry="136" strokeOpacity="0.12" strokeDasharray="1 9" />
      </g>

      <g fill="none" stroke="#fff0d2" strokeWidth="1.6" strokeLinecap="round" opacity="0.8">
        <path d="M126 148c7-8 13-8 20 0" />
        <path d="M148 137c5-6 10-6 15 0" />
        <path d="M74 198c5-6 10-6 15 0" />
      </g>

      <rect x="0" y="308" width="400" height="44" fill="url(#dawn-mist)" opacity="0.55" filter="url(#dawn-soft)" />

      <path
        d="M0 372c52-45 108-58 166-41 55 16 88 46 140 32 34-10 62-31 94-43v180H0Z"
        fill="url(#dawn-hill-a)"
      />
      <path
        d="M0 378c58-44 111-56 166-40 54 16 88 45 138 31 35-10 63-30 96-42"
        fill="none"
        stroke="#f4d49b"
        strokeOpacity="0.35"
        strokeWidth="1.3"
      />
      <path
        d="M0 432c70-39 142-37 207-8 66 29 122 27 193-10v86H0Z"
        fill="url(#dawn-hill-b)"
      />
      <path
        d="M0 434c70-38 142-36 207-7 66 28 122 26 193-11"
        fill="none"
        stroke="#f0ca86"
        strokeOpacity="0.3"
        strokeWidth="1.2"
      />

      <g fill="#f5cf8d" opacity="0.55">
        <circle cx="84" cy="354" r="1.6" />
        <circle cx="104" cy="342" r="1" />
        <circle cx="312" cy="368" r="1.4" />
        <circle cx="332" cy="356" r="0.9" />
        <circle cx="252" cy="416" r="1.1" />
      </g>
    </svg>
  );
}

function AmberArt() {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="amber-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a150d" />
          <stop offset="0.34" stopColor="#7e431f" />
          <stop offset="0.66" stopColor="#d99b52" />
          <stop offset="1" stopColor="#f6dfb4" />
        </linearGradient>
        <linearGradient id="amber-arch" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#fff2d9" stopOpacity="0.78" />
          <stop offset="0.45" stopColor="#f3ce92" stopOpacity="0.42" />
          <stop offset="1" stopColor="#6b3d1d" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="amber-ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4dd" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#e7b876" stopOpacity="0.25" />
          <stop offset="1" stopColor="#fff4dd" stopOpacity="0.6" />
        </linearGradient>
        <radialGradient id="amber-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff8e8" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#ffd895" stopOpacity="0.6" />
          <stop offset="1" stopColor="#f0a954" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="amber-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#092e25" stopOpacity="0" />
          <stop offset="1" stopColor="#03140f" />
        </linearGradient>
        <filter id="amber-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="17" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#amber-bg)" />

      <circle cx="102" cy="330" r="154" fill="url(#amber-sun)" filter="url(#amber-blur)" />
      <circle cx="102" cy="330" r="89" fill="url(#amber-sun)" />

      <path
        d="M208 500V202c0-59 38-101 92-101s92 42 92 101v298Z"
        fill="url(#amber-arch)"
        stroke="#ffe9c4"
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />
      <path
        d="M226 500V204c0-49 31-84 74-84s74 35 74 84v296"
        fill="none"
        stroke="#fff1d8"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <path
        d="M196 500V196c0-66 43-112 104-112s104 46 104 112v304"
        fill="none"
        stroke="#ffe9c4"
        strokeOpacity="0.28"
        strokeWidth="1"
        strokeDasharray="2 8"
      />

      <path
        d="M-30 420c92-84 164-92 238-30 62 52 108 20 226-58"
        fill="none"
        stroke="url(#amber-ribbon)"
        strokeWidth="42"
        strokeLinecap="round"
        opacity="0.38"
        filter="url(#amber-blur)"
      />
      <path
        d="M-24 408c90-83 161-89 233-29 62 51 110 20 224-55"
        fill="none"
        stroke="url(#amber-ribbon)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M-24 434c90-83 161-89 233-29 62 51 110 20 224-55"
        fill="none"
        stroke="#ffecc9"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.35"
      />

      <path
        d="M0 448c82-27 171-21 236 10 38 18 93 13 164-7v49H0Z"
        fill="url(#amber-floor)"
      />
      <path
        d="M0 449c82-27 171-21 236 10 38 18 93 13 164-7"
        fill="none"
        stroke="#f6d199"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />

      <g fill="#fff3d9">
        <circle cx="270" cy="146" r="1.5" opacity="0.8" />
        <circle cx="308" cy="204" r="1" opacity="0.6" />
        <circle cx="238" cy="238" r="0.9" opacity="0.55" />
        <circle cx="168" cy="138" r="1.2" opacity="0.65" />
        <circle cx="92" cy="176" r="0.9" opacity="0.5" />
        <circle cx="62" cy="246" r="1.3" opacity="0.6" />
      </g>
      <g stroke="#ffecc9" strokeWidth="0.8" opacity="0.45" fill="none">
        <circle cx="300" cy="168" r="3" />
        <circle cx="182" cy="112" r="2" />
        <circle cx="140" cy="262" r="2.4" />
      </g>
    </svg>
  );
}

function TideArt() {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tide-bg" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#041d1d" />
          <stop offset="0.38" stopColor="#0a3c3b" />
          <stop offset="0.7" stopColor="#24655d" />
          <stop offset="1" stopColor="#a7b7a4" />
        </linearGradient>
        <radialGradient id="tide-moon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fbf3df" />
          <stop offset="0.62" stopColor="#f2e4c6" stopOpacity="0.92" />
          <stop offset="1" stopColor="#e8d4ae" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tide-wave-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b5a54" />
          <stop offset="1" stopColor="#072b29" />
        </linearGradient>
        <linearGradient id="tide-wave-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b3d3a" />
          <stop offset="1" stopColor="#031918" />
        </linearGradient>
        <linearGradient id="tide-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f5dfb8" stopOpacity="0" />
          <stop offset="0.45" stopColor="#f5dfb8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#f5dfb8" stopOpacity="0" />
        </linearGradient>
        <filter id="tide-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="tide-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#tide-bg)" />

      <circle cx="280" cy="134" r="112" fill="url(#tide-moon)" opacity="0.28" filter="url(#tide-blur)" />
      <circle cx="280" cy="134" r="57" fill="url(#tide-moon)" />
      <circle cx="280" cy="134" r="57" fill="none" stroke="#fff6e4" strokeOpacity="0.4" />

      <g stroke="#f3e6cd" strokeLinecap="round" opacity="0.34">
        <path d="M64 74 48 126" strokeWidth="1.1" />
        <path d="M110 54 96 102" strokeWidth="0.8" />
        <path d="M154 88 144 122" strokeWidth="0.8" />
        <path d="M342 62 326 114" strokeWidth="1" />
        <path d="M370 134 360 168" strokeWidth="0.7" />
        <path d="M28 166 18 198" strokeWidth="0.7" />
        <path d="M210 92 202 122" strokeWidth="0.7" />
      </g>

      <rect x="0" y="238" width="400" height="64" fill="#c7d3c2" opacity="0.16" filter="url(#tide-soft)" />

      <path
        d="M0 290c56-22 104-20 156 2 58 24 108 27 164 2 30-14 56-20 80-14v220H0Z"
        fill="url(#tide-wave-a)"
      />
      <path
        d="M0 290c56-22 104-20 156 2 58 24 108 27 164 2 30-14 56-20 80-14"
        fill="none"
        stroke="url(#tide-gold)"
        strokeWidth="1.8"
      />
      <path
        d="M0 324c72-20 132-8 188 14 58 22 122 18 212-12"
        fill="none"
        stroke="#e9ddc2"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />

      <ellipse cx="280" cy="326" rx="46" ry="12" fill="none" stroke="#f4e5c8" strokeOpacity="0.3" />
      <ellipse cx="280" cy="326" rx="72" ry="20" fill="none" stroke="#f4e5c8" strokeOpacity="0.16" />
      <ellipse cx="280" cy="326" rx="100" ry="28" fill="none" stroke="#f4e5c8" strokeOpacity="0.08" />

      <path
        d="M0 364c64-18 128-6 190 16 68 24 138 18 210-14v134H0Z"
        fill="url(#tide-wave-b)"
      />
      <path
        d="M0 364c64-18 128-6 190 16 68 24 138 18 210-14"
        fill="none"
        stroke="url(#tide-gold)"
        strokeWidth="1.3"
        opacity="0.65"
      />
      <path
        d="M0 408c76-12 154 2 218 18 64 16 122 14 182-4"
        fill="none"
        stroke="#dfd7c0"
        strokeOpacity="0.2"
        strokeWidth="1"
      />

      <g fill="#f5e8ce">
        <circle cx="84" cy="352" r="1.2" opacity="0.5" />
        <circle cx="160" cy="392" r="1" opacity="0.4" />
        <circle cx="322" cy="376" r="1.4" opacity="0.55" />
        <circle cx="248" cy="448" r="0.9" opacity="0.35" />
        <circle cx="62" cy="452" r="1" opacity="0.4" />
      </g>
    </svg>
  );
}

function NightArt() {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="night-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#010c0a" />
          <stop offset="0.42" stopColor="#05251d" />
          <stop offset="0.76" stopColor="#0a3c2f" />
          <stop offset="1" stopColor="#03130f" />
        </linearGradient>
        <radialGradient id="night-horizon" cx="0.52" cy="0.36" r="0.55">
          <stop offset="0" stopColor="#f6d79f" stopOpacity="0.72" />
          <stop offset="0.35" stopColor="#c9924b" stopOpacity="0.32" />
          <stop offset="1" stopColor="#0a3c2f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="night-path" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#d9a85f" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#f8e1b5" />
          <stop offset="1" stopColor="#fff4dd" />
        </linearGradient>
        <linearGradient id="night-hill-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a3b2e" />
          <stop offset="1" stopColor="#02120e" />
        </linearGradient>
        <linearGradient id="night-hill-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06271f" />
          <stop offset="1" stopColor="#010b09" />
        </linearGradient>
        <filter id="night-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id="night-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#night-bg)" />
      <rect width="400" height="500" fill="url(#night-horizon)" />

      <g fill="#f9e9c9">
        <circle cx="42" cy="56" r="1.2" opacity="0.8" />
        <circle cx="92" cy="32" r="0.8" opacity="0.55" />
        <circle cx="148" cy="72" r="1" opacity="0.7" />
        <circle cx="206" cy="34" r="0.8" opacity="0.5" />
        <circle cx="262" cy="64" r="1.1" opacity="0.75" />
        <circle cx="320" cy="38" r="0.9" opacity="0.55" />
        <circle cx="362" cy="92" r="1.3" opacity="0.75" />
        <circle cx="346" cy="156" r="0.8" opacity="0.5" />
        <circle cx="76" cy="122" r="0.8" opacity="0.5" />
        <circle cx="122" cy="162" r="0.7" opacity="0.4" />
        <circle cx="32" cy="188" r="1" opacity="0.5" />
        <circle cx="224" cy="112" r="0.7" opacity="0.5" />
        <circle cx="30" cy="282" r="0.8" opacity="0.4" />
        <circle cx="368" cy="234" r="0.9" opacity="0.4" />
      </g>

      <g transform="translate(292 112)" fill="none" stroke="#f3d9aa" strokeWidth="0.9" strokeLinecap="round">
        <path
          d="M0 10c-7-10-22-8-22 6 0 12 13 21 22 30 9-9 22-18 22-30 0-14-15-16-22-6Z"
          strokeOpacity="0.6"
        />
        <circle cx="-22" cy="-8" r="1.6" fill="#f7dfb5" stroke="none" />
        <circle cx="0" cy="10" r="1.3" fill="#f7dfb5" stroke="none" />
        <circle cx="22" cy="-8" r="1.6" fill="#f7dfb5" stroke="none" />
        <path d="M-26-14-22-8-13-11" strokeOpacity="0.3" />
        <path d="M13-11 22-8 26-14" strokeOpacity="0.3" />
      </g>

      <circle cx="210" cy="178" r="76" fill="#f6d69d" opacity="0.28" filter="url(#night-glow)" />
      <path
        d="M210 230V164c0-13 9-23 21-23s21 10 21 23v66Z"
        fill="#ffe9bd"
        opacity="0.82"
        filter="url(#night-soft)"
      />
      <path
        d="M210 230V164c0-13 9-23 21-23s21 10 21 23v66"
        fill="none"
        stroke="#fff3d8"
        strokeWidth="1.3"
      />
      <path d="M231 196v34" stroke="#b67f3d" strokeWidth="1" opacity="0.55" />

      <path
        d="M0 276c56-26 111-32 162-14 50 18 90 26 132 10 33-12 68-14 106 2v226H0Z"
        fill="url(#night-hill-a)"
      />
      <path
        d="M0 278c56-25 111-31 162-13 50 17 90 25 132 9 33-11 68-13 106 3"
        fill="none"
        stroke="#edc98a"
        strokeOpacity="0.25"
        strokeWidth="1.1"
      />

      <path
        d="M0 352c66-24 138-18 200 8 60 26 126 22 200-8v148H0Z"
        fill="url(#night-hill-b)"
      />
      <path
        d="M0 352c66-24 138-18 200 8 60 26 126 22 200-8"
        fill="none"
        stroke="#edc98a"
        strokeOpacity="0.2"
        strokeWidth="1"
      />

      <path
        d="M164 500c20-70 72-96 82-132 10-37-35-52-24-82 10-27 40-35 20-56"
        fill="none"
        stroke="#e8b76b"
        strokeWidth="20"
        strokeLinecap="round"
        opacity="0.2"
        filter="url(#night-glow)"
      />
      <path
        d="M164 500c20-70 72-96 82-132 10-37-35-52-24-82 10-27 40-35 20-56"
        fill="none"
        stroke="url(#night-path)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M174 500c22-70 76-98 86-134 9-34-36-51-25-80 10-24 37-34 19-52"
        fill="none"
        stroke="#f7e0b7"
        strokeOpacity="0.25"
        strokeWidth="0.9"
        strokeDasharray="1 7"
      />

      <g fill="#ffe8ba">
        <circle cx="232" cy="424" r="2.2" opacity="0.8" />
        <circle cx="212" cy="454" r="1.4" opacity="0.6" />
        <circle cx="186" cy="480" r="1.2" opacity="0.5" />
        <circle cx="262" cy="378" r="1.4" opacity="0.65" />
        <circle cx="246" cy="266" r="1.2" opacity="0.7" />
      </g>
    </svg>
  );
}

function BloomArt() {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bloom-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbf0db" />
          <stop offset="0.34" stopColor="#efd5a3" />
          <stop offset="0.68" stopColor="#d2a35f" />
          <stop offset="1" stopColor="#a9773c" />
        </linearGradient>
        <radialGradient id="bloom-light" cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#fff1d5" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f6dfb5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bloom-emerald" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d4b3b" />
          <stop offset="1" stopColor="#031a14" />
        </linearGradient>
        <linearGradient id="bloom-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#083a2d" />
          <stop offset="0.5" stopColor="#15634f" />
          <stop offset="1" stopColor="#05271f" />
        </linearGradient>
        <filter id="bloom-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id="bloom-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#5c3a16" floodOpacity="0.35" />
        </filter>
      </defs>

      <rect width="400" height="500" fill="url(#bloom-bg)" />
      <rect width="400" height="500" fill="url(#bloom-light)" />

      <circle cx="200" cy="220" r="170" fill="none" stroke="#fff7e6" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="200" cy="220" r="136" fill="none" stroke="#8e6129" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="1 8" />

      <g fill="none" stroke="#0c4435" strokeLinecap="round" opacity="0.82">
        <path d="M92 408c22-56 34-102 26-154" strokeWidth="1.5" />
        <path d="M114 328c-24-6-38-22-44-44 24 4 38 18 44 44Z" fill="#0c4435" stroke="none" opacity="0.8" />
        <path d="M110 296c18-12 28-30 28-52-22 10-32 28-28 52Z" fill="#0c4435" stroke="none" opacity="0.72" />
        <path d="M104 358c-20-2-34-12-42-28 18 0 32 10 42 28Z" fill="#0c4435" stroke="none" opacity="0.65" />
        <path d="M308 408c-22-56-34-102-26-154" strokeWidth="1.5" />
        <path d="M286 328c24-6 38-22 44-44-24 4-38 18-44 44Z" fill="#0c4435" stroke="none" opacity="0.8" />
        <path d="M290 296c-18-12-28-30-28-52 22 10 32 28 28 52Z" fill="#0c4435" stroke="none" opacity="0.72" />
        <path d="M296 358c20-2 34-12 42-28-18 0-32 10-42 28Z" fill="#0c4435" stroke="none" opacity="0.65" />
      </g>

      <g filter="url(#bloom-shadow)">
        <circle cx="171" cy="238" r="66" fill="none" stroke="url(#bloom-ring)" strokeWidth="12" />
        <circle cx="171" cy="238" r="66" fill="none" stroke="#fff1d4" strokeOpacity="0.4" strokeWidth="1.2" />
        <circle cx="229" cy="238" r="66" fill="none" stroke="url(#bloom-ring)" strokeWidth="12" opacity="0.95" />
        <circle cx="229" cy="238" r="66" fill="none" stroke="#fff1d4" strokeOpacity="0.45" strokeWidth="1.2" />
      </g>

      <path
        d="M150 212c12-17 34-23 52-14"
        fill="none"
        stroke="#f5e1bb"
        strokeOpacity="0.7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M208 212c12-17 34-23 52-14"
        fill="none"
        stroke="#f5e1bb"
        strokeOpacity="0.7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <g transform="translate(200 108)" fill="#fff7e8">
        <path d="M0-16c1.7 9 4.4 11.7 13.4 13.4C4.4 4.4 1.7 7.1 0 16-1.7 7.1-4.4 4.4-13.4-2.6-4.4-4.3-1.7-7 0-16Z" />
        <path d="M32 10c.8 4.2 2 5.4 6.2 6.2-4.2.8-5.4 2-6.2 6.2-.8-4.2-2-5.4-6.2-6.2 4.2-.8 5.4-2 6.2-6.2Z" opacity="0.8" />
        <path d="M-34 16c.7 3.6 1.7 4.6 5.3 5.3-3.6.7-4.6 1.7-5.3 5.3-.7-3.6-1.7-4.6-5.3-5.3 3.6-.7 4.6-1.7 5.3-5.3Z" opacity="0.7" />
      </g>

      <path
        d="M0 410c62-38 124-44 186-18 66 28 134 22 214-22v130H0Z"
        fill="url(#bloom-emerald)"
      />
      <path
        d="M0 410c62-38 124-44 186-18 66 28 134 22 214-22"
        fill="none"
        stroke="#f6dfb7"
        strokeOpacity="0.55"
        strokeWidth="1.3"
      />
      <g fill="#f3d7a5">
        <circle cx="92" cy="440" r="1.6" opacity="0.7" />
        <circle cx="126" cy="460" r="1" opacity="0.5" />
        <circle cx="302" cy="434" r="1.6" opacity="0.7" />
        <circle cx="270" cy="466" r="1" opacity="0.5" />
        <circle cx="200" cy="452" r="1.1" opacity="0.45" />
      </g>

      <g fill="#fff8ea">
        <circle cx="58" cy="84" r="1.2" opacity="0.8" />
        <circle cx="334" cy="108" r="1.4" opacity="0.75" />
        <circle cx="304" cy="62" r="0.8" opacity="0.6" />
        <circle cx="88" cy="152" r="0.9" opacity="0.6" />
        <circle cx="346" cy="184" r="0.9" opacity="0.5" />
      </g>
    </svg>
  );
}

const ART: Record<ChapterArt, () => ReactNode> = {
  dawn: DawnArt,
  amber: AmberArt,
  tide: TideArt,
  night: NightArt,
  bloom: BloomArt,
};

export function PhotoArt({
  variant,
  className = "",
}: {
  variant: ChapterArt;
  className?: string;
}) {
  const Art = ART[variant] ?? DawnArt;
  return (
    <div
      className={`${styles.art} ${styles[variant] ?? ""}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <Art />
      <span className={styles.glass} />
      <span className={styles.grain} />
    </div>
  );
}
