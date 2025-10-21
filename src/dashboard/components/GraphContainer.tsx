import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { Box, CardContent, NoSsr, Typography } from "@mui/material";
import { globalFonts } from "@saleor/theme.ts";
import { makeStyles } from "@material-ui/core";
const colors = [
  "#F1BFC0",
  "#F1E189",
  "#70CED6",
  "#FF8042",
  "#31B099",
  "#8884d8"
];

const useStyle = makeStyles(() => ({
  composedChartContainer: {
    overflowX: "auto",
    overflowY: "hidden",
    scrollBehavior: "smooth",
    WebkitOverflowScrolling: "touch",

    // Customize scrollbar appearance
    "&::-webkit-scrollbar": {
      height: "6px"
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#E57950",
      borderRadius: "6px"
    },
    "&::-webkit-scrollbar-track": {
      backgroundColor: "#D9D9D9",
      borderRadius: "6px"
    },

    "&::-webkit-scrollbar-button:horizontal:start:increment": {
      display: "none",
      width: 0,
      height: 0
    },
    "&::-webkit-scrollbar-button:horizontal:end:decrement": {
      display: "none",
      width: 0,
      height: 0
    },
    "&::-webkit-scrollbar-button": {
      display: "none",
      width: 0,
      height: 0
    }
  },

  pieChartContainer: {
    padding: "0.5rem",
    borderRadius: "0.5rem",
    background: "#fff",
    boxShadow: "0 2px 4px 0 rgba(0,0,0,0.25)",
    maxWidth: "14.5rem",
    overflow: "hidden",
    margin: "0rem 0.1rem",
    "&:hover": {
      boxShadow: "0 8px 24px rgba(0,0,0,0.12), 0 1.5px 4px rgba(0,0,0,0.10)"
    }
  }
}));

interface ChartConfig {
  type: "bar" | "line" | "pie" | "stackedBar";
  dataKey: string;
  name?: string;
  color?: string;
  radius?: number[];
}

interface FlexibleChartProps {
  chartType: "composed" | "pie";
  data: any[];
  heading?: string;
  configs?: ChartConfig[];
  maxY?: number;
  showYAxis?: boolean;
  showXAxis?: boolean;
  height?: number;
  minWidth?: any;
  significance?: any[];
  centerHeading?: string;
  payloadData?: any[];
  lineType?: string;
  subHeading?: string;
}

// const data = [
//   { name: "Unique Customers", value: 380, color: "#F37F49" },
//   { name: "Repeat %", value: 120, color: "#2ED2C9" }
// ];

const GraphContainer: React.FC<FlexibleChartProps> = ({
  chartType,
  data,
  configs,
  significance,
  maxY = 1000,
  heading,
  showYAxis = true,
  showXAxis = true,
  minWidth = "auto",
  height = 300,
  centerHeading,
  payloadData,
  lineType,
  subHeading
}) => {
  const classes = useStyle({});
  const chartDataWithFallback: typeof data =
    data.length === 0 ? [{ name: "", value: 0 }] : data;

  // Composed Chart Card Content
  const renderComposedChartContent = () => (
    <CardContent sx={{ padding: "0 1.5rem 0.5rem 1rem !important" }}>
      <NoSsr fallback={<Box sx={{ height: `${height}px` }} />}>
        <Box className={classes.composedChartContainer}>
          <Box
            sx={{ width: "100%", minWidth: { minWidth }, marginTop: "2rem" }}
          >
            <ResponsiveContainer height={height} width="100%">
              <ComposedChart data={chartDataWithFallback}>
                {showXAxis && (
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    padding={{ left: 20, right: 0 }}
                  />
                )}
                {showYAxis && (
                  <YAxis
                    domain={[0, maxY || "auto"]}
                    tickLine={false}
                    axisLine={false}
                    ticks={Array.from({ length: 11 }, (_, i) =>
                      Math.floor((maxY / 10) * i)
                    )}
                    tickFormatter={value => {
                      const allTicks = Array.from({ length: 11 }, (_, i) =>
                        Math.floor((maxY / 10) * i)
                      );
                      const index = allTicks.indexOf(value);

                      if (index === 0 || index === 10 || index % 2 === 0) {
                        if (value === 0) return "0";
                        return value >= 1000
                          ? `${Math.ceil(value / 1000)}k`
                          : `${Math.floor(value)}`;
                      }
                      return "";
                    }}
                  />
                )}

                <CartesianGrid horizontal vertical={false} stroke="#e6e6e6" />

                <Tooltip
                  content={({ active, payload, label }) => {
                    if (!active || !payload || payload.length === 0)
                      return null;
                    return (
                      <Box
                        sx={{
                          background: "#fff",
                          p: 2,
                          borderRadius: 1,
                          boxShadow: 2
                        }}
                      >
                        <Typography sx={{ fontWeight: 600, mb: 1 }}>
                          {label}
                        </Typography>
                        {payload.map((entry, idx) => {
                          const sig = significance?.find(
                            (s: any) => s.value === entry.dataKey
                          );
                          return (
                            <Box
                              key={idx}
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                mb: 0.5
                              }}
                            >
                              <Box
                                sx={{
                                  width: 10,
                                  height: 10,
                                  borderRadius: "50%",
                                  backgroundColor: entry.color,
                                  mr: 1
                                }}
                              />
                              <Typography sx={{ fontSize: "0.85rem" }}>
                                {sig ? sig.key : entry.dataKey}: {entry.value}
                              </Typography>
                            </Box>
                          );
                        })}
                      </Box>
                    );
                  }}
                />

                {configs?.map((conf, index) => {
                  const color = conf.color || colors[index % colors.length];

                  // Skip rendering bars/lines if no real data
                  if (data.length === 0) return null;

                  switch (conf.type) {
                    case "bar":
                      return (
                        <Bar
                          key={conf.dataKey}
                          dataKey={conf.dataKey}
                          fill={color}
                          barSize={8}
                          radius={conf.radius || [5, 5, 0, 0]}
                        />
                      );
                    case "stackedBar":
                      return (
                        <Bar
                          key={conf.dataKey}
                          dataKey={conf.dataKey}
                          fill={color}
                          barSize={45}
                          radius={conf.radius || [0, 0, 0, 0]}
                          stackId="stack"
                        />
                      );
                    case "line":
                      return (
                        <Line
                          key={conf.dataKey}
                          dataKey={conf.dataKey}
                          stroke={color}
                          strokeWidth={2}
                          type={lineType}
                          dot={false}
                          activeDot={false}
                        />
                      );
                    default:
                      return null;
                  }
                })}
              </ComposedChart>
            </ResponsiveContainer>
          </Box>
        </Box>
      </NoSsr>
      <Legend
        significance={significance}
        configs={configs}
        minWidth={minWidth}
      />
    </CardContent>
  );

  // Pie Chart Card Content

  const renderPieChartContent = () => (
    <CardContent>
      <NoSsr fallback={<Box sx={{ height: `${height}px` }} />}>
        <ResponsiveContainer height={height}>
          {/* Empty ResponsiveContainer for layout consistency */}
          <Box className={classes.pieChartContainer}>
            <Typography variant="caption" sx={{ color: "#777" }}>
              {subHeading}
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                borderBottom: "1px solid #E5E5EF",
                pb: 1,
                mb: 2,
                fontSize: "0.9rem"
              }}
            >
              {heading}
            </Typography>
            <Box sx={{ position: "relative", height: 140 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart width={250} height={250}>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={70}
                    stroke="none"
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color || colors[index % colors.length]}
                      />
                    ))}
                  </Pie>
                  {/* <Tooltip /> */}
                  <Tooltip
                    wrapperStyle={{ zIndex: 10 }}
                    content={({ active, payload }) => {
                      if (!active || !payloadData || payloadData.length === 0)
                        return null;

                      return (
                        <Box
                          sx={{
                            background: "#ffffff !important",
                            p: 2,
                            borderRadius: 1,
                            boxShadow: 2,
                            minWidth: 120
                          }}
                        >
                          {payloadData.map((entry, idx) => (
                            <Box
                              key={idx}
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                mb: 0.5
                              }}
                            >
                              <Box
                                sx={{
                                  width: 10,
                                  height: 10,
                                  borderRadius: "50%",
                                  backgroundColor: entry.color,
                                  mr: 1
                                }}
                              />
                              <Typography sx={{ fontSize: "0.85rem" }}>
                                {entry.name}: {entry.value}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                      );
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center Text */}
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  textAlign: "center"
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: "#999", fontSize: "0.8rem" }}
                >
                  {centerHeading}
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>
                  {data[0]?.value}
                </Typography>
              </Box>
            </Box>
            {/* Custom Legend for Pie Chart */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: 1,
                mt: 2
              }}
            >
              {data.map((entry, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.2rem"
                  }}
                >
                  <Box
                    sx={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      backgroundColor:
                        entry.color || colors[idx % colors.length]
                    }}
                  />
                  <Typography sx={{ fontSize: "10px" }}>
                    {entry?.name}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </ResponsiveContainer>
      </NoSsr>
    </CardContent>
  );

  // Main render
  switch (chartType) {
    case "composed":
      return renderComposedChartContent();
    case "pie":
      return renderPieChartContent();
    default:
      return <div>No chart type matched.</div>;
  }
};

interface LegendProps {
  significance?: any[];
  configs?: any[];
  minWidth?: any;
}

function Legend({ significance, configs, minWidth }: LegendProps) {
  const dataKeys = configs?.map((c: any) => c.dataKey) ?? [];

  return (
    <Box
      sx={{
        overflow: "auto",
        margin: "1rem 0rem 1rem 3rem",
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": {
          display: "none"
        }
        // border: "1px solid red"
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "row", gap: "1rem" }}>
        {significance
          ?.filter((conf: any) => dataKeys.includes(conf.value))
          .map((conf, idx) => (
            <Box
              key={idx}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                flexDirection: "row"
              }}
            >
              <Box
                sx={{
                  width: "0.625rem",
                  height: "0.625rem",
                  backgroundColor: conf.color,
                  borderRadius: "50%"
                }}
              />
              <Typography
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  fontFamily: `${globalFonts.poppins} !important`,
                  width: "max-content"
                }}
              >
                {conf.key}
              </Typography>
            </Box>
          ))}
      </Box>
    </Box>
  );
}

export default GraphContainer;
