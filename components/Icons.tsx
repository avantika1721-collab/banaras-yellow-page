type IconProps = { name: string };

export function Icon({ name }: IconProps) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "hotels":
      return (
        <svg {...props}>
          <path d="M4 20V9.5L12 4l8 5.5V20" />
          <path d="M9 20v-6h6v6" />
        </svg>
      );
    case "food":
      return (
        <svg {...props}>
          <path d="M6 3v8a3 3 0 0 0 6 0V3" />
          <path d="M9 3v18" />
          <path d="M17 3c2 3 2 6 0 8v9" />
        </svg>
      );
    case "health":
      return (
        <svg {...props}>
          <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.6-7 10-7 10z" />
        </svg>
      );
    case "jewellery":
      return (
        <svg {...props}>
          <path d="M12 3l2.2 4.6L19 9l-3.5 3.2L16.5 18 12 15.6 7.5 18l1-5.8L5 9l4.8-1.4L12 3z" />
        </svg>
      );
    case "shopping":
      return (
        <svg {...props}>
          <path d="M6 8h12l-1 12H7L6 8z" />
          <path d="M9 8V7a3 3 0 0 1 6 0v1" />
        </svg>
      );
    case "travel":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <path d="M4 12h16M12 4c2.5 2.4 2.5 13.6 0 16M12 4c-2.5 2.4-2.5 13.6 0 16" />
        </svg>
      );
    case "education":
      return (
        <svg {...props}>
          <path d="M3 9l9-5 9 5-9 5-9-5z" />
          <path d="M7 11.5V16c2 1.5 8 1.5 10 0v-4.5" />
        </svg>
      );
    case "salon":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3" />
          <path d="M6 20c1.2-3 3.2-4.5 6-4.5S16.8 17 18 20" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="8" cy="8" r="2" />
          <circle cx="16" cy="8" r="2" />
          <circle cx="12" cy="15" r="2" />
        </svg>
      );
  }
}
