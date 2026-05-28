import { useState, useRef, useEffect } from "react";
import { Menu, ChevronDown, MessageSquare, X } from "lucide-react";
import { Link } from "react-router-dom";
import SearchBar from "../ui/SearchBar";
import NotificationIcon from "../../assets/images/icons/notification.svg";
import SearchIcon from "../../assets/images/icons/search.svg";
import Avatar from "../ui/Avatar/Avatar";
import { notifications, profileMenu } from "../../utils/Data";
import SVGIcons from "../../utils/SVGIcons";
import AvatarImage from "../../assets/images/icons/avatar.png";
import { cn } from "../../utils/cn";
import Button from "../ui/Button";

const Header = ({ onMenuClick }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifHover, setNotifHover] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const notifVisible = notifOpen || notifHover;
  const profileRef = useRef(null);
  const notifRef = useRef(null);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);
  const notifTimeout = useRef(null);

  // handle click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifHover(false);
        setNotifOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };

    // handle escape key
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setProfileOpen(false);
        setNotifHover(false);
        setNotifOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // handle focus on search input
  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  // handle notification hover
  const handleNotifEnter = () => {
    clearTimeout(notifTimeout.current);
    setNotifHover(true);
  };

  // handle notification leave
  const handleNotifLeave = () => {
    notifTimeout.current = setTimeout(() => setNotifHover(false), 200);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-gray-100 bg-white p-3   sm:gap-3 sm:p-4 md:gap-4 lg:px-8">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="shrink-0 rounded-lg p-2 hover:bg-gray-100  xl:hidden"
        >
          <Menu className="size-5 text-gray-900 " />
        </button>

        <SearchBar className="hidden w-[300px] lg:block xl:w-[400px]" />

        {!searchOpen && (
          <button
            type="button"
            aria-label="Open search"
            onClick={() => setSearchOpen(true)}
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gray-200 p-2.5 hover:bg-gray-100  lg:hidden lg:size-11"
          >
            <img src={SearchIcon} alt="" className="size-4 lg:size-6" />
          </button>
        )}
      </div>

      {searchOpen && (
        <div
          ref={searchRef}
          className={cn(
            "absolute inset-y-0 z-40 flex items-center bg-white px-2  lg:hidden",
            "left-12 right-[5.5rem] sm:right-28 md:right-32"
          )}
        >
          <SearchBar ref={searchInputRef} className="w-[200px] md:w-64" />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="ml-2 shrink-0 rounded-lg p-2 hover:bg-gray-100 "
          >
            <X className="size-5 text-gray-900 " />
          </button>
        </div>
      )}

      <div className="relative z-50 flex shrink-0 items-center gap-4 md:gap-8">
        {/* Notification */}
        <div
          ref={notifRef}
          className="relative"
          onMouseEnter={handleNotifEnter}
          onMouseLeave={handleNotifLeave}
        >
          <Button
            variant="ghost"
            size="sm"
            aria-expanded={notifVisible}
            aria-haspopup="true"
            onClick={() => setNotifOpen((open) => !open)}
            className="relative flex size-9 items-center justify-center rounded-full border border-gray-200 p-1  sm:p-2.5 lg:size-11"
          >
            <img
              src={NotificationIcon}
              alt="Notification"
              className="size-5 lg:size-6"
            />
            {unreadCount > 0 && (
              <span className="absolute right-[-2px] top-1 size-2 rounded-full border-2 border-white bg-red-500 sm:right-[-3px] sm:top-1.5 sm:size-[11px]" />
            )}
          </Button>

          {notifVisible && (
            <div
              className={cn(
                "absolute right-0 top-full z-50 mt-1.5 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-lg border border-gray-100 bg-white shadow-lg  sm:mt-2 sm:rounded-xl",
                "w-[min(100vw-1.5rem,280px)] sm:w-[min(100vw-2rem,320px)] md:w-[340px]"
              )}
            >
              <div className="flex items-center justify-between border-b border-gray-100 px-3 py-2  sm:px-4 sm:py-3">
                <h4 className="text-xs font-semibold text-blue-500  sm:text-sm">
                  Notifications
                </h4>
                {unreadCount > 0 && (
                  <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary sm:px-2 sm:text-xs">
                    {unreadCount} new
                  </span>
                )}
              </div>
              <div className="max-h-[220px] overflow-y-auto sm:max-h-[280px]">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="flex cursor-pointer items-start gap-2 px-3 py-2 transition-colors hover:bg-gray-100  sm:gap-3 sm:px-4 sm:py-3"
                  >
                    <div className="mt-0.5 shrink-0">
                      <MessageSquare className="size-4 text-primary sm:size-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <p className="truncate text-xs font-semibold text-blue-500  sm:text-sm">
                          {n.title}
                        </p>
                        {n.unread && (
                          <span className="size-1.5 shrink-0 rounded-full bg-primary sm:size-2" />
                        )}
                      </div>
                      <p className="truncate text-[10px] text-secondary sm:text-xs">
                        {n.desc}
                      </p>
                      <p className="mt-0.5 text-[10px] text-secondary sm:text-[11px]">
                        {n.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/inbox"
                onClick={() => setNotifOpen(false)}
                className="block border-t border-gray-100 py-2 text-center text-xs font-medium text-primary transition-colors hover:bg-gray-100   sm:py-3 sm:text-sm"
              >
                View All Notifications
              </Link>
            </div>
          )}
        </div>

        {/* Profile */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            aria-expanded={profileOpen}
            aria-haspopup="true"
            className="flex cursor-pointer items-center gap-2 sm:gap-3"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <Avatar src={AvatarImage} alt="John Comors" size="md" className="size-9 lg:size-11" />
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-blue-500  md:text-sm">
                John Comors
              </p>
            </div>
            <ChevronDown
              className={cn(
                "hidden size-3.5 text-secondary transition-transform duration-200 sm:block sm:size-4",
                profileOpen && "rotate-180"
              )}
            />
          </button>

          {profileOpen && (
            <div
              className={cn(
                "absolute right-0 top-full z-50 mt-1.5 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-lg border border-gray-100 bg-white shadow-lg   sm:mt-2 sm:rounded-xl",
                "w-[min(100vw-1.5rem,200px)] sm:w-[220px]"
              )}
            >
              <div className="border-b border-gray-100 px-3 py-2  sm:px-4 sm:py-3">
                <p className="text-xs font-semibold text-blue-500 sm:text-sm">
                  John Comors
                </p>
                <p className="truncate text-[10px] text-secondary sm:text-xs">
                  john@letmegrab.com
                </p>
              </div>
              <div className="py-0.5 sm:py-1">
                {profileMenu.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-gray-900 transition-colors hover:bg-gray-100   sm:gap-3 sm:px-4 sm:py-2.5 sm:text-sm"
                  >
                    <item.icon className="size-3.5 shrink-0 text-secondary sm:size-4" />
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="border-t border-gray-100 py-0.5  sm:py-1">
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-500 transition-colors hover:bg-red-500/5 sm:gap-3 sm:px-4 sm:py-2.5 sm:text-sm"
                >
                  <SVGIcons.Logout className="size-3.5 sm:size-4" />
                  Log Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
