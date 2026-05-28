import { forwardRef } from "react";
import { cn } from "../../utils/cn";
import SearchIcon from "../../assets/images/icons/search.svg";

const SearchBar = forwardRef(({ className, ...props }, ref) => {
  return (
    <div className={cn("relative w-full", className)}>
      <img
        src={SearchIcon}
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-4 top-1/2 size-4 lg:size-[22px] -translate-y-1/2 lg:left-6"
      />
      <input
        ref={ref}
        type="text"
        placeholder="Search something here"
        className="h-9 lg:h-11 w-full  bg-transparent rounded-full border border-gray-200 py-[7px] pl-10 pr-4 text-xs md:text-sm font-medium text-blue-500 placeholder:text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 lg:py-[11px] lg:pl-[72px]"
        {...props}
      />
    </div>
  );
});

SearchBar.displayName = "SearchBar";

export default SearchBar;
