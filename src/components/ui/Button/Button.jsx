import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../../utils/cn";

const buttonVariants = {
  default: "bg-primary text-white hover:bg-primary/90",
  outline: "bg-white border border-primary text-blue-500 hover:bg-primary hover:text-white",
  ghost: "bg-transparent hover:bg-gray-100 text-gray-900",
};

const buttonSizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

const Button = React.forwardRef(
  (
    {
      className,
      variant = "default",
      size = "md",
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center gap-2.5 rounded-[10px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20",
          buttonVariants[variant] || buttonVariants.default,
          buttonSizes[size] || buttonSizes.md,
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export default Button;
