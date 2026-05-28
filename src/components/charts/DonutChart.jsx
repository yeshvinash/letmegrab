import Chart from "react-apexcharts";
import { Card, CardHeader, CardTitle } from "../ui/Card";
import { spendData } from "../../utils/Data";
import Button from "../ui/Button/Button";
import MoreHorizontalIcon from "../../assets/images/icons/more.svg";

const DonutChart = () => {
  const total = spendData.reduce((sum, d) => sum + d.value, 0);

  // donut chart options
  const options = {
    chart: {
      type: "donut",
      fontFamily: "Plus Jakarta Sans, sans-serif",
      sparkline: { enabled: false },
    },
    labels: spendData.map((d) => d.label),
    colors: spendData.map((d) => d.color),
    legend: { show: false },
    dataLabels: { enabled: false },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "78%",
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: "14px",
              fontWeight: 500,
              color: "#596780",
              offsetY: -10,
              formatter: () => "Overall Spending",
            },
            value: {
              show: true,
              fontSize: "24px",
              fontWeight: 700,
              color: "#1A202C",
              offsetY: 6,
              formatter: () =>
                `$${total.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`,
            },
            total: {
              show: true,
              showAlways: true,
              label: "Overall Spending",
              fontSize: "14px",
              fontWeight: 400,
              color: "#596780",
              formatter: () =>
                `$${total.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`,
            },
          },
        },
      },
    },
    stroke: {
      show: true,
      width: 4,
      colors: ["#fff"],
      lineCap: "round",
    },
    states: {
      hover: {
        filter: {
          type: "none",
        },
      },

      active: {
        allowMultipleDataPointsSelection: false,
        filter: {
          type: "none",
        },
      },
    },
    tooltip: {
      y: {
        formatter: (val) =>
          `$${val.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      },
    },
  };

  const series = spendData.map((d) => d.value);

  return (
    <Card className="flex h-full min-w-0 flex-col">
      {/* Header */}
      <CardHeader className="mb-6 flex items-center justify-between gap-3">
        <CardTitle className="text-[15px] md:text-md font-semibold text-blue-500">
          Spend by category
        </CardTitle>
        <Button variant="ghost" className="p-1 rounded-lg">
          <img src={MoreHorizontalIcon} alt="more" className="size-6" />
        </Button>
      </CardHeader>

      {/* Donut Chart */}
      <div className="flex justify-center py-2">
        <div className="mx-auto w-full min-w-0 max-w-[220px] sm:max-w-[260px] lg:max-w-[280px]">
          <Chart
            options={options}
            series={series}
            type="donut"
            width="100%"
            height={250}
          />
        </div>
      </div>

      {/* Legend */}
      <ul className="mt-auto space-y-[17px] md:mt-10">
        {spendData.map((item) => (
          <li
            key={item.label}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className=" size-[12px] rounded-full"
                style={{
                  background: item.color,
                }}
              />

              <span className="truncate text-xs font-semibold text-gray-900">
                {item.label}
              </span>
            </div>

            <span className="shrink-0 text-sm font-semibold text-blue-500">
              $
              {item.value.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
            </span>
          </li>
        ))}
      </ul>
    </Card >
  );
};

export default DonutChart;

