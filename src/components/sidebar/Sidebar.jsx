import {
  X,
} from "lucide-react";
import { useState } from "react";
import SidebarItem from "./SidebarItem";
import { cn } from "../../utils/cn";
import { Link } from "react-router-dom";
import Logo from "../../assets/images/logo/sidebar-logo.svg";
import { mainMenu, preferences } from "../../utils/Data";
import SVGIcons from "../../utils/SVGIcons";
import FaviconImage from "../../assets/images/icons/favicon.svg";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/Tooltip/Tooltip";
import useTheme from "../../hooks/useTheme";


const Sidebar = ({ onClose, collapsed, onToggle }) => {
  const { theme, toggleTheme } = useTheme();
  const [isLogoutActive, setIsLogoutActive] = useState(false);
  const isDark = theme === "dark";

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex h-full flex-col bg-white ">
        {/* Logo */}
        <div className="relative flex items-center justify-between px-4 pt-5 lg:pt-[30px]">
          <div div className={cn("flex items-center gap-1", collapsed && "justify-center w-full")
          }>
            <Link to="/">
              {collapsed ? (
                <img src={FaviconImage} alt="favicon" />
              ) : (
                <img src={Logo} alt="logo" />
              )}
            </Link>
          </div >
          {/* Collapse toggle (desktop screen only) */}
          <button
            type="button"
            onClick={onToggle}
            className="absolute -right-3.5 top-1/2 -translate-y-1/2  size-[25px] items-center justify-center rounded-md border border-gray-200 bg-white p-1.5 drop-shadow-[0_4px_4px_rgba(64,161,152,0.25)] transition-transform duration-300  hidden xl:flex"
          >
            <SVGIcons.ArrowLeft className={cn("size-3 text-gray-900 transition-transform duration-300 ", collapsed && "rotate-180")} />
          </button >
          {/* Close button (mobile screen only) */}
          <button
            onClick={onClose}
            className="rounded-md p-1 hover:bg-gray-100  xl:hidden"
          >
            <X className="size-5 text-gray-900 " />
          </button >
        </div>

        {/* Main Menu */}
        <div className="px-4 space-y-10 lg:space-y-14 flex-1 mt-[30px] overflow-y-auto overflow-x-visible" >
          <div>
            {!collapsed && (
              <p className="px-3 md:px-4 mb-2 md:mb-2.5 text-xs md:text-sm font-medium text-secondary tracking-wider">
                Main Menu
              </p>
            )}
            <nav className="space-y-1">
              {mainMenu.map((item) => (
                <SidebarItem key={item.to} {...item} onClick={onClose} collapsed={collapsed} />
              ))}
            </nav>
          </div>


          {/* Preferences */}
          <div>
            {!collapsed && (
              <p className="px-3 md:px-4 mb-2 md:mb-2.5 text-xs md:text-sm font-medium text-secondary tracking-wider">
                Preferences
              </p>
            )}
            <nav className="space-y-1">
              {preferences.map((item) => (
                <SidebarItem key={item.to} {...item} onClick={onClose} collapsed={collapsed} />
              ))}
            </nav>

            {/* Dark Mode Toggle */}
            <div className={cn("p-2.5 lg:p-3.5 mt-1 flex items-center", collapsed ? "justify-center" : "gap-3")}>
              {!collapsed && (
                <>
                  <SVGIcons.DarkMode className="size-5 text-gray-900  lg:size-[22px]" />
                  <span className="text-sm md:text-md font-medium text-gray-900  lg:text-lg">
                    Dark Mode
                  </span>
                </>
              )}
              {collapsed ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className={cn(
                        "relative flex h-7 md:h-[34px] shrink-0 items-center rounded-full bg-gray-300 px-[2px] transition-colors",
                        "w-7 md:w-[34px]"
                      )}
                    >
                      <span className="flex items-center justify-center w-full">
                        {isDark ? (
                          <SVGIcons.Moon className="size-[18px] text-blue-500" />
                        ) : (
                          <SVGIcons.Sun className="size-[18px] text-primary" />
                        )}
                      </span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="right"
                    align="center"
                    sideOffset={12}
                    className="px-3 py-1.5 text-sm font-medium"
                  >
                    {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  </TooltipContent>
                </Tooltip>
              ) : (
                <button
                  type="button"
                  onClick={toggleTheme}
                  className={cn(
                    "relative flex h-7 md:h-[34px] shrink-0 items-center rounded-full bg-gray-300 px-[2px] transition-colors",
                    "ml-auto w-16 md:w-[68px]"
                  )}
                >
                  <>
                    {/* Sun icon (left side) */}
                    <span className="absolute left-1.5 md:left-2 top-1/2 -translate-y-1/2 z-30 pointer-events-none">
                      <SVGIcons.Sun className={cn("size-[18px] transition-colors", !isDark ? "text-white" : "text-secondary")} />
                    </span>
                    {/* Moon icon (right side) */}
                    <span className="absolute right-[5px] md:right-2 top-1/2 -translate-y-1/2 z-30 pointer-events-none">
                      <SVGIcons.Moon className={cn("size-[18px] transition-colors", isDark ? "text-white" : "text-blue-500")} />
                    </span>
                    {/* Sliding knob */}
                    <span
                      className={cn(
                        "w-7 md:w-[30px] h-7 md:h-[30px] rounded-full bg-primary shadow-md transition-transform duration-300 ease-in-out z-20",
                        isDark ? "translate-x-[34px]" : "translate-x-0"
                      )}
                    />
                  </>
                </button>
              )}
            </div>
          </div>
        </div >

        {/* Logout */}
        <div className="mt-1 px-4 py-4 ">
          {collapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg p-2.5 font-medium transition-colors lg:p-3.5",
                    collapsed && "justify-center",
                    isLogoutActive
                      ? "bg-red-500 text-white"
                      : "text-gray-900 hover:bg-gray-100 "
                  )}
                  onClick={() => setIsLogoutActive(!isLogoutActive)}
                >
                  <SVGIcons.Logout
                    className={cn(
                      "size-5 shrink-0 lg:size-[22px]",
                      isLogoutActive ? "text-white" : "text-gray-900"
                    )}
                  />
                  {!collapsed && (
                    <span
                      className={cn(
                        "text-sm md:text-md font-medium lg:text-lg",
                        isLogoutActive
                          ? "font-semibold text-white"
                          : "text-gray-900 "
                      )}
                    >
                      Log Out
                    </span>
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                align="center"
                sideOffset={12}
                className="px-3 py-1.5 text-sm font-medium"
              >
                Log Out
              </TooltipContent>
            </Tooltip>
          ) : (
            <button
              className={cn(
                "flex w-full items-center gap-3 rounded-lg p-2.5 font-medium transition-colors lg:p-3.5",
                collapsed && "justify-center",
                isLogoutActive
                  ? "bg-red-500 text-white"
                  : "text-gray-900 hover:bg-gray-100 "
              )}
              onClick={() => setIsLogoutActive(!isLogoutActive)}
            >
              <SVGIcons.Logout
                className={cn(
                  "size-5 shrink-0 lg:size-[22px]",
                  isLogoutActive ? "text-white" : "text-gray-900"
                )}
              />
              {!collapsed && (
                <span
                  className={cn(
                    "text-sm md:text-md font-medium lg:text-lg",
                    isLogoutActive
                      ? "font-semibold text-white"
                      : "text-gray-900 "
                  )}
                >
                  Log Out
                </span>
              )}
            </button>
          )}
        </div>

      </div >
    </TooltipProvider>
  );
};

export default Sidebar;
