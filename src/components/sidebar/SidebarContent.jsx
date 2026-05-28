import SidebarItem from "./SidebarItem";
import { cn } from "../../utils/cn";
import { mainMenu, preferences } from "../../utils/Data";
import SVGIcons from "../../utils/SVGIcons";

const SidebarContent = ({
  collapsed,
  onClose,
  isDark,
  setIsDark,
  isLogoutActive,
  setIsLogoutActive,
}) => {
  return (
    <>
      {/* Main Menu */}
      <div className="px-4 space-y-14 flex-1 mt-[30px] overflow-y-auto overflow-x-visible">
        <div>
          {!collapsed && (
            <p className="px-3 md:px-4 mb-2 md:mb-2.5 text-xs md:text-sm font-medium text-secondary tracking-wider">
              Main Menu
            </p>
          )}
          <nav className="space-y-1">
            {mainMenu.map((item) => (
              <SidebarItem
                key={item.to}
                {...item}
                onClick={onClose}
                collapsed={collapsed}
              />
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
              <SidebarItem
                key={item.to}
                {...item}
                onClick={onClose}
                collapsed={collapsed}
              />
            ))}
          </nav>

          {/* Dark Mode Toggle */}
          <div
            className={cn(
              "p-3.5 mt-1 flex items-center",
              collapsed ? "justify-center" : "gap-3"
            )}
          >
            {!collapsed && (
              <>
                <SVGIcons.DarkMode className="size-[22px] text-gray-900" />
                <span className="text-lg font-medium text-gray-900">
                  Dark Mode
                </span>
              </>
            )}
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              title={collapsed ? "Dark Mode" : undefined}
              className={cn(
                "relative shrink-0 h-[34px] rounded-full bg-gray-300 transition-colors flex items-center px-[2px]",
                collapsed ? "w-[34px]" : "ml-auto w-[68px]"
              )}
            >
              {collapsed ? (
                <span className="flex items-center justify-center w-full">
                  {isDark ? (
                    <SVGIcons.Moon className="w-[18px] h-[18px] text-blue-500" />
                  ) : (
                    <SVGIcons.Sun className="w-[18px] h-[18px] text-primary" />
                  )}
                </span>
              ) : (
                <>
                  <span className="absolute left-[8px] top-1/2 -translate-y-1/2 z-30 pointer-events-none">
                    <SVGIcons.Sun
                      className={cn(
                        "w-[18px] h-[18px] transition-colors",
                        !isDark ? "text-white" : "text-secondary"
                      )}
                    />
                  </span>
                  <span className="absolute right-[8px] top-1/2 -translate-y-1/2 z-30 pointer-events-none">
                    <SVGIcons.Moon
                      className={cn(
                        "w-[18px] h-[18px] transition-colors",
                        isDark ? "text-white" : "text-blue-500"
                      )}
                    />
                  </span>
                  <span
                    className={cn(
                      "w-[30px] h-[30px] rounded-full bg-primary shadow-md transition-transform duration-300 ease-in-out z-20",
                      isDark ? "translate-x-[34px]" : "translate-x-0"
                    )}
                  />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 py-4 mt-1 border-gray-100">
        <button
          type="button"
          className={cn(
            "flex items-center gap-3 p-3.5 w-full rounded-lg text-sm font-medium transition-colors",
            collapsed && "justify-center",
            isLogoutActive
              ? "bg-red-500 text-white"
              : "text-gray-900 hover:bg-gray-100"
          )}
          onClick={() => setIsLogoutActive(!isLogoutActive)}
          title={collapsed ? "Log Out" : undefined}
        >
          <SVGIcons.Logout
            className={cn(
              "size-[22px] shrink-0",
              isLogoutActive ? "text-white" : "text-gray-900"
            )}
          />
          {!collapsed && (
            <span
              className={cn(
                "text-lg font-medium",
                isLogoutActive ? "text-white font-semibold" : "text-gray-900"
              )}
            >
              Log Out
            </span>
          )}
        </button>
      </div>
    </>
  );
};

export default SidebarContent;
