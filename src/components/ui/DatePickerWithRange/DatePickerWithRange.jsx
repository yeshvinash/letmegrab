import { format } from "date-fns";
import { cn } from "../../../utils/cn";
import { useMediaQuery } from "../../../utils/useMediaQuery";
import { Button } from "../Button";
import { Calendar } from "../Calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../Popover";
import SVGIcons from "../../../utils/SVGIcons";

function formatRangeLabel(date, compact) {
  if (!date?.from) return "Pick a date range";

  if (date.to) {
    return compact
      ? `${format(date.from, "d MMM")} – ${format(date.to, "d MMM yy")}`
      : `${format(date.from, "d MMM")} – ${format(date.to, "d MMM yyyy")}`;
  }

  return compact
    ? format(date.from, "d MMM yy")
    : format(date.from, "d MMM yyyy");
}

function DatePickerWithRange({ date, onDateChange, className }) {
  const isMdUp = useMediaQuery("(min-width: 768px)");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="md"
          className={cn(
            "h-9 min-w-0 justify-start gap-2 truncate rounded-md border-gray-200 text-left text-xs font-semibold text-blue-500 hover:bg-gray-100 hover:text-gray-900 sm:h-[34px] sm:w-auto",
            !date?.from && "text-secondary",
            className
          )}
        >
          <SVGIcons.Calendar className="size-4 shrink-0 text-blue-500 sm:size-[18px]" />
          <span className="truncate">
            {formatRangeLabel(date, !isMdUp)}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align={isMdUp ? "end" : "center"}
        side="bottom"
        sideOffset={8}
        collisionPadding={16}
        className="w-auto max-w-[calc(100vw-1.5rem)] border-gray-100 p-0 shadow-lg sm:max-w-none"
      >
        <Calendar
          mode="range"
          defaultMonth={date?.from}
          selected={date}
          onSelect={onDateChange}
          numberOfMonths={isMdUp ? 2 : 1}
        />
      </PopoverContent>
    </Popover>
  );
}

export { DatePickerWithRange };
