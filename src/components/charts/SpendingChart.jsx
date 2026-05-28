import { useState, useRef, useCallback, useMemo } from "react";

import Chart from "react-apexcharts";

import { Card, CardHeader, CardTitle } from "../ui/Card";

import { YearPicker } from "../ui/YearPicker";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/Tooltip/Tooltip";
import { cn } from "../../utils/cn";

// categories
const categories = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// monthly data
const monthlyData = [
  11000, 3000, 14000, 8000, 5000, 15030, 8000, 9500, 14000, 13000, 8000, 14000,
];

const defaultMonth = "Jun";
const defaultIndex = categories.indexOf(defaultMonth);

const getBarColors = (highlightIndex = defaultIndex) =>
  monthlyData.map((_, i) => (i === highlightIndex ? "#1C1E23" : "#40A198"));

const getLabelColors = (highlightIndex = defaultIndex) =>
  categories.map((_, i) => (i === highlightIndex ? "#1A202C" : "#14171F99"));

const SpendingChart = () => {
  const [year, setYear] = useState(2024);

  const [hovered, setHovered] = useState(null);

  const chartRef = useRef(null);

  // update highlight 
  const updateHighlight = useCallback((chart, highlightIndex) => {
    if (!chart) return;

    chart.updateOptions(
      {
        colors: getBarColors(highlightIndex),

        xaxis: {
          labels: {
            style: {
              colors: getLabelColors(highlightIndex),
            },
          },
        },
      },
      false,
      false,
    );

    // update labels and pills
    requestAnimationFrame(() => {
      const labels = document.querySelectorAll(
        ".spending-chart .apexcharts-xaxis-texts-g text",
      );

      const rects = document.querySelectorAll(".month-pill");

      rects.forEach((r) => r.remove());

      labels.forEach((label, index) => {
        label.classList.remove("active-month");

        if (index === highlightIndex) {
          label.classList.add("active-month");

          const bbox = label.getBBox();
          const isMobile = window.matchMedia("(max-width: 640px)").matches;
          const pillPadX = isMobile ? 6 : 9;
          const pillPadY = isMobile ? 2 : 4;
          const pillHeight = isMobile ? 18 : 23;
          const pillRadius = isMobile ? 3 : 4;

          const rect = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "rect",
          );

          rect.setAttribute("class", "month-pill");

          rect.setAttribute("x", String(bbox.x - pillPadX));

          rect.setAttribute("y", String(bbox.y - pillPadY));

          rect.setAttribute("width", String(bbox.width + pillPadX * 2));

          rect.setAttribute("height", String(pillHeight));

          rect.setAttribute("rx", String(pillRadius));

          rect.setAttribute("fill", "#3232321A");

          label.parentNode.insertBefore(rect, label);
        }
      });
    });
  }, []);

  // handle mouse enter

  const handleMouseEnter = useCallback(
    (e, chart, opts) => {
      if (opts.dataPointIndex < 0) return;

      const index = opts.dataPointIndex;

      updateHighlight(chart, index);

      const rect = chartRef.current.getBoundingClientRect();

      setHovered({
        index,
        value: monthlyData[index],
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    [updateHighlight],
  );

  // handle mouse leave
  const handleMouseLeave = useCallback(
    (_, chart) => {
      updateHighlight(chart, defaultIndex);

      setHovered(null);
    },
    [updateHighlight],
  );

  const options = useMemo(
    () => ({
      chart: {
        type: "bar",

        toolbar: {
          show: false,
        },

        fontFamily: "Plus Jakarta Sans, sans-serif",

        events: {
          mounted: (chart) => {
            setTimeout(() => updateHighlight(chart, defaultIndex), 100);
          },

          dataPointMouseEnter: handleMouseEnter,

          mouseLeave: handleMouseLeave,
        },
      },

      plotOptions: {
        bar: {
          distributed: true,
          borderRadius: 6,
          borderRadiusApplication: "end",
          columnWidth: "30%",
        },
      },

      colors: getBarColors(),

      dataLabels: {
        enabled: false,
      },
      fill: { type: "solid", opacity: 1 },

      legend: {
        show: false,
      },

      xaxis: {
        categories,

        axisBorder: {
          show: false,
        },

        axisTicks: {
          show: false,
        },

        labels: {
          style: {
            fontSize: "12px",
            fontWeight: 600,
            colors: getLabelColors(),
          },
        },
      },

      yaxis: {
        min: 0,
        max: 15000,
        tickAmount: 5,

        labels: {
          style: {
            colors: "#14171F99",
            fontSize: "12px",
            fontWeight: 600,
          },

          formatter: (val) => {
            const map = {
              0: "",
              3000: "$500",
              6000: "$1k",
              9000: "$5k",
              12000: "$10k",
              15000: "$15k",
            };

            return map[val] ?? "";
          },
        },
      },

      grid: {
        borderColor: "#F3F5F7",

        yaxis: {
          lines: {
            show: true,
          },
        },
      },

      tooltip: {
        enabled: false,
      },

      states: {
        hover: {
          filter: {
            type: "none",
          },
        },
      },

      responsive: [
        {
          breakpoint: 768,
          options: {
            plotOptions: {
              bar: {
                columnWidth: "45%",
              },
            },
          },
        },
        {
          breakpoint: 576,
          options: {
            chart: { height: 200 },
            xaxis: {
              labels: {
                style: {
                  fontSize: "10px",
                  fontWeight: 500,
                },
              },
            },
            yaxis: {
              labels: {
                style: {
                  fontSize: "10px",
                  fontWeight: 500,
                },
              },
            },
            plotOptions: {
              bar: { columnWidth: "40%", borderRadius: 5 },
            },
          },
        },
        {
          breakpoint: 480,
          options: {
            chart: { height: 180 },
          },
          plotOptions: {
            bar: { columnWidth: "40%", borderRadius: 30 },
          },
        },
      ],
    }),
    [updateHighlight, handleMouseEnter, handleMouseLeave],
  );

  return (
    <Card className="h-full min-w-0">
      <CardHeader className="mb-6 flex justify-between">
        <CardTitle className="text-[15px] md:text-md font-semibold text-blue-500">
          Spending Statistics
        </CardTitle>

        <YearPicker year={year} onYearChange={setYear} />
      </CardHeader>

      <div ref={chartRef} className="relative spending-chart">
        <Chart
          options={options}
          series={[
            {
              data: monthlyData,
            },
          ]}
          type="bar"
          height={250}
        />
        {/* tooltip */}
        {hovered && (
          <TooltipProvider delayDuration={0}>
            <Tooltip open>
              <TooltipTrigger asChild>
                <span
                  className="absolute size-0 pointer-events-none"
                  style={{
                    left: hovered.x,
                    top: hovered.y,
                  }}
                />
              </TooltipTrigger>
              <TooltipContent
                side="left"
                align="center"
                sideOffset={14}
                className={cn(
                  "pointer-events-none rounded-[4px] px-3 pt-1 pb-1.5 md:h-12 md:px-5",
                )}
              >
                <h6 className="text-[10px] font-semibold text-white">
                  Expense
                </h6>
                <p className="text-xs text-white md:text-sm">
                  $
                  {hovered.value.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    </Card>
  );
};

export default SpendingChart;
