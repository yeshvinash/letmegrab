import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/Card";
import Button from "../ui/Button/Button";
import MoreHorizontalIcon from "../../assets/images/icons/more.svg";
import SVGIcons from "../../utils/SVGIcons";

const BalanceCard = () => {
  return (
    <Card className="flex flex-col ">
      <CardHeader className="flex items-center justify-between md:mb-6 mb-4">
        <CardTitle className="text-[15px] md:text-md font-semibold text-blue-500">Your balance</CardTitle>
        <Button variant="ghost" className="p-1 rounded-lg">
          <img src={MoreHorizontalIcon} alt="more" className="md:size-6 size-5" />
        </Button>
      </CardHeader>

      <CardContent className="md:mb-8 mb-6 space-y-3 md:space-y-4">
        <p>
          <span className="text-2xl md:text-[26px] font-bold text-blue-500 xl:text-[32px]">$120,435.00</span>
          <span className="text-xs md:text-sm font-semibold text-secondary ml-2">(USD)</span>
        </p>
        <p className="text-xs  text-secondary font-semibold">
          From Jan 01, 2022 to Jan 31, 2022
        </p>
      </CardContent>


      <CardFooter className="mt-auto flex  gap-3 flex-row md:gap-6">
        <Button variant="primary" size="md" className="h-11 text-xs sm:text-sm w-full flex-1 md:h-[55px]">
          <span className="size-[23px] text-white mr-2"><SVGIcons.WalletIcon /></span>
          <span>Top Up</span>
        </Button>
        <Button variant="outline" size="md" className="h-11 text-xs md:text-sm w-full flex-1 border-2 md:h-[55px] ">
          <span className="size-[23px] "><SVGIcons.WalletIcon /></span>
          Transfer
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BalanceCard;
