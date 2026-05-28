import { cn } from "../../../utils/cn";

const variants = {
  success: "bg-green-300/10 text-green-300",
  warning: "bg-yellow-500/10 text-yellow-500",
  danger: "bg-red-500/10 text-red-500",
  info: "bg-sky/10 text-sky",
  default: "bg-gray-200/30 text-gray-900",
};

const Badge = ({ children, variant = "default", className }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
