import { cn } from "../../utils/cn";
import SVGIcons from "../../utils/SVGIcons";

const IncomeExpenseCard = ({ type = "income", className }) => {
  const config = {
    income: {
      title: "Total Income",
      amount: "$50,530.00",
      percentageRatio: "20%",
      percentageRatioColor: "text-green-300",
      percentageRatioDescription: "increase compared to last week",
      icon: SVGIcons.ArrowUp,
      iconColor: "text-green-300",
      iconBg: "bg-green-300/10",
      changeColor: "text-green-300",
    },
    expense: {
      title: "Total Expense",
      amount: "$19,760.00",
      percentageRatio: "10%",
      percentageRatioColor: "text-red-500",
      percentageRatioDescription: "decrease compared to last week",
      icon: SVGIcons.ArrowDown,
      iconColor: "text-red-500",
      iconBg: "bg-red-500/10",
      changeColor: "text-red-500",
    },
  };

  const c = config[type];
  const Icon = c.icon;

  return (
    <div
      className={cn(
        "flex-1 border-b border-gray-100 last:border-b-0 sm:border-b-0 sm:border-r sm:border-gray-50 sm:pb-0 sm:last:border-r-0",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <h6 className="text-[15px] md:text-md font-semibold text-blue-500">{c.title}</h6>
        <div className={cn("p-2 rounded-lg flex items-center justify-center md:size-[42px] size-[38px] bg-gray-300")}>
          <Icon className={cn("md:size-6 size-5", c.iconColor)} />
        </div>
      </div>

      <p className="mb-2.5">
        <span className="text-2xl md:text-[26px] font-bold text-blue-500 xl:text-[32px]">{c.amount}</span>
        <span className="text-xs md:text-sm font-semibold text-secondary ml-2">(USD)</span>
      </p>

      <p className={cn("text-xs  text-secondary font-semibold")}><span className={cn("text-xs md:text-sm  font-bold", c.percentageRatioColor)}>{c.percentageRatio}</span> {c.percentageRatioDescription}</p>
    </div>
  );
};

export default IncomeExpenseCard;
