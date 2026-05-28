import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { cn } from "../../../utils/cn";
import SVGIcons from "../../../utils/SVGIcons";

function Calendar({ className, classNames, ...props }) {
  return (
    <DayPicker
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row gap-4",
        month: "flex flex-col gap-4",
        month_caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-semibold text-blue-500",
        nav: "flex items-center gap-1",
        button_previous:
          "absolute left-2 top-3 inline-flex items-center justify-center size-7 bg-transparent hover:bg-gray-100 rounded-md transition-colors",
        button_next:
          "absolute right-2 top-3 inline-flex items-center justify-center size-7 bg-transparent hover:bg-gray-100 rounded-md transition-colors",
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday:
          "text-secondary text-xs font-medium w-9 flex items-center justify-center",
        week: "flex w-full mt-1",
        day: "h-9 w-9 text-center text-sm relative flex items-center justify-center rounded-lg transition-colors hover:bg-gray-100 cursor-pointer",
        day_button: "h-9 w-9 flex items-center justify-center",
        selected:
          "bg-primary text-white hover:bg-primary/90 font-semibold rounded-lg",
        today: "font-bold text-primary",
        outside: "text-gray-200 opacity-50",
        disabled: "text-gray-200 opacity-50 cursor-not-allowed",
        range_middle: "bg-primary/60 text-primary rounded-none",
        range_start: "bg-primary text-white rounded-l-lg rounded-r-none",
        range_end: "bg-primary text-white rounded-r-lg rounded-l-none",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <SVGIcons.ChevronLeft className="size-4 text-secondary" />
          ) : (
            <SVGIcons.ChevronRight className="size-4 text-secondary" />
          ),
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
