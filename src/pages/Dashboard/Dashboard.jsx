import SpendingChart from "../../components/charts/SpendingChart";
import DonutChart from "../../components/charts/DonutChart";
import BalanceCard from "../../components/dashboard/BalanceCard";
import IncomeExpenseCard from "../../components/dashboard/IncomeExpenseCard";
import TransactionTable from "../../components/dashboard/TransactionTable";
import { Card } from "../../components/ui/Card";

const Dashboard = () => {
  return (
    <div className="grid lg:grid-cols-[1fr_340px] grid-cols-1 xl:gap-6 gap-4 min-w-0">
      <div className="flex flex-col xl:gap-6 gap-4 min-w-0">
        <SpendingChart />
        <Card className="flex flex-col md:flex-row">
          <IncomeExpenseCard type="income" className="pb-4 md:pb-0 md:pr-6" />
          <IncomeExpenseCard type="expense" className="pt-4 md:pt-0 md:pl-6" />
        </Card>
        <TransactionTable />
      </div>
      <div className="flex flex-col xl:gap-6 gap-4 min-w-0 ">
        <BalanceCard />
        <DonutChart />
      </div>
    </div>
  );
};

export default Dashboard;
