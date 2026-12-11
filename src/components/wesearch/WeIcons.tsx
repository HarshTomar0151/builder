/** Hand-drawn glyphs for the WeSearch flow (not in the Figma export). 24px grid, currentColor. */
type P = { size?: number; className?: string };
const base = (size = 16) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export const StarIcon = ({ size = 14, filled, className = "", color }: P & { filled?: boolean; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill={filled ? (color ?? "#F59E0B") : "none"} stroke={color ?? "#F59E0B"} strokeWidth={1.7} strokeLinejoin="round">
    <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 16.9 6.5 19.9l1.2-6.1L3.2 9.6l6.1-.8L12 3.2z" />
  </svg>
);
export const ChatIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v8a2.5 2.5 0 01-2.5 2.5H10l-4.2 3.6c-.6.5-1.8.2-1.8-.7V16" /></svg>
);
export const ImageIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.6" /><path d="M4 18l5-5 4 4 3-3 4 4" /></svg>
);
export const SmileIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="9" /><path d="M8.5 14.2a4.5 4.5 0 007 0M9 9.5h.01M15 9.5h.01" /></svg>
);
export const PlusIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 5v14M5 12h14" /></svg>
);
export const ClockIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const HeartFill = ({ size = 16, className, color = "#DB2777" }: P & { color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill={color}><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.8 6.4 4.8c2 0 3.6 1.1 4.6 2.6l1 1.4 1-1.4c1-1.5 2.6-2.6 4.6-2.6 3.4 0 5.5 3.5 4 6.9C19.5 16.4 12 21 12 21z" /></svg>
);
export const HeartLine = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 20.5s-7-4.3-9-8.8C1.700 8.700 3.600 5.500 6.800 5.500c1.900 0 3.300 1 4.200 2.400l1 1.300 1-1.300c.9-1.400 2.300-2.400 4.200-2.400 3.200 0 5.100 3.200 3.800 6.200-2 4.500-9 8.800-9 8.800z" /></svg>
);
export const LinkIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="6" cy="12" r="2.4" /><circle cx="18" cy="6" r="2.4" /><circle cx="18" cy="18" r="2.4" /><path d="M8.2 10.9l7.6-3.8M8.2 13.1l7.6 3.8" /></svg>
);
export const MailIcon = ({ size, className }: P) => (
  <svg {...base(size)} className={className}><path d="M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v8a2.5 2.5 0 01-2.5 2.5H10l-4.2 3.6c-.6.5-1.8.2-1.8-.7V16" /></svg>
);
export const CheckIcon = ({ size, className, strokeWidth }: P & { strokeWidth?: number }) => (
  <svg {...base(size)} strokeWidth={strokeWidth ?? 2.4} className={className}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const DoubleCheck = ({ size = 18, className }: P) => (
  <svg {...base(size)} strokeWidth={1.7} className={className}><path d="M2.5 12.5l4 4L14 8M10 15.2l1.300 1.300L20 8" /></svg>
);
export const ChevDown = ({ size, className }: P) => (<svg {...base(size)} className={className}><path d="M6 9l6 6 6-6" /></svg>);
export const ChevUp = ({ size, className }: P) => (<svg {...base(size)} className={className}><path d="M6 15l6-6 6 6" /></svg>);
export const ChevRight = ({ size, className }: P) => (<svg {...base(size)} className={className}><path d="M9 6l6 6-6 6" /></svg>);
export const ChevLeft = ({ size, className }: P) => (<svg {...base(size)} className={className}><path d="M15 6l-6 6 6 6" /></svg>);
export const CloseIcon = ({ size, className }: P) => (<svg {...base(size)} strokeWidth={2} className={className}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const EditIcon = ({ size, className }: P) => (<svg {...base(size)} className={className}><path d="M4 20h4L19 9l-4-4L4 16v4zM13.500 6.500l4 4" /></svg>);
export const UserPlus = ({ size, className }: P) => (<svg {...base(size)} className={className}><circle cx="10" cy="8" r="3.5" /><path d="M3.500 20a6.500 6.500 0 0113 0M18 8v6M15 11h6" /></svg>);
export const UploadPlus = ({ size, className }: P) => (<svg {...base(size)} strokeWidth={2} className={className}><path d="M12 5v14M5 12h14" /></svg>);
export const WaMark = ({ size = 18 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.600 15.100L2 22l5-1.300A10 10 0 1012 2zm0 18.200a8.200 8.200 0 01-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1112 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 01-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.300 3 3 0 00-.9 2.200c0 1.300.9 2.500 1 2.700.1.200 1.800 2.800 4.400 3.900 1.600.7 2.200.7 3 .6.500-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.2-1.200-.1-.1-.3-.2-.5-.3z" /></svg>
);
export const Stars = ({ value, size = 12, className = "" }: { value: number; size?: number; className?: string }) => (
  <span className={`inline-flex items-center gap-px ${className}`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <StarIcon key={i} size={size} filled={value >= i - 0.25} />
    ))}
  </span>
);
