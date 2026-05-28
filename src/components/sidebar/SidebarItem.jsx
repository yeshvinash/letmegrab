import { NavLink, useMatch } from "react-router-dom";
import { cn } from "../../utils/cn";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/Tooltip/Tooltip";

const SidebarItem = ({ to, icon: Icon, label, onClick, collapsed }) => {
  const isActive = Boolean(useMatch({ path: to, end: to === "/" }));

  const linkClassName = cn(
    "relative group flex items-center gap-3 rounded-[10px] p-2.5 text-sm transition-colors md:text-md lg:p-3.5 lg:text-lg",
    collapsed && "justify-center",
    isActive
      ? "bg-primary font-semibold text-white [&_svg]:text-white"
      : "font-medium text-gray-900 hover:bg-gray-100"
  );

  const navItem = (
    <NavLink
      to={to}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={linkClassName}
    >
      <Icon className="size-5 shrink-0 lg:size-[22px]" />
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );

  if (!collapsed) return navItem;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{navItem}</TooltipTrigger>
      <TooltipContent
        side="right"
        align="center"
        sideOffset={12}
        className="px-3 py-1.5 text-sm font-medium"
      >
        {label}
      </TooltipContent>
    </Tooltip>
  );
};

export default SidebarItem;
