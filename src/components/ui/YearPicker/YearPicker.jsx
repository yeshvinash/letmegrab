import { useState } from "react";
import { cn } from "../../../utils/cn";
import { Calendar } from "../Calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../Popover";
import SVGIcons from "../../../utils/SVGIcons";
import Button from "../Button";

function YearPicker({
  year,
  onYearChange,
  minYear = 2020,
  maxYear = 2030,
  className,
}) {
  const [open, setOpen] = useState(false);
  const selectedDate = new Date(year, 0, 1);

  const handlePrev = () => {
    if (year > minYear) onYearChange(year - 1);
  };

  const handleNext = () => {
    if (year < maxYear) onYearChange(year + 1);
  };

  return (
    <div className={cn("flex items-center md:gap-6 gap-4 shrink-0", className)}>
      <Button
        variant="ghost"
        size="sm"
        onClick={handlePrev}
        disabled={year <= minYear}
        aria-label="Previous year"
        className="size-6 rounded-sm p-0 bg-gray-300 hover:bg-gray-200"
      >
        <SVGIcons.ChevronLeft className="size-3 text-blue-500" />
      </Button>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-label="Select year"
            className={cn(
              "text-center text-sm font-semibold tracking-[-0.02em] text-blue-500",
              "hover:opacity-80 transition-opacity outline-none",
              "focus-visible:ring-2 focus-visible:ring-primary/20 rounded-md"
            )}
          >
            {year}
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="center"
          side="bottom"
          sideOffset={8}
          collisionPadding={16}
          className="w-auto max-w-[calc(100vw-1.5rem)] p-0 sm:align-end"
        >
          <Calendar
            className="year-picker-calendar"
            mode="single"
            selected={selectedDate}
            defaultMonth={selectedDate}
            navLayout="around"
            captionLayout="dropdown-years"
            startMonth={new Date(minYear, 0)}
            endMonth={new Date(maxYear, 11)}
            onSelect={(date) => {
              if (date) {
                onYearChange(date.getFullYear());
                setOpen(false);
              }
            }}
          />
        </PopoverContent>
      </Popover>

      <Button
        variant="ghost"
        size="sm"
        onClick={handleNext}
        disabled={year >= maxYear}
        aria-label="Next year"
        className="size-6 rounded-sm p-0 bg-gray-300 hover:bg-gray-200"
      >
        <SVGIcons.ChevronRight className="size-3 text-blue-500" />
      </Button>
    </div>
  );
}

export { YearPicker };
