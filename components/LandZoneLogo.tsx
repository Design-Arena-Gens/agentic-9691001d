type LandZoneLogoProps = {
  className?: string;
};

export function LandZoneLogo({ className }: LandZoneLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 420"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="landzone-title landzone-desc"
    >
      <title id="landzone-title">LandZone Minecraft logó</title>
      <desc id="landzone-desc">
        Modern embléma lebegő föld szigettel és LandZone monogrammal.
      </desc>
      <defs>
        <linearGradient id="lz-sky" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4fd3ff" />
          <stop offset="50%" stopColor="#4c5bff" />
          <stop offset="100%" stopColor="#3723ff" />
        </linearGradient>
        <linearGradient id="lz-sun" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff6a6" />
          <stop offset="100%" stopColor="#ffb347" />
        </linearGradient>
        <linearGradient id="lz-land" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#73ff85" />
          <stop offset="100%" stopColor="#30c44f" />
        </linearGradient>
        <linearGradient id="lz-dirt" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#52331c" />
          <stop offset="100%" stopColor="#301c10" />
        </linearGradient>
        <linearGradient id="lz-lz" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#d9e1ff" stopOpacity="0.9" />
        </linearGradient>
        <filter id="lz-shadow" x="-10%" y="-10%" width="140%" height="140%">
          <feOffset dx="0" dy="30" result="off" />
          <feGaussianBlur in="off" stdDeviation="35" result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0   0 0 0 0.15 0"
          />
        </filter>
      </defs>
      <g filter="url(#lz-shadow)">
        <path
          d="M210 40c94.97 0 172 77.03 172 172s-77.03 172-172 172S38 306.97 38 212 115.03 40 210 40Z"
          fill="url(#lz-sky)"
        />
      </g>
      <g transform="translate(0 6)">
        <circle cx="280" cy="132" r="42" fill="url(#lz-sun)" opacity="0.85" />
        <g transform="translate(80 90)">
          <path
            d="M130 0 240 40 210 160 50 160 20 40Z"
            fill="url(#lz-dirt)"
            opacity="0.9"
          />
          <path
            d="m40 32 90-32 90 32-22 70-66 18-68-18Z"
            fill="url(#lz-land)"
          />
          <path
            d="m108 74 22-8 16 14-34 10Z"
            fill="#2f7f3b"
            opacity="0.65"
          />
        </g>
      </g>
      <g transform="translate(70 120)">
        <path
          d="M48 0h74c37.555 0 62 24.445 62 62v20c0 37.555-24.445 62-62 62H92v44H48V0Zm88 84c10.598 0 18-7.402 18-18v-8c0-10.598-7.402-18-18-18H92v44h44Z"
          fill="url(#lz-lz)"
        />
        <path
          d="M210 0h136v44h-92v32h72v44h-72v24h96v44H210V0Z"
          fill="url(#lz-lz)"
        />
        <path
          d="M210 0h136v44h-92v32h72v44h-72v24h96v44H210V0Z"
          fill="#4fd3ff"
          opacity="0.18"
        />
        <path
          d="M48 0h74c37.555 0 62 24.445 62 62v20c0 37.555-24.445 62-62 62H92v44H48V0Z"
          fill="#ffffff"
          opacity="0.18"
        />
      </g>
    </svg>
  );
}
