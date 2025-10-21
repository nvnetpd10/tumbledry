import React from "react";
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  NoSsr,
  Paper,
  Tooltip as TooltipMui,
  IconButton
} from "@mui/material";
import { useMediaQuery } from "@mui/material";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
  LineChart
} from "recharts";
import { Info } from "@phosphor-icons/react/dist/ssr";
import { globalFonts } from "@saleor/theme.ts";
import useNotifier from "@saleor/hooks/useNotifier";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import { useDigitalLeadConversion } from "../../queries";
import useUser from "@saleor/hooks/useUser.ts";
import { Medal } from "@phosphor-icons/react";
import { makeStyles, useTheme } from "@material-ui/core/styles";

const useStyles = makeStyles(theme => ({
  tooltipStyling: {
    backgroundColor: "#FFBFA6 !important",
    color: "black !important",
    fontSize: "12px !important",
    width: "auto !important",
    maxWidth: "none !important",
    marginTop: "-4px !important",
    height: "30px !important",
    display: "flex",
    alignItems: "center",
    whiteSpace: "nowrap",
    "& .MuiTooltip-arrow": {
      color: "#FFBFA6 !important"
    }
  }
}));
export function DigitalLead({ date }: { date: string }) {
  const theme = useTheme();
  const classes = useStyles();

  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const chartHeight = isSmallScreen ? 400 : 264;
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [scrollThumbWidth, setScrollThumbWidth] = React.useState(0);
  const [scrollThumbLeft, setScrollThumbLeft] = React.useState(0);
  const { store } = useUser();
  const notify = useNotifier();
  const { data, loading: digitalLeadLoading } = useDigitalLeadConversion({
    variables: {
      clientId: store?.id,
      date
    },
    onCompleted: data => {
      const error = data?.digitalLeadConversion?.errors;
      if (error?.length > 0) {
        notify({
          status: "error",
          text: error[0]?.message || "Error Fetching Digital Data"
        });
      }
    },
    onError: error => {
      console.error("digital lead fetch error", error);
    }
  });
  const [maxY, setMaxY] = React.useState<number>();

  const [chartData, setChartData] = React.useState([]);

  React.useEffect(() => {
    if (data?.digitalLeadConversion) {
      setChartData(
        data.digitalLeadConversion.map(item => ({
          name: item.month,
          received: item.pickupReceived ?? 0,
          converted: item.pickupConverted ?? 0,
          best: item.bicPercentage,
          // bestLine: item.bicPercentage * 0.5 + (maxY || 0) + 5 || 0,
          bestLine: item.bicPercentage || 0,
          // hiddenLine: item.bicPercentage * 0.3 + (maxY || 0) + 60 || 0,
          // hiddenLine2: item.bicPercentage * 0.3 + (maxY || 0) + 20 || 0,
          convertPercentage:
            item.pickupReceived && item.pickupConverted
              ? (item.pickupConverted / item.pickupReceived) * 100
              : 0
        }))
      );
    }
  }, [data, maxY]);

  React.useEffect(() => {
    if (data?.digitalLeadConversion) {
      setMaxY(() => {
        const max = data?.digitalLeadConversion?.reduce(
          (
            acc: number,
            item: {
              pickupReceived?: number;
              pickupConverted?: number;
            }
          ) =>
            Math.max(acc, item.pickupReceived ?? 0, item.pickupConverted ?? 0),
          0
        );
        return max;
      });
    }
  }, [data]);

  const updateScrollThumb = () => {
    const el = scrollRef.current;
    if (!el) return;

    const visibleRatio = el.clientWidth / el.scrollWidth;
    const thumbWidth = el.clientWidth * visibleRatio;
    const left = (el.scrollLeft / el.scrollWidth) * el.clientWidth;

    setScrollThumbWidth(thumbWidth);
    setScrollThumbLeft(left);
  };

  React.useEffect(() => {
    updateScrollThumb(); // on mount
    window.addEventListener("resize", updateScrollThumb);
    return () => window.removeEventListener("resize", updateScrollThumb);
  }, []);

  const handleScroll = () => updateScrollThumb();

  const CustomDot = props => {
    const { cx, cy, payload, value } = props;

    // Triangle dimensions
    const size = 8;
    const halfSize = size / 2;

    return (
      <g>
        {/* Inverted triangle (pointing down) */}
        <polygon
          points={`
          ${cx + 11},${cy + size - 10} 
          ${cx + 11 - halfSize},${cy - 10} 
          ${cx + 11 + halfSize},${cy - 10}
        `}
          fill="#6FCED6"
        />

        {/* Info box */}
        <foreignObject
          x={cx - 6}
          y={cy - 40}
          width={35}
          height={30}
          style={{
            boxShadow: "0px 6px 6px rgba(0, 0, 0, 0.1)",
            borderRadius: "4px"
          }}
        >
          <Paper
            sx={{
              border: "1px solid #E5E5E5",
              fontSize: "10px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              width: "100%"
              // fontFamily: "Poppins"
            }}
          >
            {payload.convertPercentage?.toFixed(0)}%
          </Paper>
        </foreignObject>
      </g>
    );
  };

  const CustomBestLineDot = props => {
    const { cx, cy, payload, value } = props;

    // Triangle dimensions
    const size = 8;
    const halfSize = size / 2;

    return (
      <g>
        {/* Inverted triangle (pointing down) */}
        <polygon
          points={`
          ${cx + 11},${cy + size - 10} 
          ${cx + 11 - halfSize},${cy - 10} 
          ${cx + 11 + halfSize},${cy - 10}
        `}
          fill="#F1E189"
        />

        {/* Info box */}
        <foreignObject
          x={cx - 15}
          y={cy - 40}
          width={50}
          height={30}
          style={{
            boxShadow: "0px 6px 6px rgba(0, 0, 0, 0.1)",
            borderRadius: "4px"
          }}
        >
          <Paper
            sx={{
              border: "1px solid #F1E189",
              fontSize: "10px",
              display: "flex",
              justifyContent: "center",
              fontWeight: 400,
              alignItems: "center",
              backgroundColor: "#F9EEB4",
              height: "100%",
              // fontFamily: "Poppins",
              width: "100%",
              boxShadow: "0px 4px 4px 0px #00000040"
            }}
          >
            {payload.best?.toFixed(0)}%
          </Paper>
        </foreignObject>
      </g>
    );
  };

  return (
    <Card
      sx={{
        width: "100%",
        backgroundColor: "#FFFFFF",
        borderRadius: "12px",
        boxShadow: "none !important"
      }}
    >
      <CardHeader
        sx={{ padding: "0.9rem" }}
        title={
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginTop: { md: "-2rem", xs: 0, sm: 0 }
            }}
          >
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                fontFamily: `${globalFonts.poppins} !important`
              }}
            >
              Digital Lead Conversion
            </Typography>
            <TooltipMui
              title="Lorem Epsum"
              placement="right"
              arrow
              classes={{ tooltip: classes.tooltipStyling }}
            >
              <IconButton
                sx={{ padding: 0, marginTop: { md: "-4px", xs: 0, sm: 0 } }}
              >
                <Info size={24} color="#343330" />
              </IconButton>
            </TooltipMui>
          </Box>
        }
        action={!isSmallScreen && <Legend />}
      />

      <CardContent
        sx={{
          padding: "0 1rem 0.5rem 0 !important",
          height: chartHeight + 100
        }}
      >
        <NoSsr fallback={<Box sx={{ height: `${chartHeight}px` }} />}>
          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                overflowX: "auto",
                overflowY: "hidden",
                position: "relative",
                "&::-webkit-scrollbar": { display: "none" }, // hide native scrollbar
                scrollbarWidth: "none" // Firefox
              }}
              ref={scrollRef} // we’ll need this for scroll tracking
              onScroll={handleScroll}
            >
              <Box sx={{ minWidth: "45rem" }}>
                {digitalLeadLoading ? (
                  <Box
                    sx={{
                      padding: "1rem",
                      height: `${chartHeight}px`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <CustomLoader size={48} />
                  </Box>
                ) : data?.digitalLeadConversion?.length ? (
                  <>
                    {/* <Line
                          style={{ transform: "translateX(0.7rem)" }}
                          type="linear"
                          dataKey="bestLine"
                          fill="#F1E189"
                          stroke="#F1E189"
                          strokeWidth={2}
                          activeDot={false}
                          dot={<CustomBestLineDot />}
                        /> */}
                    <ResponsiveContainer height={100} width="100%">
                      <ComposedChart
                        data={chartData}
                        barGap={4}
                        barCategoryGap={0}
                      >
                        <XAxis
                          dataKey="name"
                          tickLine={false}
                          padding={{ right: 3 }}
                          hide
                        />
                        <YAxis
                          id="top"
                          opacity={0}
                          domain={[0, dataMax => dataMax * 1.5]}
                          tickLine={false}
                          interval={0}
                          axisLine={false}
                          tickCount={6}
                          ticks={
                            Array.from({ length: 6 }, (_, i) => i * 20) // fallback tick values when maxY is 0
                          }
                        />

                        {/* <CartesianGrid
                          horizontal={true}
                          vertical={false}
                          stroke="#f5f5f5"
                        /> */}

                        <Line
                          style={{ transform: "translateX(0.7rem)" }}
                          type="linear"
                          dataKey="bestLine"
                          fill="#F1E189"
                          stroke="#F1E189"
                          strokeWidth={2}
                          activeDot={false}
                          dot={<CustomBestLineDot />}
                        />
                        {/* <Tooltip content={<TooltipContent />} cursor={false} /> */}

                        {/* Bars */}
                        <Bar
                          dataKey="received"
                          fill="#70CED6"
                          barSize={22}
                          hide
                        >
                          <LabelList
                            dataKey="received" // or use a different key if needed
                            position="insideBottom"
                            fill="#fff"
                            fontSize={13}
                            angle={-90}
                            dx={4}
                            offset={18}
                            formatter={(value: number) =>
                              value.toLocaleString()
                            } // e.g., 17,000
                          />
                        </Bar>
                        <Bar
                          dataKey="converted"
                          fill="#F1BFC0"
                          barSize={22}
                          hide
                        >
                          {/* <LabelList
                          dataKey="convertPercentage"
                          position="top"
                          angle={-90}
                          offset={25}
                          fill="#000"
                          fontSize={13}
                          formatter={(value: number) =>
                            value !== 0 ? `${value.toFixed(0)}%` : ""
                          }
                          textAnchor="middle"
                          dx={4}
                        /> */}
                          <LabelList
                            dataKey="converted"
                            position="insideBottom"
                            fill="#fff"
                            fontSize={13}
                            angle={-90}
                            dx={4}
                            offset={18}
                            formatter={(value: number) =>
                              value.toLocaleString()
                            }
                          />
                        </Bar>

                        {/* <Line
                          style={{ transform: "translateX(0.7rem)" }}
                          type="linear"
                          dataKey="bestLine"
                          fill="#F1E189"
                          stroke="#F1E189"
                          strokeWidth={2}
                          activeDot={false}
                          dot={<CustomBestLineDot />}
                        /> */}
                        {/* <Line
                        type="linear"
                        dataKey="best"
                        fill="#F1E189"
                        stroke="#F1E189"
                        strokeWidth={2}
                        activeDot={false}
                        dot={<CustomBestLineDot />}
                      /> */}

                        {/* <Line
                        type="linear"
                        dataKey="best"
                        fill="#F1E189"
                        stroke="#F1E189"
                        strokeWidth={2}
                        dot={<CustomDot />}
                        activeDot={false}
                      /> */}
                        {/* <Line
                          style={{ transform: "translateX(0.7rem)" }}
                          type="linear"
                          dataKey="converted"
                          stroke="#F1BFC0"
                          strokeWidth={2}
                          dot={<CustomDot />}
                          activeDot={false}
                        /> */}
                      </ComposedChart>
                    </ResponsiveContainer>
                    <ResponsiveContainer height={chartHeight} width="100%">
                      <ComposedChart
                        data={chartData}
                        barGap={4}
                        barCategoryGap={0}
                      >
                        <XAxis
                          dataKey="name"
                          tickLine={false}
                          padding={{ right: 3 }}
                        />
                        <YAxis
                          id="bottom"
                          domain={[0, dataMax => dataMax]}
                          tickLine={false}
                          interval={0}
                          axisLine={false}
                          ticks={
                            maxY === 0
                              ? Array.from({ length: 6 }, (_, i) => i * 20)
                              : Array.from(
                                  { length: 11 },
                                  (_, i) => i * (maxY / 10)
                                )
                                  .map(v => Number(v.toFixed(0))) // normalize rounding
                                  .filter((v, i, arr) => arr.indexOf(v) === i) // remove duplicates
                          }
                          tickFormatter={(value, index) => {
                            // Show value at 0th tick, then every odd tick (1, 3, 5, ...)
                            if (index === 0) {
                              return value === 0
                                ? "0"
                                : `${Number(value).toFixed(0)}`;
                            }
                            if (index % 2 === 1) {
                              return `${Number(value).toFixed(0)}`;
                            }
                            return "";
                          }}
                        />

                        <CartesianGrid
                          horizontal={true}
                          vertical={false}
                          stroke="#f5f5f5"
                        />
                        {/* <Tooltip content={<TooltipContent />} cursor={false} /> */}

                        {/* Bars */}
                        <Bar dataKey="received" fill="#70CED6" barSize={22}>
                          <LabelList
                            dataKey="received" // or use a different key if needed
                            position="insideBottom"
                            fill="#fff"
                            fontSize={13}
                            angle={-90}
                            dx={4}
                            offset={18}
                            formatter={(value: number) =>
                              value.toLocaleString()
                            } // e.g., 17,000
                          />
                        </Bar>
                        <Bar dataKey="converted" fill="#F1BFC0" barSize={22}>
                          {/* <LabelList
                          dataKey="convertPercentage"
                          position="top"
                          angle={-90}
                          offset={25}
                          fill="#000"
                          fontSize={13}
                          formatter={(value: number) =>
                            value !== 0 ? `${value.toFixed(0)}%` : ""
                          }
                          textAnchor="middle"
                          dx={4}
                        /> */}
                          <LabelList
                            dataKey="converted"
                            position="insideBottom"
                            fill="#fff"
                            fontSize={13}
                            angle={-90}
                            dx={4}
                            offset={18}
                            formatter={(value: number) =>
                              value.toLocaleString()
                            }
                          />
                        </Bar>

                        {/* <Line
                          style={{ transform: "translateX(0.7rem)" }}
                          type="linear"
                          dataKey="bestLine"
                          fill="#F1E189"
                          stroke="#F1E189"
                          strokeWidth={2}
                          activeDot={false}
                          dot={<CustomBestLineDot />}
                        /> */}
                        {/* <Line
                        type="linear"
                        dataKey="best"
                        fill="#F1E189"
                        stroke="#F1E189"
                        strokeWidth={2}
                        activeDot={false}
                        dot={<CustomBestLineDot />}
                      /> */}

                        {/* <Line
                        type="linear"
                        dataKey="best"
                        fill="#F1E189"
                        stroke="#F1E189"
                        strokeWidth={2}
                        dot={<CustomDot />}
                        activeDot={false}
                      /> */}
                        <Line
                          style={{ transform: "translateX(0.7rem)" }}
                          type="linear"
                          dataKey="converted"
                          stroke="#F1BFC0"
                          strokeWidth={2}
                          dot={<CustomDot />}
                          activeDot={false}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </>
                ) : (
                  <Box
                    sx={{
                      padding: "1rem",
                      height: `${chartHeight}px`,
                      display: "flex"
                    }}
                  >
                    <Typography sx={{ margin: "auto", textAlign: "center" }}>
                      No data available
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
            <Box
              sx={{
                position: "absolute",
                display: { sm: "none", xs: "block" },
                bottom: "0",
                left: "0.5rem",
                width: "100%",
                height: "0.25rem",
                borderRadius: "0.5rem",
                backgroundColor: "#E0E0E0" // gray track
              }}
            >
              <Box
                sx={{
                  backgroundColor: "#E77A50",
                  borderRadius: "4px",
                  height: "100%",
                  transform: `translateX(${scrollThumbLeft}px)`,
                  transition: "transform 0.1s",
                  width: `${scrollThumbWidth}px`
                }}
              />
            </Box>
          </Box>
          <Box sx={{ paddingLeft: "0.5rem", display: { sm: "none" } }}>
            <Legend />
          </Box>
        </NoSsr>
      </CardContent>
    </Card>
  );
}

function Legend() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "0.3rem",
        mt: 1,
        paddingRight: "0.5rem"
      }}
    >
      {[
        { name: "Pickup Received", color: "#70CDD5" },
        { name: "Pickup Converted", color: "#F0BEBF" },
        { name: "Best in class for that Month", color: "#F1E189" }
      ].map(item => (
        <Box
          key={item.name}
          sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
        >
          <Box
            sx={{
              width: "0.625rem",
              height: "0.625rem",
              backgroundColor: item.color,
              borderRadius: "50%"
            }}
          />
          <Typography
            sx={{
              fontSize: isSmallScreen ? "0.6rem" : "10px",
              fontWeight: 400,
              fontFamily: `${globalFonts.poppins} !important`
            }}
          >
            {item.name}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

function TooltipContent({ active, payload }) {
  if (!active || !payload) return null;

  return (
    <Paper sx={{ padding: "8px", border: "1px solid #e0e0e0" }}>
      {payload.slice(0, -1).map(entry => {
        // Check if this is the "best" line (by dataKey)
        // const isBest = entry.dataKey === "best";
        const value = entry.value;

        return (
          <Box
            key={entry.name}
            sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <Box
              sx={{
                width: "0.5rem",
                height: "0.5rem",
                backgroundColor: entry.fill,
                borderRadius: "2px"
              }}
            />
            <Typography>
              {entry.name}: {value}
            </Typography>
          </Box>
        );
      })}
    </Paper>
  );
}
