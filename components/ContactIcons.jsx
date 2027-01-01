const Drawing = ({ children, size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

/** The small drawings next to the phone number, email, office and hours. */
export const PhoneIcon = (props) => (
  <Drawing strokeLinejoin="round" {...props}>
    <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
  </Drawing>
);
export const EmailIcon = (props) => (
  <Drawing {...props}>
    <path d="M3 5h18v14H3zM3 6l9 7 9-7" />
  </Drawing>
);
export const PlaceIcon = (props) => (
  <Drawing {...props}>
    <path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" />
    <circle cx="12" cy="10" r="2.5" />
  </Drawing>
);
export const HoursIcon = (props) => (
  <Drawing {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 3" />
  </Drawing>
);
