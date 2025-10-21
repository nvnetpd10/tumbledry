import React, { FC, useMemo, useState } from "react";
import {
  Box,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  Switch,
  Paper
} from "@mui/material";
import moment from "moment";
import { Info, Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { makeStyles, useTheme } from "@material-ui/core";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import useUser from "@saleor/hooks/useUser.ts";
import GraphSkeletonLoader from "./GraphSkeletonLoader.tsx";
import {
  useBestInClassArpuQuery,
  useBestInClassCustomerCountQuery,
  useBestInClassRevenueQuery,
  useCustomerCountQuery,
  useCustomerRepeatTrendQuery,
  useOverallRevenueQuery,
  useOverallArpuQuery,
  useOverallQualityOfBusinessQuery,
  useOverallQualityOfBusinessBICQuery,
  useDashboardOtherQuery,
  useDashboardOpportunitiesQuery,
  useDashboardClothesMovementQuery,
  useMonthlyArpuQuery
} from "./queries";
import DashboardDataTable from "../components/DashboardDataTable";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import {
  chemicalsColumn,
  clothesMovementColumn,
  clothesMovementRowData,
  complaintsOrdersCallCenterColumnHeader,
  complaintsOrdersCallCenterRowData,
  digitalConversionColumn,
  digitalConversionRowData,
  keyPackagingColumn,
  oppurtunityLast6MonthColumn,
  oppurtunityLast6MonthRowData,
  oppurtunityTable2Column,
  oppurtunityTable2RowData,
  oppurtunityTable3Column,
  oppurtunityTable3RowData,
  packageBalanceGreaterColumnHeader,
  packageBalanceGreaterRowData,
  packageBalanceLowColumnHeader,
  packageBalanceLowRowData,
  pickupDeliveryColumn,
  pickupDeliveryRowData,
  repeatTrendsColumnRowData,
  undeliveredColumn,
  undeliveredRowData,
  chemicalChartData,
  revenueRowDefinitions,
  revenueListItem,
  avgBillListItem,
  customerRowDefinitions,
  arpuRowDefinitions,
  packagingChartData,
  chartConfigs3,
  chartConfigs4,
  chartConfigs5,
  chemicalListItem,
  packagingListItem,
  trendChartConfig,
  trendLegend,
  trendPieChartConfig,
  othersRowDefinitions,
  opportunityRowDefinitions,
  customerChartConfig,
  customerCountListItem,
  otherChartConfig,
  otherChartData,
  otherChartSignificance,
  clothesMovementChartData,
  clothesMovementChartConfig,
  clothMovementChartSignificance,
  uniqueCustomerChartData,
  uniqueCustomerConfig,
  uniqueCustomerLegend
} from "../data.js";
import DashboardDataTableNew from "../components/DashboardDataTableNew";
import {
  useExportCustomerCountAnalyticsMutation,
  useExportQualityOfBusinessAnalytics,
  useExportRepeatTrendsAnalyticsMutation,
  useExportRevenueAnalytics,
  useExportOpportunitiesAnalytics,
  useExportOtherAnalytics,
  useExportClothesMovementMutation,
  useExportArpuOrderMutation
} from "./mutations";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import { AnalyticServicesEnum } from "@saleor/types/globalTypes";
import GraphContainer from "../components/GraphContainer";
import { globalFonts } from "@saleor/theme.ts";
import ConditionalRenderer from "../components/ConditionalRenderer";
import { formatMonthYear } from "../../utils/dateFormat.ts";

const formatBestInClassLabel = label => {
  if (!label || typeof label !== "string") return label;

  const bestInClassRegex = /Best in class\s+([A-Za-z]{3}),?\s+(\d{2})/i;
  const match = label.match(bestInClassRegex);

  if (match) {
    const month = match[1]; // e.g., "Jul"
    const year = match[2]; // e.g., "25"
    return `Best in class (${month}'${year})`;
  }

  return label;
};

const formatBestInClassData = data => {
  if (!data || typeof data !== "object") return data;

  const formattedData = { ...data };

  Object.keys(formattedData).forEach(key => {
    if (
      typeof formattedData[key] === "string" &&
      formattedData[key].includes("Best in class")
    ) {
      formattedData[key] = formatBestInClassLabel(formattedData[key]);
    }
  });

  return formattedData;
};

export enum serviceType {
  DRY_CLEANING = "DRY_CLEANING",
  SHOES = "SHOES",
  LAUNDRY = "LAUNDRY"
}

const valueCreationColumn = [
  <Stack direction="row" spacing={1} alignItems="center">
    {" "}
  </Stack>,
  "Jan'24",
  "Feb'24",
  "Mar'24",
  "Apr'24",
  "May'24",
  "Jun'24",
  "Jul'24",
  "Aug'24",
  "Sep'24",
  "Oct'24",
  "Nov'24",
  "Dec'24"
];

const valueCreationRowData = [
  {
    name: "Pick Ups given thru Digital (Attach best in class conversion)",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Digital Customers Given",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "ARPU Of Digital Customer given in the month",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Digital Revenue for the month for lifeltime digital customers",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Digital Rev as % of Total Rev",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Google Listing Views",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Call center Calls Handled",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "App subscribers in the territory",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Walk ins generated thru digital",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Whats App Chatbot interactions",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "TM Visit Mandays",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Manpower Provided From Academy",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Training & Certification",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Tickets Resolved",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "AMC/PMC on time",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Consummables ordered vs saving wrt market price",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "New Creatives Added in 'DesignwithTumbledry'",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Royalty settlement timely",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "New Technology added in system - order mgmt, creative, Fss etc",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "New Chemicals / Tutorials / Videos released",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Store Master",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Count of Invoice generated for Royalty or Consummable",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  },
  {
    name: "Manhours given to FO (TSM + RSM)",
    values: [30, 20, 10, 10, 10, 30, 50, 60, 10, 240, 480, 260]
  }
];

const chemicalsRowData = [
  {
    name: "Chemical 1",
    unit: "lit",
    values: Array(7).fill("100")
  },
  {
    name: "Chemical 2",
    unit: "lit",
    values: Array(7).fill("100")
  },
  {
    name: "Chemical 3",
    unit: "lit",
    values: Array(7).fill("100")
  },
  {
    name: "Chemical 4",
    unit: "lit",
    values: Array(7).fill("100")
  },
  {
    name: "Chemical 5",
    unit: "lit",
    values: Array(7).fill("100")
  },
  {
    name: (
      <Typography
        sx={{
          fontSize: "13px",
          fontWeight: 500,
          fontFamily: `${globalFonts.poppins} !important`
        }}
      >
        Tot. of Chemical
      </Typography>
    ),
    unit: "₹",
    values: Array(7).fill("₹100")
  },

  {
    name: (
      <Typography
        sx={{
          fontSize: "13px",
          fontWeight: 500,
          fontFamily: `${globalFonts.poppins} !important`
        }}
      >
        % of Revenue
      </Typography>
    ),
    unit: "%",
    values: Array(7).fill("0.37%")
  }
];

const useStyle = makeStyles(
  () => ({
    exportButton: {
      fontSize: "11.84px !important",
      fontWeight: "500",
      height: "40px   !important",
      width: "100px  !important",
      background: "#fff  !important",
      border: "2px solid #8A8A8A  !important",
      borderRadius: "0.7rem  !important",
      color: "rgba(0, 0, 0, 1) !important",
      "&:hover": {
        backgroundColor: "#f0f0f0  !important",
        border: "1px solid #8A8A8A  !important"
      }
    },

    monthFilter: {
      "& .MuiTypography-root": {
        color: "rgba(0, 0, 0, 1) !important",
        fontSize: "11.84px !important",
        fontWeight: 500,
        marginTop: "2px !important",
        width: "fit-content !important",
        fontFamily: "Poppins, sans-serif !important"
      },
      "& .MuiOutlinedInput-notchedOutline": {
        border: "2px solid rgba(0, 0, 0, 1) !important",
        borderRadius: "0.7rem !important"
      },
      "& .MuiOutlinedInput-input": {
        padding: "8px 40px 8px 14px !important" // 👈 extra right padding
      },
      "& .MuiSelect-icon": {
        right: "12px !important" // 👈 move dropdown icon a bit
      }
    },

    tooltipStyling: {
      backgroundColor: "#FFBFA6 !important",
      color: "black !important",
      fontSize: "14px !important",
      width: "auto !important",
      maxWidth: "none !important",
      fontFamily: "poppins",
      height: "40px !important",
      display: "flex",
      alignItems: "center",
      whiteSpace: "nowrap",
      "& .MuiTooltip-arrow": {
        color: "#FFBFA6 !important"
      }
    },
    exportButtonStyle: {
      fontSize: "11.84px !important",
      fontWeight: "500",
      height: "40px !important",
      width: "100px !important",
      fontFamily: "poppins",
      background: "#fff !important",
      border: "2px solid #8A8A8A !important",
      borderRadius: "0.7rem !important",
      color: "rgba(0, 0, 0, 1) !important",
      "&:hover": {
        backgroundColor: "#f0f0f0 !important",
        border: "1px solid #8A8A8A !important"
      }
    },
    mainContainer: {
      backgroundColor: "white !important",
      borderRadius: "1rem !important",
      padding: "12px 10px !important",
      border: "2px solid rgb(242, 240, 240) !important"
      // boxShadow: "0px 0px 4px 2px rgba(150, 147, 147, 0.08) !important"
    },
    customSelect: {
      width: "15rem !important",
      "& .MuiSelect-select": {
        fontSize: "0.917rem !important",
        padding: "0.5rem 1rem !important",
        borderRadius: "0.7rem !important",
        color: "rgba(0, 0, 0, 1) !important"
      },
      "& .MuiOutlinedInput-notchedOutline": {
        border: "2px solid rgba(0, 0, 0, 1) !important"
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "rgba(0, 0, 0, 1) !important"
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "rgba(0, 0, 0, 1) !important"
      }
    },
    pieContainer: {
      display: "grid !important",
      gridTemplateColumns: "repeat(4, 1fr) !important",
      gap: 0,
      justifyItems: "center",
      overflowX: "auto",
      overflowY: "hidden"
    }
  }),
  {
    name: "DashboardContent"
  }
);

const Dashboard: FC<{}> = () => {
  const notify = useNotifier();
  const classes = useStyle({});
  const theme = useTheme();
  const intl = useIntl();
  const { store } = useUser();
  const label = { inputProps: { "aria-label": "Switch demo" } };
  const [toggled, setToggled] = useState<boolean>(false);
  const [maxY, setMaxY] = useState({
    revenue: 0,
    avgBillValue: 0,
    repeatTrends: 0,
    customerCount: 0,
    chemicalValue: 25000
  });
  // const [chartData, setChartData] = useState<any[]>([]);
  const [revenueGraphFilter, setRevenueGraphFilter] = useState<string[]>([
    "totalRevenue",
    "newCustomerRevenue",
    "existingCustomerRevenue"
  ]);

  const [trendMonthFilter, setTrendMonthFilter] = useState<string>("");

  const [exportIds, setExportIds] = useState({
    revenue: "",
    customerCount: "",
    arpu: "",
    repeatTrends: "",
    repeatTrendsDC: "",
    repeatTrendsLaundry: "",
    repeatTrendsShoes: "",
    qualityOfBusiness: "",
    opportunities: "",
    other: "",
    clothesMovement: ""
  });

  const handleChange = event => {
    setToggled(event.target.checked);
  };

  const filterOptions = [
    { key: "Last 6 months", value: "PAST_6_MONTH" },
    { key: "Last 12 months", value: "PAST_12_MONTH" },
    { key: "Last 24 months", value: "PAST_24_MONTH" }
  ];

  const [filterObject, setFilterObject] = useState({
    revenueFilter: "PAST_12_MONTH",
    customerCountFilter: "PAST_12_MONTH",
    arpuFilter: "PAST_12_MONTH",
    customerRepeatFilter: "PAST_12_MONTH",
    customerRepeatFilterDc: "PAST_12_MONTH",
    customerRepeatFilterLaundry: "PAST_12_MONTH",
    customerRepeatFilterShoes: "PAST_12_MONTH",
    qualityOfBusinessFilter: "PAST_12_MONTH",
    qualityOfBusinessDCFilter: "PAST_12_MONTH",
    qualityOfBusinessLaundryFilter: "PAST_12_MONTH",
    qualityOfBusinessShoesFilter: "PAST_12_MONTH"
  });

  const [pendingRevenueFilter, setPendingRevenueFilter] = useState(
    filterObject.revenueFilter
  );

  const selectedDurationLabel = useMemo(() => {
    const found = filterOptions.find(
      o => o.value === filterObject.revenueFilter
    );
    return found ? found.key : "24 months";
  }, [filterObject.revenueFilter]);

  const {
    data: overallRevenueData,
    loading: overallRevenueLoading
  } = useOverallRevenueQuery({
    displayLoader: true,
    variables: {
      periodType: filterObject.revenueFilter,
      clientId: store?.id
    }
  });

  const currentMonthYear = moment().format("MMM'YY");

  const {
    data: bestInClassRevenueData,
    loading: bestInClassRevenueLoading
  } = useBestInClassRevenueQuery({
    displayLoader: true,
    variables: {
      clientId: store?.id
    }
  });

  const {
    data: customerCount,
    loading: customerCountLoading
  } = useCustomerCountQuery({
    displayLoader: true,
    variables: {
      periodType: filterObject.customerCountFilter,
      clientId: store?.id
    }
  });

  const {
    data: bestInClassCustomerCount,
    loading: bestInClassCustomerCountLoading
  } = useBestInClassCustomerCountQuery({
    displayLoader: true,
    variables: {
      clientId: store?.id
    }
  });

  const {
    data: overallArpuData,
    loading: overallArpuLoading
  } = useOverallArpuQuery({
    displayLoader: true,
    variables: {
      periodType: filterObject.arpuFilter,
      clientId: store?.id
    }
  });

  const {
    data: bestInClassArpuData,
    loading: bestInClassArpuLoading
  } = useBestInClassArpuQuery({
    displayLoader: true,
    variables: {
      clientId: store?.id
    }
  });

  const {
    data: customerRepeatTrendData,
    loading: customerRepeatTrendDataLoading
  } = useCustomerRepeatTrendQuery({
    displayLoader: true,
    variables: {
      periodType: filterObject.customerRepeatFilter,
      clientId: store?.id
    }
  });
  const {
    data: customerRepeatTrendDCData,
    loading: customerRepeatTrendDCDataLoading
  } = useCustomerRepeatTrendQuery({
    displayLoader: true,
    variables: {
      periodType: toggled
        ? filterObject.customerRepeatFilter
        : filterObject.customerRepeatFilterDc,
      clientId: store?.id,
      serviceType: AnalyticServicesEnum.DRY_CLEANING
    }
  });
  const {
    data: customerRepeatTrendLaundryData,
    loading: customerRepeatTrendLaundryDataLoading
  } = useCustomerRepeatTrendQuery({
    displayLoader: true,
    variables: {
      periodType: toggled
        ? filterObject.customerRepeatFilter
        : filterObject.customerRepeatFilterLaundry,
      clientId: store?.id,
      serviceType: AnalyticServicesEnum.LAUNDRY
    }
  });
  const {
    data: customerRepeatTrendShoesData,
    loading: customerRepeatTrendShoesDataLoading
  } = useCustomerRepeatTrendQuery({
    displayLoader: true,
    variables: {
      periodType: toggled
        ? filterObject.customerRepeatFilter
        : filterObject.customerRepeatFilterShoes,
      clientId: store?.id,
      serviceType: AnalyticServicesEnum.SHOES
    }
  });

  const {
    data: overallQualityOfBusinessData,
    loading: overallQualityOfBusinessLoading
  } = useOverallQualityOfBusinessQuery({
    displayLoader: true,
    variables: {
      periodType: filterObject.qualityOfBusinessFilter,
      clientId: store?.id
    }
  });

  const {
    data: overallQualityOfBusinessBICData,
    loading: overallQualityOfBusinessBICLoading
  } = useOverallQualityOfBusinessBICQuery({
    displayLoader: true,
    variables: {
      periodType: filterObject.qualityOfBusinessDCFilter,
      clientId: store?.id,
      serviceType: AnalyticServicesEnum.DRY_CLEANING
    }
  });

  const {
    data: dashboardOpportunitiesQueryData,
    loading: dashboardOppurtunitiesLoading
  } = useDashboardOpportunitiesQuery({
    displayLoader: true,
    variables: {
      periodType: filterObject.qualityOfBusinessLaundryFilter,
      clientId: store?.id,
      serviceType: AnalyticServicesEnum.LAUNDRY
    }
  });

  const opportunitiesData =
    dashboardOpportunitiesQueryData?.dashboardOpportunities?.slice(0, -1) || [];
  const opportunitiesBICData =
    dashboardOpportunitiesQueryData?.dashboardOpportunities?.[
      dashboardOpportunitiesQueryData?.dashboardOpportunities.length - 1
    ] || {};

  const enrichedTableData = opportunitiesData?.map(item => {
    const obj: any = { revenueMonth: item.monthYear };
    opportunityRowDefinitions.forEach(def => {
      obj[def.key] = {
        amount: item[def.key],
        percent: item[def.percentKey]
      };
    });
    return obj;
  });

  const {
    data: dashboardOtherQueryData,
    loading: dashabordOtherQueryLoading
  } = useDashboardOtherQuery({
    displayLoader: true,
    variables: {
      periodType: filterObject.qualityOfBusinessShoesFilter,
      clientId: store?.id,
      serviceType: AnalyticServicesEnum.SHOES
    }
  });
  const {
    data: dashboardClothesMovementData,
    loading: dashboardClothesMovementLoading
  } = useDashboardClothesMovementQuery({
    displayLoader: true,
    variables: {
      clientId: store?.id
    }
  });
  const rawData = dashboardClothesMovementData?.dashboardClothesMovement ?? [];

  // Step 1: Check if any AVG row is present
  const avgRow = rawData.find(item => item.dayMonth.includes("AVG"));
  const dayData = rawData.filter(item => !item.dayMonth.includes("AVG"));

  // Step 2: Create header
  const clothesMovementColumn = [
    "",
    ...dayData.map(item => item.dayMonth),
    avgRow ? avgRow.dayMonth.trim() : "AVG"
  ];

  // Step 3: Build rows
  const clothesInValues = [
    ...dayData.map(item => item.clothesIn),
    avgRow?.clothesIn ?? 0
  ];
  const clothesReadyValues = [
    ...dayData.map(item => item.clothesReady),
    avgRow?.clothesReady ?? 0
  ];
  const pendencyClothesValues = [
    ...dayData.map(item => item.pendencyClothes),
    avgRow?.pendencyClothes ?? 0
  ];
  const deliveredValues = [
    ...dayData.map(item => item.Delivered),
    avgRow?.Delivered ?? 0
  ];

  const {
    data: monthlyArpuData,
    loading: monthlyArpuLoading
  } = useMonthlyArpuQuery({
    displayLoader: true,
    variables: {
      periodType: filterObject.arpuFilter,
      clientId: store?.id
    }
  });

  const dashboardOtherData = dashboardOtherQueryData?.dashboardOther?.slice(
    0,
    -1
  );
  const dashboardOtherBICData =
    dashboardOtherQueryData?.dashboardOther?.[
      dashboardOtherQueryData.dashboardOther.length - 1
    ];

  const [
    exportCustomerCount,
    { loading: exportCustomerCountLoading }
  ] = useExportCustomerCountAnalyticsMutation({
    onCompleted: data => {
      if (data?.exportCustomerCountAnalytic?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              data?.exportCustomerCountAnalytic?.exportErrors[0].message,
            description: "export customer count error",
            id: "export_customer_count_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          customerCount: data.exportCustomerCountAnalytic.exportFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard customer count success",
            id: "dashboard_customer_count_success"
          })
        });
      }
    }
  });

  const [
    exportRevenueCount,
    { loading: exportRevenueCountLoading }
  ] = useExportRevenueAnalytics({
    onCompleted: data => {
      if (data?.exportDashboardRevenue?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              data?.exportDashboardRevenue?.exportErrors[0].message,
            description: "export revenue count error",
            id: "export_revenue_count_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          revenue: data.exportDashboardRevenue.exportDashboardRevenueFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard revenue count success",
            id: "dashboard_revenue_count_success"
          })
        });
      }
    }
  });

  const [
    exportQualityofBusinessCount,
    { loading: exportQualityofBusinessLoading }
  ] = useExportQualityOfBusinessAnalytics({
    onCompleted: data => {
      if (data?.exportQualityOfBusiness?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              data?.exportQualityOfBusiness?.exportErrors[0].message,
            description: "export qualityOfBusiness count error",
            id: "export_qualityOfBusiness_count_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          qualityOfBusiness:
            data.exportQualityOfBusiness.exportQualityOfBusinessFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard qualityOfBusiness count success",
            id: "dashboard_qualityOfBusiness_count_success"
          })
        });
      }
    }
  });

  const handleRepeatTrendsExport = async (serviceType?: string) => {
    try {
      if (serviceType === serviceType.DRY_CLEANING) {
        await exportRepeatTrendsDC({
          variables: {
            input: {
              periodType: filterObject?.customerRepeatFilterDc,
              clientId: store?.id,
              fileType: "CSV",
              serviceType
            }
          }
        });
      } else if (serviceType === serviceType.LAUNDRY) {
        await exportRepeatTrendsLaundry({
          variables: {
            input: {
              periodType: filterObject?.customerRepeatFilterLaundry,
              clientId: store?.id,
              fileType: "CSV",
              serviceType
            }
          }
        });
      } else if (serviceType === serviceType.SHOES) {
        await exportRepeatTrendsShoes({
          variables: {
            input: {
              periodType: filterObject?.customerRepeatFilterShoes,
              clientId: store?.id,
              fileType: "CSV",
              serviceType
            }
          }
        });
      } else {
        await exportRepeatTrendsOverall({
          variables: {
            input: {
              periodType: filterObject?.customerRepeatFilter,
              clientId: store?.id,
              fileType: "CSV"
            }
          }
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const [
    exportRepeatTrendsOverall,
    { loading: exportRepeatTrendsOverallLoading }
  ] = useExportRepeatTrendsAnalyticsMutation({
    onCompleted: data => {
      if (data?.exportRepeatTrendsAnalytic?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              data?.exportRepeatTrendsAnalytic?.exportErrors[0].message,
            description: "export repeat trends error",
            id: "export_repeat_trends_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          repeatTrends:
            data.exportRepeatTrendsAnalytic.exportRepeatTrendFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard repeat trends request sent",
            id: "dashboard_repeat_trends_success"
          })
        });
      }
    }
  });

  const [
    exportRepeatTrendsDC,
    { loading: exportRepeatTrendsDCLoading }
  ] = useExportRepeatTrendsAnalyticsMutation({
    onCompleted: data => {
      if (data?.exportRepeatTrendsAnalytic?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              data?.exportRepeatTrendsAnalytic?.exportErrors[0].message,
            description: "export repeat trends DC error",
            id: "export_repeat_trends_dc_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          repeatTrendsDC:
            data.exportRepeatTrendsAnalytic.exportRepeatTrendFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard repeat trends DC request sent",
            id: "dashboard_repeat_trends_dc_success"
          })
        });
      }
    }
  });

  const [
    exportRepeatTrendsLaundry,
    { loading: exportRepeatTrendsLaundryLoading }
  ] = useExportRepeatTrendsAnalyticsMutation({
    onCompleted: data => {
      if (data?.exportRepeatTrendsAnalytic?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              data?.exportRepeatTrendsAnalytic?.exportErrors[0].message,
            description: "export repeat trends Laundry error",
            id: "export_repeat_trends_laundry_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          repeatTrendsLaundry:
            data.exportRepeatTrendsAnalytic.exportRepeatTrendFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard repeat trends Laundry request sent",
            id: "dashboard_repeat_trends_laundry_success"
          })
        });
      }
    }
  });

  const [
    exportRepeatTrendsShoes,
    { loading: exportRepeatTrendsShoesLoading }
  ] = useExportRepeatTrendsAnalyticsMutation({
    onCompleted: data => {
      if (data?.exportRepeatTrendsAnalytic?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              data?.exportRepeatTrendsAnalytic?.exportErrors[0].message,
            description: "export repeat trends Shoes error",
            id: "export_repeat_trends_shoes_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          repeatTrendsShoes:
            data.exportRepeatTrendsAnalytic.exportRepeatTrendFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard repeat trends Shoes request sent",
            id: "dashboard_repeat_trends_shoes_success"
          })
        });
      }
    }
  });

  const [
    exportClothesMovement,
    { loading: exportClothesMovementLoading }
  ] = useExportClothesMovementMutation({
    onCompleted: data => {
      if (data?.exportClothesMovement?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              data?.exportClothesMovement?.exportErrors[0].message,
            description: "export clothes movement error",
            id: "export_clothes_movement_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          clothesMovement:
            data.exportClothesMovement.exportDashboardClothesMovementFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard clothes movement request sent",
            id: "dashboard_clothes_movement_success"
          })
        });
      }
    }
  });

  const [
    exportArpuOrder,
    { loading: exportArpuOrderLoading }
  ] = useExportArpuOrderMutation({
    onCompleted: data => {
      if (data?.exportArpuOrder?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: data?.exportArpuOrder?.exportErrors[0].message,
            description: "export arpu order error",
            id: "export_arpu_order_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          arpu: data.exportArpuOrder.exportArpuOrderFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard arpu order request sent",
            id: "dashboard_arpu_order_success"
          })
        });
      }
    }
  });

  const typographyStyle = {
    fontSize: "14px",
    fontWeight: 500,
    fontFamily: `${globalFonts.poppins} !important`
  };

  const chemicalsRowData = [
    {
      name: <Typography sx={typographyStyle}>Chemical 1</Typography>,
      unit: "lit",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Chemical 2</Typography>,
      unit: "lit",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Chemical 3</Typography>,
      unit: "lit",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Chemical 4</Typography>,
      unit: "lit",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Chemical 5</Typography>,
      unit: "lit",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Tot. of Chemical</Typography>,
      unit: "₹",
      values: Array(7).fill("₹100")
    },
    {
      name: <Typography sx={typographyStyle}>% of Revenue</Typography>,
      unit: "%",
      values: Array(7).fill("0.37%")
    }
  ];

  const keyPackagingRowData = [
    {
      name: <Typography sx={typographyStyle}>Packaging 1</Typography>,
      unit: "kg",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Packaging 2</Typography>,
      unit: "kg",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Packaging 3</Typography>,
      unit: "kg",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Packaging 4</Typography>,
      unit: "kg",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Packaging 5</Typography>,
      unit: "kg",
      values: Array(7).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Tot. of Packaging</Typography>,
      unit: "₹",
      values: Array(7).fill("₹100")
    },
    {
      name: <Typography sx={typographyStyle}>% of Revenue</Typography>,
      unit: "%",
      values: Array(7).fill("0.37%")
    }
  ];

  const clothesMovementRowData = [
    {
      name: <Typography sx={typographyStyle}>Clothes In</Typography>,
      values: clothesInValues
    },
    {
      name: <Typography sx={typographyStyle}>Clothes Ready</Typography>,
      values: clothesReadyValues
    },
    {
      name: <Typography sx={typographyStyle}>Pendency Clothes</Typography>,
      values: pendencyClothesValues
    },
    {
      name: <Typography sx={typographyStyle}>Delivered</Typography>,
      values: deliveredValues
    }
  ];

  const oppurtunityTable2RowData = [
    {
      name: <Typography sx={typographyStyle}>Blanket/Quilt</Typography>,
      values: Array(9).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Curtains</Typography>,
      values: Array(9).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Coat</Typography>,
      values: Array(9).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Jacket</Typography>,
      values: Array(9).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Lehenga</Typography>,
      values: Array(9).fill("100")
    },
    {
      name: <Typography sx={typographyStyle}>Carpet</Typography>,
      values: Array(9).fill("100")
    },
    {
      name: (
        <Typography sx={typographyStyle}>
          Heavy Saree/Very Heavy Saree
        </Typography>
      ),
      values: Array(9).fill("100")
    }
  ];

  const arpuRowDefinitions = [
    {
      label: <Typography sx={typographyStyle}>Overall </Typography>,
      key: "totalRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>New Customer</Typography>,
      key: "newCustomerRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Existing Customer</Typography>,
      key: "existingCustomerRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Offline</Typography>,
      key: "offlineCustomerRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Online</Typography>,
      key: "onlineCustomerRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Package Customer</Typography>,
      key: "packageOrderRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Non Package Customer</Typography>,
      key: "nonPackageOrderRevenue"
    }
  ];

  const revenueRowDefinitions = [
    {
      label: (
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 700,
            fontFamily: `${globalFonts.poppins} !important`
          }}
        >
          Overall
        </Typography>
      ),
      key: "totalRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>New Customer</Typography>,
      key: "newCustomerRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Existing Customer</Typography>,
      key: "existingCustomerRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Offline</Typography>,
      key: "offlineCustomerRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Online</Typography>,
      key: "onlineCustomerRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>W + F</Typography>,
      key: "washFoldRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>W + I</Typography>,
      key: "washIronRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>CL</Typography>,
      key: "cleaningRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Shoes</Typography>,
      key: "shoesRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Carpets</Typography>,
      key: "carpetRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Curtains</Typography>,
      key: "curtainRevenue"
    },
    {
      label: <Typography sx={typographyStyle}>Steam Iron</Typography>,
      key: "steamIronRevenue"
    }
  ];

  const customerRowDefinitions = [
    {
      label: (
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 700,
            fontFamily: `${globalFonts.poppins} !important`
          }}
        >
          Total Customer
        </Typography>
      ),
      key: "totalCount"
    },
    {
      label: <Typography sx={typographyStyle}>New Customer</Typography>,
      key: "newCustomerCount"
    },
    {
      label: <Typography sx={typographyStyle}>Existing Customer</Typography>,
      key: "existingCustomerCount"
    }
  ];

  const qualityOfBusinessDefinitions = [
    {
      label: (
        <Typography sx={typographyStyle}>
          No. of Customers with Package balance greater than ₹ 500
        </Typography>
      ),
      key: "customersPackageBalanceGt500"
    },
    {
      label: (
        <Typography sx={typographyStyle}>
          Order of Package customer %
        </Typography>
      ),
      key: "packageCustomerPercentage"
    },
    {
      label: (
        <Typography sx={typographyStyle}>
          Package balance low (not renewed) customer ordered on rack rate
        </Typography>
      ),
      key: "packageBalanceLow"
    },
    {
      label: <Typography sx={typographyStyle}>Total complaints</Typography>,
      key: "totalComplaintsCount"
    },
    {
      label: <Typography sx={typographyStyle}>Total Orders</Typography>,
      key: "totalOrder"
    },
    {
      label: (
        <Typography sx={typographyStyle}>Call center complaints %</Typography>
      ),
      key: "callCenterComplaintsPercentage"
    },
    {
      label: <Typography sx={typographyStyle}>Pick up on time</Typography>,
      key: "pickupOnTime"
    },
    {
      label: <Typography sx={typographyStyle}>Delivery on time</Typography>,
      key: "deliveryOnTime"
    },
    {
      label: (
        <Typography sx={typographyStyle}>
          Digital Conversion % (for new customers)
        </Typography>
      ),
      key: "digitalConversionPercentage"
    },
    {
      label: (
        <Typography sx={typographyStyle}>
          Greater than 10 days undelivered
        </Typography>
      ),
      key: "pickupOnTime"
    }
  ];

  const filterItems = React.useMemo(
    () =>
      filterOptions.reduce<Record<string, string>>((acc, o) => {
        acc[o.key] = o.value;
        return acc;
      }, {}),
    [filterOptions]
  );

  const handleCustomerCountExport = () => {
    exportCustomerCount({
      variables: {
        input: {
          periodType: filterObject?.customerCountFilter,
          clientId: store?.id,
          fileType: "CSV"
        }
      }
    });
  };
  const handleClothesMovementExportClick = () => {
    exportClothesMovement({
      variables: {
        input: {
          clientId: store?.id,
          fileType: "CSV"
        }
      }
    });
  };

  const handleArpuOrderExport = () => {
    exportArpuOrder({
      variables: {
        input: {
          periodType: filterObject?.arpuFilter,
          clientId: store?.id,
          fileType: "CSV"
        }
      }
    });
  };

  const handleRevenueCountExport = () => {
    exportRevenueCount({
      variables: {
        input: {
          periodType: filterObject?.revenueFilter,
          clientId: store?.id,
          fileType: "CSV"
        }
      }
    });
  };

  const handleQualityOfBusinessCountExport = () => {
    exportQualityofBusinessCount({
      variables: {
        input: {
          periodType: filterObject?.qualityOfBusinessFilter,
          clientId: store?.id,
          fileType: "CSV"
        }
      }
    });
  };

  const [
    exportOpportunitiesAnalytics,
    { loading: exportOpportunitiesAnalyticsLoading }
  ] = useExportOpportunitiesAnalytics({
    onCompleted: data => {
      if (data?.exportOpportunitiesAnalytic?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              data?.exportOpportunitiesAnalytic?.exportErrors[0].message,
            description: "export OpportunitiesAnalytic count error",
            id: "export_OpportunitiesAnalytic_count_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          opportunities:
            data?.exportOpportunitiesAnalytic?.exportOpportunitiesFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard OpportunitiesAnalytic count success",
            id: "dashboard_OpportunitiesAnalytic_count_success"
          })
        });
      }
    }
  });

  const handleOpportunitiesAnalyticsExport = () => {
    exportOpportunitiesAnalytics({
      variables: {
        input: {
          clientId: store?.id,
          fileType: "CSV"
        }
      }
    });
  };

  const [
    exportOtherAnalytics,
    { loading: exportOtherAnalyticsLoading }
  ] = useExportOtherAnalytics({
    onCompleted: data => {
      if (data?.exportOtherAnalytic?.exportErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: data?.exportOtherAnalytic?.exportErrors[0].message,
            description: "export other analytics error",
            id: "export_other_analytics_error"
          })
        });
      } else {
        setExportIds(prev => ({
          ...prev,
          other: data?.exportOtherAnalytic?.exportOtherFile?.id
        }));
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "dashboard exportOtherAnalytic success",
            id: "dashboard_exportOtherAnalytic_success"
          })
        });
      }
    }
  });

  const handleOtherAnalyticsExport = () => {
    exportOtherAnalytics({
      variables: {
        input: {
          clientId: store?.id,
          fileType: "CSV"
        }
      }
    });
  };

  const revenueHeading = (revenueFilter: string) => {
    if (revenueFilter === "PAST_24_MONTH") return "last 24 months";
    else if (revenueFilter === "PAST_12_MONTH") return "last 12 months";
    else return "last 6 months";
  };

  // Call the function with the current filter value
  const revenueHeadingText = revenueHeading(filterObject.revenueFilter);

  const overallRevenue = overallRevenueData?.overallRevenue || [];
  const bestInClassRevenue = bestInClassRevenueData?.bestInClass;

  const revenueChartData = useMemo(
    () =>
      overallRevenue.map(item => {
        const data: Record<string, any> = {
          name: formatMonthYear(item?.revenueMonth)
        };

        revenueGraphFilter.forEach(key => {
          data[key] = Number(item[key]);
        });

        return data;
      }),
    [overallRevenue, revenueGraphFilter]
  );

  const overallArpu = overallArpuData?.monthlyArpu || [];

  const avgBillChartData = useMemo(
    () =>
      overallArpu.map(item => ({
        name: formatMonthYear(item.revenueMonth),
        totalRevenue: Number(item.totalRevenue),
        newCustomerRevenue: Number(item.newCustomerRevenue),
        existingCustomerRevenue: Number(item.existingCustomerRevenue),
        newCustomerPercentage: Number(item.newCustomerPercentage),
        existingCustomerPercentage: Number(item.existingCustomerPercentage)
      })),
    [overallArpu]
  );

  const chartConfigs = useMemo(
    () => [
      ...revenueGraphFilter.map(key => {
        const item = revenueListItem.find(i => i.value === key);
        return {
          type: "bar",
          dataKey: key,
          color: item?.color || "#70CED6"
        };
      }),
      {
        type: "line",
        dataKey: "bestInClass",
        color: "#E77A50"
      }
    ],
    [revenueGraphFilter]
  );

  // Prepare repeatTrendsBarData as a flat array, not a function
  const monthsSet = new Set<string>();
  (customerRepeatTrendData?.customerRepeatTrend || []).forEach(item =>
    monthsSet.add(item.revenueMonth)
  );
  (customerRepeatTrendDCData?.customerRepeatTrend || []).forEach(item =>
    monthsSet.add(item.revenueMonth)
  );
  (customerRepeatTrendLaundryData?.customerRepeatTrend || []).forEach(item =>
    monthsSet.add(item.revenueMonth)
  );
  (customerRepeatTrendShoesData?.customerRepeatTrend || []).forEach(item =>
    monthsSet.add(item.revenueMonth)
  );
  const months = Array.from(monthsSet);

  // Helper to find grandTotal for a month in a dataset
  const findGrandTotal = (arr: any[], month: string) =>
    arr?.find(item => item.revenueMonth === month)?.grandTotal ?? null;

  const repeatTrendsBarData = months.map(month => ({
    name: formatMonthYear(month),
    overall: findGrandTotal(
      customerRepeatTrendData?.customerRepeatTrend,
      month
    ),
    dc: findGrandTotal(customerRepeatTrendDCData?.customerRepeatTrend, month),
    laundry: findGrandTotal(
      customerRepeatTrendLaundryData?.customerRepeatTrend,
      month
    ),
    shoes: findGrandTotal(
      customerRepeatTrendShoesData?.customerRepeatTrend,
      month
    )
  }));

  // Pie data for "Repeat Trends" (overall)
  const repeatTrendsPieData = useMemo(() => {
    if (!trendMonthFilter) return [];
    const found = customerRepeatTrendData?.customerRepeatTrend?.find(
      item => formatMonthYear(item.revenueMonth) === trendMonthFilter
    );
    if (!found) return [];
    return [
      {
        name: "Unique Customers",
        value: found.newCustomer ?? 0,
        color: "#F37F49"
      },
      {
        name: "Repeat Customers",
        value: found.grandTotal ?? 0,
        color: "#24D2E3"
      }
    ];
  }, [trendMonthFilter, customerRepeatTrendData?.customerRepeatTrend]);

  // Pie data for "Repeat Trends for DC"
  const repeatTrendsPieDataDC = useMemo(() => {
    if (!trendMonthFilter) return [];
    const found = customerRepeatTrendDCData?.customerRepeatTrend?.find(
      item => formatMonthYear(item.revenueMonth) === trendMonthFilter
    );
    if (!found) return [];
    return [
      {
        name: "Unique Customers",
        value: found.newCustomer ?? 0,
        color: "#F37F49"
      },
      {
        name: "Repeat Customers",
        value: found.grandTotal ?? 0,
        color: "#24D2E3"
      }
    ];
  }, [trendMonthFilter, customerRepeatTrendDCData?.customerRepeatTrend]);

  // Pie data for "Repeat Trends for Laundry"
  const repeatTrendsPieDataLaundry = useMemo(() => {
    if (!trendMonthFilter) return [];
    const found = customerRepeatTrendLaundryData?.customerRepeatTrend?.find(
      item => formatMonthYear(item.revenueMonth) === trendMonthFilter
    );
    if (!found) return [];
    return [
      {
        name: "Unique Customers",
        value: found.newCustomer ?? 0,
        color: "#F37F49"
      },
      {
        name: "Repeat Customers",
        value: found.grandTotal ?? 0,
        color: "#24D2E3"
      }
    ];
  }, [trendMonthFilter, customerRepeatTrendLaundryData?.customerRepeatTrend]);

  // Pie data for "Repeat Trends for Shoes"
  const repeatTrendsPieDataShoes = useMemo(() => {
    if (!trendMonthFilter) return [];
    const found = customerRepeatTrendShoesData?.customerRepeatTrend?.find(
      item => formatMonthYear(item.revenueMonth) === trendMonthFilter
    );
    if (!found) return [];
    return [
      {
        name: "Unique Customers",
        value: found.newCustomer ?? 0,
        color: "#F37F49"
      },
      {
        name: "Repeat Customers",
        value: found.grandTotal ?? 0,
        color: "#24D2E3"
      }
    ];
  }, [trendMonthFilter, customerRepeatTrendShoesData?.customerRepeatTrend]);

  const tooltipContentTrend = repeatTrendsPieData.map((item, idx, arr) => ({
    name: idx === 0 ? item?.name : "Repeat %",
    value:
      idx === 0
        ? item.value
        : arr[0]?.value
        ? ((item.value / arr[0].value) * 100).toFixed(2)
        : "0%",
    color: idx === 0 ? "#E77A50" : "#24D2E3"
  }));

  const tooltipContentTrendDC = repeatTrendsPieDataDC.map((item, idx, arr) => ({
    name: idx === 0 ? item?.name : "Repeat %",
    value:
      idx === 0
        ? item.value
        : arr[0]?.value
        ? ((item.value / arr[0].value) * 100).toFixed(2)
        : "0%",
    color: idx === 0 ? "#E77A50" : "#24D2E3"
  }));

  const tooltipContentTrendLaundry = repeatTrendsPieDataLaundry.map(
    (item, idx, arr) => ({
      name: idx === 0 ? item?.name : "Repeat %",
      value:
        idx === 0
          ? item.value
          : arr[0]?.value
          ? ((item.value / arr[0].value) * 100).toFixed(2)
          : "0%",
      color: idx === 0 ? "#E77A50" : "#24D2E3"
    })
  );

  const tooltipContentTrendShoes = repeatTrendsPieDataShoes.map(
    (item, idx, arr) => ({
      name: idx === 0 ? item?.name : "Repeat %",
      value:
        idx === 0
          ? item.value
          : arr[0]?.value
          ? ((item.value / arr[0].value) * 100).toFixed(2)
          : "0%",
      color: idx === 0 ? "#E77A50" : "#24D2E3"
    })
  );

  const trendMonths =
    customerRepeatTrendData?.customerRepeatTrend.map(item =>
      formatMonthYear(item.revenueMonth)
    ) || [];

  React.useEffect(() => {
    const maxRevenue = overallRevenue?.reduce(
      (acc: number, item: { totalRevenue: number }) =>
        Math.max(acc, item.totalRevenue || 0),
      0
    );

    const maxAvgBill = overallArpu?.reduce(
      (
        acc: number,
        item: {
          existingCustomerRevenue?: number;
          newCustomerRevenue?: number;
          totalRevenue?: number;
        }
      ) =>
        Math.max(
          acc,
          item.existingCustomerRevenue ?? 0,
          item.newCustomerRevenue ?? 0,
          item.totalRevenue ?? 0
        ),
      0
    );

    const allGrandTotals = [
      ...(customerRepeatTrendData?.customerRepeatTrend?.map(
        item => item.grandTotal
      ) || []),
      ...(customerRepeatTrendDCData?.customerRepeatTrend?.map(
        item => item.grandTotal
      ) || []),
      ...(customerRepeatTrendLaundryData?.customerRepeatTrend?.map(
        item => item.grandTotal
      ) || []),
      ...(customerRepeatTrendShoesData?.customerRepeatTrend?.map(
        item => item.grandTotal
      ) || [])
    ].filter(val => typeof val === "number" && !isNaN(val));

    const maxRepeatTrends =
      allGrandTotals.length > 0 ? Math.max(...allGrandTotals) : 0;

    const customerCountMax = customerCount?.customerMonthlyCount?.reduce(
      (
        acc: number,
        item: {
          existingCustomerCount?: number;
          newCustomerCount?: number;
          totalCount?: number;
        }
      ) =>
        Math.max(
          acc,
          item.existingCustomerCount ?? 0,
          item.newCustomerCount ?? 0,
          item.totalCount ?? 0
        ),
      0
    );

    setMaxY(prev => ({
      ...prev,
      avgBillValue: Math.ceil(maxAvgBill),
      revenue: Math.ceil(maxRevenue),
      repeatTrends: Math.ceil(maxRepeatTrends),
      customerCount: Math.ceil(customerCountMax)
    }));

    //set first month for repeat trends
    if (trendMonths.length > 0 && !trendMonthFilter) {
      setTrendMonthFilter(trendMonths[0]);
    }
  }, [
    overallRevenue,
    overallArpu,
    customerRepeatTrendData,
    customerRepeatTrendDCData,
    customerRepeatTrendLaundryData,
    customerRepeatTrendShoesData
  ]);

  const customerCountChartData = useMemo(
    () =>
      (customerCount?.customerMonthlyCount || []).map(item => ({
        name: formatMonthYear(item.monthYear),
        totalCount: Number(item.totalCount),
        newCustomerCount: Number(item.newCustomerCount),
        existingCustomerCount: Number(item.existingCustomerCount)
      })),
    [customerCount?.customerMonthlyCount]
  );

  const enrichedTableDataFormatted = useMemo(
    () =>
      opportunitiesData?.map(item => {
        const obj: any = {
          revenueMonth: formatMonthYear(item.monthYear)
        };
        opportunityRowDefinitions.forEach(def => {
          obj[def.key] = {
            amount: item[def.key],
            percent: item[def.percentKey]
          };
        });
        return obj;
      }) || [],
    [opportunitiesData]
  );

  return (
    <Stack spacing={1.5}>
      <Box sx={{ display: "flex" }}>
        <Typography
          fontSize={24}
          fontWeight="500"
          fontFamily="Poppins, sans-serif"
        >
          Dashboard
        </Typography>
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ marginLeft: "1rem" }}
        >
          <Typography
            fontWeight="500"
            fontSize={12}
            fontFamily="Poppins, sans-serif"
          >
            Graph
          </Typography>
          <Switch
            {...label}
            checked={toggled}
            onChange={handleChange}
            sx={{
              width: 42,
              height: 26,
              padding: 0,
              display: "flex",
              "& .MuiSwitch-switchBase": {
                padding: "2px 0 0 2px",
                transitionDuration: "300ms",
                "&.Mui-checked": {
                  transform: "translateX(16px)",
                  color: "#fff",
                  "& + .MuiSwitch-track": {
                    backgroundColor: "#E87928",
                    opacity: 1
                  }
                }
              },
              "& .MuiSwitch-thumb": {
                boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
                width: 22,
                height: 22,
                borderRadius: 11,
                backgroundColor: "#fff"
              },
              "& .MuiSwitch-track": {
                borderRadius: 13,
                backgroundColor: "#cbd1d8",
                opacity: 1,
                boxSizing: "border-box",
                transition: "background-color 500ms"
              }
            }}
          />
        </Stack>
      </Box>

      {/* Revenue Section */}
      <Stack spacing={1} className={classes.mainContainer}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item xs={12} md={4}>
            <Stack direction="row" gap={0.5} alignItems="center">
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                Revenue ({revenueHeadingText})
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton sx={{ padding: 0 }}>
                  <Info size={23} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>

          <Grid item xs={12} sm="auto">
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              marginRight={"0.5rem"}
              sx={{ alignItems: "center" }}
            >
              {/* Fixed width container to prevent layout shift */}
              <Box
                sx={{
                  width: toggled ? "15rem" : "100px",
                  minHeight: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "width 0.3s ease"
                }}
              >
                {toggled ? (
                  <CustomSelectNew
                    multiSelect
                    isCheckbox
                    options={revenueListItem}
                    value={revenueGraphFilter}
                    handleChange={e => {
                      setRevenueGraphFilter(e.target.value as string[]);
                    }}
                    fullWidth={false}
                    MenuProps={{
                      PaperProps: {
                        style: {
                          maxHeight: 200,
                          fontFamily: "Poppins, sans-serif"
                        }
                      }
                    }}
                    className={classes.customSelect}
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      "& .MuiInputBase-input": {
                        fontFamily: "Poppins, sans-serif",
                        paddingRight: "40px !important" // Space for dropdown icon
                      },
                      "& .MuiMenuItem-root": {
                        fontFamily: "Poppins, sans-serif"
                      },
                      "& .MuiSelect-icon": {
                        right: "12px !important", // Position dropdown arrow properly
                        color: "rgb(0, 0, 0, 1)" // Icon color
                      },
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgb(0, 0, 0, 1) !important" // Border color
                      }
                    }}
                  />
                ) : (
                  <ExportButton
                    exportId={exportIds.revenue}
                    loading={exportRevenueCountLoading}
                    // className={classes.exportButton}
                    handleFunction={handleRevenueCountExport}
                    isIcon={false}
                    sx={{
                      fontSize: "11.84px !important",
                      fontWeight: "500",
                      height: "40px",
                      width: "100px",
                      background: "#fff",
                      border: "2px solid rgba(0, 0, 0, 1)",
                      borderRadius: "0.7rem",
                      color: "rgba(0, 0, 0, 1)",
                      fontFamily: "Poppins, sans-serif",
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #8A8A8A"
                      }
                    }}
                  />
                )}
              </Box>

              {/* Month filter with consistent styling */}
              <Box
                sx={{
                  minWidth: "140px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 2
                }}
              >
                <FilterSelectMui
                  searchable={false}
                  items={filterItems}
                  value={filterObject.revenueFilter}
                  onChange={e =>
                    setFilterObject(prev => ({
                      ...prev,
                      revenueFilter: e.target.value as string
                    }))
                  }
                  className={classes.monthFilter}
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    "& .MuiInputBase-input": {
                      fontFamily: "Poppins, sans-serif"
                    },
                    "& .MuiMenuItem-root": {
                      fontFamily: "Poppins, sans-serif"
                    }
                  }}
                />
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <ConditionalRenderer
          condition={toggled}
          componentIfTrue={
            overallRevenueLoading ? (
              <GraphSkeletonLoader />
            ) : (
              <GraphContainer
                chartType="composed"
                data={revenueChartData}
                configs={chartConfigs}
                significance={revenueListItem}
                maxY={maxY.revenue}
                minWidth={"100rem"}
                showXAxis
                showYAxis
                fontFamily="Poppins, sans-serif"
              />
            )
          }
          componentIfFalse={
            <DashboardDataTableNew
              tableData={overallRevenueData?.overallRevenue || []}
              bestInClassData={bestInClassRevenueData?.bestInClass || {}}
              loading={overallRevenueLoading}
              rowDefinitions={revenueRowDefinitions}
            />
          }
        />
      </Stack>

      {/* Customer Count Section */}
      <Stack spacing={1} className={classes.mainContainer}>
        <Grid
          container
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid item xs={12} sm="auto">
            <Stack direction="row" gap={0.5} alignItems="center">
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                Customer Counts
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton sx={{ padding: 0 }}>
                  <Info size={23} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>

          <Grid item xs={12} sm="auto">
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              marginRight={"0.5rem"}
            >
              <ConditionalRenderer
                condition={toggled}
                componentIfTrue={<></>}
                componentIfFalse={
                  <ExportButton
                    exportId={exportIds.customerCount}
                    loading={exportCustomerCountLoading}
                    // className={classes.exportButton}
                    handleFunction={handleCustomerCountExport}
                    isIcon={false}
                    sx={{
                      fontSize: "11.84px !important",
                      fontWeight: "500",
                      height: "40px",
                      width: "100px",
                      background: "#fff",
                      border: "2px solid rgba(0, 0, 0, 1)",
                      borderRadius: "0.7rem",
                      color: "rgba(0, 0, 0, 1)",
                      fontFamily: "Poppins, sans-serif",
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #8A8A8A"
                      }
                    }}
                  />
                }
              />
              <FilterSelectMui
                searchable={false}
                items={filterItems}
                value={filterObject.customerCountFilter}
                onChange={e =>
                  setFilterObject(prev => ({
                    ...prev,
                    customerCountFilter: e.target.value as string
                  }))
                }
                className={classes.monthFilter}
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  "& .MuiInputBase-input": {
                    fontFamily: "Poppins, sans-serif"
                  },
                  "& .MuiMenuItem-root": {
                    fontFamily: "Poppins, sans-serif"
                  }
                }}
              />
            </Stack>
          </Grid>
        </Grid>

        <ConditionalRenderer
          condition={toggled}
          componentIfTrue={
            customerCountLoading ? (
              <GraphSkeletonLoader />
            ) : (
              <GraphContainer
                chartType="composed"
                data={customerCountChartData}
                configs={customerChartConfig}
                significance={customerCountListItem}
                maxY={maxY.customerCount + maxY.customerCount / 10}
                lineType="monotone"
                minWidth={"100rem"}
                showXAxis
                showYAxis
                fontFamily="Poppins, sans-serif"
              />
            )
          }
          componentIfFalse={
            <DashboardDataTableNew
              tableData={customerCount?.customerMonthlyCount || []}
              bestInClassData={
                bestInClassCustomerCount?.customerBestInClass || {}
              }
              loading={customerCountLoading}
              rowDefinitions={customerRowDefinitions}
            />
          }
        />
      </Stack>

      {/* ARPU Section */}
      <Stack spacing={1} className={classes.mainContainer}>
        <Grid
          container
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid item xs={12} sm="auto">
            <Stack direction="row" gap={0.5} alignItems="center">
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                Average Bill Value per Order
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton sx={{ padding: 0 }}>
                  <Info size={23} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>

          <Grid
            item
            xs={12}
            sm="auto"
            sx={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "12px 10px"
            }}
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              {!toggled && (
                <ExportButton
                  exportId={exportIds.clothesMovement}
                  loading={exportClothesMovementLoading}
                  handleFunction={handleArpuOrderExport}
                  isIcon={false}
                  sx={{
                    fontSize: "11.84px !important",
                    fontWeight: "500",
                    height: "40px",
                    width: "100px",
                    background: "#fff",
                    border: "2px solid rgba(0, 0, 0, 1)",
                    borderRadius: "0.7rem",
                    color: "rgba(0, 0, 0, 1)",
                    fontFamily: "Poppins, sans-serif",
                    "&:hover": {
                      backgroundColor: "#f0f0f0",
                      border: "1px solid #8A8A8A"
                    }
                  }}
                />
              )}

              <FilterSelectMui
                searchable={false}
                items={filterItems}
                value={filterObject.arpuFilter}
                onChange={e =>
                  setFilterObject(prev => ({
                    ...prev,
                    arpuFilter: e.target.value as string
                  }))
                }
                className={classes.monthFilter}
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  "& .MuiInputBase-input": {
                    fontFamily: "Poppins, sans-serif"
                  },
                  "& .MuiMenuItem-root": {
                    fontFamily: "Poppins, sans-serif"
                  }
                }}
              />
            </Stack>
          </Grid>
        </Grid>

        <ConditionalRenderer
          condition={toggled}
          componentIfTrue={
            overallArpuLoading ? (
              <GraphSkeletonLoader />
            ) : (
              <GraphContainer
                chartType="composed"
                data={avgBillChartData}
                configs={chartConfigs3}
                significance={avgBillListItem}
                maxY={maxY.avgBillValue}
                minWidth={"100rem"}
                showXAxis
                showYAxis
                fontFamily="Poppins, sans-serif"
              />
            )
          }
          componentIfFalse={
            <DashboardDataTableNew
              tableData={overallArpuData?.monthlyArpu || []}
              loading={overallArpuLoading}
              rowDefinitions={arpuRowDefinitions}
              tableType="C"
            />
          }
        />
      </Stack>

      {/* Repeat Trends Section */}
      <Stack spacing={1} className={classes.mainContainer}>
        <Grid
          container
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid item xs={12} sm="auto">
            <Stack direction="row" gap={0.5} alignItems="center">
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                Repeat Trends
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton sx={{ padding: 0 }}>
                  <Info size={23} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>

          <Grid item xs={12} sm="auto">
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              marginRight={"0.5rem"}
              sx={{ alignItems: "center" }}
            >
              {/* Fixed width container to prevent layout shift */}
              <Box
                sx={{
                  width: toggled ? "15rem" : "100px",
                  minHeight: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "width 0.3s ease"
                }}
              >
                {toggled ? (
                  <CustomSelectNew
                    options={trendMonths.map(month => ({
                      key: month,
                      value: month
                    }))}
                    value={trendMonthFilter}
                    handleChange={e => setTrendMonthFilter(e.target.value)}
                    fullWidth={false}
                    className={classes.customSelect}
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      "& .MuiInputBase-input": {
                        fontFamily: "Poppins, sans-serif"
                      },
                      "& .MuiMenuItem-root": {
                        fontFamily: "Poppins, sans-serif"
                      },
                      "& .MuiSelect-icon": {
                        color: "rgb(0, 0, 0, 1)" // Icon color
                      },
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "rgb(0, 0, 0, 1) !important" // Border color
                      }
                    }}
                  />
                ) : (
                  <ExportButton
                    exportId={exportIds.repeatTrends}
                    loading={exportRepeatTrendsOverallLoading}
                    handleFunction={handleRepeatTrendsExport}
                    isIcon={false}
                    sx={{
                      fontSize: "11.84px !important",
                      fontWeight: "500",
                      height: "40px",
                      width: "100px",
                      background: "#fff",
                      border: "2px solid rgba(0, 0, 0, 1)",
                      borderRadius: "0.7rem",
                      color: "rgba(0, 0, 0, 1)",
                      fontFamily: "Poppins, sans-serif",
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #8A8A8A"
                      }
                    }}
                  />
                )}
              </Box>
              {/* Month filter with consistent styling */}
              <Box
                sx={{
                  minWidth: "140px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 2
                }}
              >
                <FilterSelectMui
                  items={filterItems}
                  searchable={false}
                  value={filterObject.customerRepeatFilter}
                  onChange={e =>
                    setFilterObject(prev => ({
                      ...prev,
                      customerRepeatFilter: e.target.value as string
                    }))
                  }
                  className={classes.monthFilter}
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    "& .MuiInputBase-input": {
                      fontFamily: "Poppins, sans-serif"
                    },
                    "& .MuiMenuItem-root": {
                      fontFamily: "Poppins, sans-serif"
                    }
                  }}
                />
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <ConditionalRenderer
          condition={toggled}
          componentIfTrue={
            customerRepeatTrendDataLoading ? (
              <GraphSkeletonLoader />
            ) : (
              <>
                {/* Pie Charts Grid */}
                <Box className={classes.pieContainer}>
                  <GraphContainer
                    chartType="pie"
                    heading="Repeat Trends"
                    subHeading="Statistics"
                    data={repeatTrendsPieData}
                    centerHeading={"Unique Customers"}
                    payloadData={tooltipContentTrend}
                    height={260}
                    fontFamily="Poppins, sans-serif"
                  />
                  <GraphContainer
                    chartType="pie"
                    heading="Repeat Trends for DC"
                    subHeading="Statistics"
                    data={repeatTrendsPieDataDC}
                    centerHeading={"Unique Customers"}
                    payloadData={tooltipContentTrendDC}
                    height={260}
                    fontFamily="Poppins, sans-serif"
                  />
                  <GraphContainer
                    chartType="pie"
                    heading="Repeat Trends for Laundry"
                    subHeading="Statistics"
                    data={repeatTrendsPieDataLaundry}
                    centerHeading={"Unique Customers"}
                    payloadData={tooltipContentTrendLaundry}
                    height={260}
                    fontFamily="Poppins, sans-serif"
                  />
                  <GraphContainer
                    chartType="pie"
                    heading="Repeat Trends for Shoes"
                    subHeading="Statistics"
                    data={repeatTrendsPieDataShoes}
                    centerHeading={"Unique Customers"}
                    payloadData={tooltipContentTrendShoes}
                    height={260}
                    fontFamily="Poppins, sans-serif"
                  />
                </Box>

                {/* Bar Chart */}
                <GraphContainer
                  chartType="composed"
                  data={repeatTrendsBarData}
                  configs={trendChartConfig}
                  significance={trendLegend}
                  maxY={maxY.repeatTrends}
                  minWidth={"100rem"}
                  showXAxis
                  showYAxis
                  fontFamily="Poppins, sans-serif"
                />
              </>
            )
          }
          componentIfFalse={
            <DashboardDataTableNew
              tableData={customerRepeatTrendData?.customerRepeatTrend || []}
              loading={customerRepeatTrendDataLoading}
              tableName="Repeat Trends"
              tableType="A"
              fontFamily="Poppins, sans-serif"
            />
          }
        />
      </Stack>

      {/* Repeat Trends DC Section */}
      {!toggled ? (
        <>
          <Stack spacing={1} className={classes.mainContainer}>
            <Grid
              container
              spacing={1}
              alignItems="center"
              justifyContent="space-between"
            >
              <Grid item xs={12} sm="auto">
                <Stack direction="row" gap={0.5} alignItems="center">
                  <Typography
                    sx={{
                      fontSize: "20px",
                      fontWeight: 500,
                      fontFamily: "Poppins, sans-serif"
                    }}
                  >
                    Repeat Trends for DC
                  </Typography>
                  <Tooltip
                    title="The Lorem Ipsum we know today is derived from parts of the first book"
                    arrow
                    placement="right"
                    classes={{ tooltip: classes.tooltipStyling }}
                    componentsProps={{
                      tooltip: {
                        sx: { fontFamily: "Poppins, sans-serif" }
                      }
                    }}
                  >
                    <IconButton sx={{ padding: 0 }}>
                      <Info size={23} color="#343330" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Grid>
              <Grid
                item
                xs={12}
                sm="auto"
                sx={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  padding: "12px 10px"
                }}
              >
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <ExportButton
                    exportId={exportIds.repeatTrendsDC}
                    // className={classes.exportButton}
                    handleFunction={() =>
                      handleRepeatTrendsExport(serviceType.DRY_CLEANING)
                    }
                    loading={exportRepeatTrendsDCLoading}
                    isIcon={false}
                    sx={{
                      fontSize: "11.84px !important",
                      fontWeight: "500",
                      height: "40px",
                      width: "100px",
                      background: "#fff",
                      border: "2px solid rgba(0, 0, 0, 1)",
                      borderRadius: "0.7rem",
                      color: "rgba(0, 0, 0, 1)",
                      fontFamily: "Poppins, sans-serif",
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #8A8A8A"
                      }
                    }}
                  />

                  <FilterSelectMui
                    searchable={false}
                    items={filterItems}
                    value={filterObject.customerRepeatFilterDc}
                    onChange={e =>
                      setFilterObject(prev => ({
                        ...prev,
                        customerRepeatFilterDc: e.target.value as string
                      }))
                    }
                    className={classes.monthFilter}
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      "& .MuiInputBase-input": {
                        fontFamily: "Poppins, sans-serif"
                      },
                      "& .MuiMenuItem-root": {
                        fontFamily: "Poppins, sans-serif"
                      }
                    }}
                  />
                </Stack>
              </Grid>
            </Grid>
            <DashboardDataTableNew
              tableData={customerRepeatTrendDCData?.customerRepeatTrend || []}
              loading={customerRepeatTrendDCDataLoading}
              tableName="Repeat Trends for DC"
              tableType="A"
              fontFamily="Poppins, sans-serif"
            />
          </Stack>
        </>
      ) : (
        <></>
      )}

      {/* Repeat Trends Laundry Section */}
      {!toggled ? (
        <Stack spacing={1} className={classes.mainContainer}>
          <Grid
            container
            spacing={1}
            alignItems="center"
            justifyContent="space-between"
          >
            <Grid item xs={12} sm="auto">
              <Stack direction="row" gap={0.5} alignItems="center">
                <Typography
                  sx={{
                    fontSize: "20px",
                    fontWeight: 500,
                    fontFamily: "Poppins, sans-serif"
                  }}
                >
                  Repeat Trends for Laundry
                </Typography>
                <Tooltip
                  title="The Lorem Ipsum we know today is derived from parts of the first book"
                  arrow
                  placement="right"
                  classes={{ tooltip: classes.tooltipStyling }}
                  componentsProps={{
                    tooltip: {
                      sx: { fontFamily: "Poppins, sans-serif" }
                    }
                  }}
                >
                  <IconButton sx={{ padding: 0 }}>
                    <Info size={23} color="#343330" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
            <Grid
              item
              xs={12}
              sm="auto"
              sx={{
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "12px 10px"
              }}
            >
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <ExportButton
                  exportId={exportIds.repeatTrends}
                  // className={classes.exportButton}
                  loading={exportRepeatTrendsOverallLoading}
                  handleFunction={handleRepeatTrendsExport}
                  isIcon={false}
                  sx={{
                    fontSize: "11.84px !important",
                    fontWeight: "500",
                    height: "40px",
                    width: "100px",
                    background: "#fff",
                    border: "2px solid rgba(0, 0, 0, 1)",
                    borderRadius: "0.7rem",
                    color: "rgba(0, 0, 0, 1)",
                    fontFamily: "Poppins, sans-serif",
                    "&:hover": {
                      backgroundColor: "#f0f0f0",
                      border: "1px solid #8A8A8A"
                    }
                  }}
                />

                <FilterSelectMui
                  searchable={false}
                  items={filterItems}
                  value={filterObject.customerRepeatFilterLaundry}
                  onChange={e =>
                    setFilterObject(prev => ({
                      ...prev,
                      customerRepeatFilterLaundry: e.target.value as string
                    }))
                  }
                  className={classes.monthFilter}
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    "& .MuiInputBase-input": {
                      fontFamily: "Poppins, sans-serif"
                    },
                    "& .MuiMenuItem-root": {
                      fontFamily: "Poppins, sans-serif"
                    }
                  }}
                />
              </Stack>
            </Grid>
          </Grid>
          <DashboardDataTableNew
            tableData={
              customerRepeatTrendLaundryData?.customerRepeatTrend || []
            }
            loading={customerRepeatTrendLaundryDataLoading}
            tableName="Repeat Trends for Laundry"
            tableType="A"
            fontFamily="Poppins, sans-serif"
          />
        </Stack>
      ) : (
        <></>
      )}

      {/* Repeat Trends Shoes Section */}
      {!toggled ? (
        <Stack spacing={1} className={classes.mainContainer}>
          <Grid
            container
            spacing={1}
            alignItems="center"
            justifyContent="space-between"
          >
            <Grid item xs={12} sm="auto">
              <Stack direction="row" gap={0.5} alignItems="center">
                <Typography
                  sx={{
                    fontSize: "20px",
                    fontWeight: 500,
                    fontFamily: "Poppins, sans-serif"
                  }}
                >
                  Repeat Trends for Shoes
                </Typography>
                <Tooltip
                  title="The Lorem Ipsum we know today is derived from parts of the first book"
                  arrow
                  placement="right"
                  classes={{ tooltip: classes.tooltipStyling }}
                  componentsProps={{
                    tooltip: {
                      sx: { fontFamily: "Poppins, sans-serif" }
                    }
                  }}
                >
                  <IconButton sx={{ padding: 0 }}>
                    <Info size={23} color="#343330" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
            <Grid
              item
              xs={12}
              sm="auto"
              sx={{
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "12px 10px"
              }}
            >
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <ExportButton
                  exportId={exportIds.repeatTrendsDC}
                  // className={classes.exportButton}
                  handleFunction={() =>
                    handleRepeatTrendsExport(serviceType.DRY_CLEANING)
                  }
                  loading={exportRepeatTrendsDCLoading}
                  isIcon={false}
                  sx={{
                    fontSize: "11.84px !important",
                    fontWeight: "500",
                    height: "40px",
                    width: "100px",
                    background: "#fff",
                    border: "2px solid rgba(0, 0, 0, 1)",
                    borderRadius: "0.7rem",
                    color: "rgba(0, 0, 0, 1)",
                    fontFamily: "Poppins, sans-serif",
                    "&:hover": {
                      backgroundColor: "#f0f0f0",
                      border: "1px solid #8A8A8A"
                    }
                  }}
                />

                <FilterSelectMui
                  searchable={false}
                  items={filterItems}
                  value={filterObject.customerRepeatFilterShoes}
                  onChange={e =>
                    setFilterObject(prev => ({
                      ...prev,
                      customerRepeatFilterShoes: e.target.value as string
                    }))
                  }
                  className={classes.monthFilter}
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    "& .MuiInputBase-input": {
                      fontFamily: "Poppins, sans-serif"
                    },
                    "& .MuiMenuItem-root": {
                      fontFamily: "Poppins, sans-serif"
                    }
                  }}
                />
              </Stack>
            </Grid>
          </Grid>
          <DashboardDataTableNew
            tableData={customerRepeatTrendShoesData?.customerRepeatTrend || []}
            loading={customerRepeatTrendShoesDataLoading}
            tableName="Repeat Trends for Shoes"
            tableType="A"
            fontFamily="Poppins, sans-serif"
          />
        </Stack>
      ) : (
        <></>
      )}

      {/* Quality of Business Section */}
      {!toggled ? (
        <Stack spacing={1} className={classes.mainContainer}>
          <Grid
            container
            spacing={1}
            alignItems="center"
            justifyContent="space-between"
          >
            <Grid item xs={12} sm="auto">
              <Stack direction="row" gap={0.5} alignItems="center">
                <Typography
                  sx={{
                    fontSize: "20px",
                    fontWeight: 500,
                    fontFamily: "Poppins, sans-serif"
                  }}
                >
                  Quality of Business
                </Typography>
                <Tooltip
                  title="The Lorem Ipsum we know today is derived from parts of the first book"
                  arrow
                  placement="right"
                  classes={{ tooltip: classes.tooltipStyling }}
                  componentsProps={{
                    tooltip: {
                      sx: { fontFamily: "Poppins, sans-serif" }
                    }
                  }}
                >
                  <IconButton sx={{ padding: 0 }}>
                    <Info size={23} color="#343330" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
            <Grid
              item
              xs={12}
              sm="auto"
              sx={{
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "12px 10px"
              }}
            >
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <ExportButton
                  exportId={exportIds.qualityOfBusiness}
                  // className={classes.exportButton}
                  handleFunction={handleQualityOfBusinessCountExport}
                  loading={exportQualityofBusinessLoading}
                  isIcon={false}
                  sx={{
                    fontSize: "11.84px !important",
                    fontWeight: "500",
                    height: "40px",
                    width: "100px",
                    background: "#fff",
                    border: "2px solid rgba(0, 0, 0, 1)",
                    borderRadius: "0.7rem",
                    color: "rgba(0, 0, 0, 1)",
                    fontFamily: "Poppins, sans-serif",
                    "&:hover": {
                      backgroundColor: "#f0f0f0",
                      border: "1px solid #8A8A8A"
                    }
                  }}
                />
              </Stack>
            </Grid>
          </Grid>
          <DashboardDataTableNew
            tableData={overallQualityOfBusinessData?.qualityOfBusiness || []}
            loading={overallQualityOfBusinessLoading}
            rowDefinitions={qualityOfBusinessDefinitions}
            tableType={"custom"}
          />
        </Stack>
      ) : (
        <></>
      )}

      {/* Opportunities (Last 7 months trend) */}
      {!toggled ? (
        <Stack spacing={1} className={classes.mainContainer}>
          <Grid
            container
            spacing={1}
            alignItems="center"
            justifyContent="space-between"
          >
            <Grid item xs={12} sm="auto">
              <Stack direction="row" gap={0.5} alignItems="center">
                <Typography
                  sx={{
                    fontSize: "20px",
                    fontWeight: 500,
                    fontFamily: "Poppins, sans-serif"
                  }}
                >
                  Opportunities (Last 7 months trend)
                </Typography>
                <Tooltip
                  title="The Lorem Ipsum we know today is derived from parts of the first book"
                  arrow
                  placement="right"
                  classes={{ tooltip: classes.tooltipStyling }}
                  componentsProps={{
                    tooltip: {
                      sx: { fontFamily: "Poppins, sans-serif" }
                    }
                  }}
                >
                  <IconButton sx={{ padding: 0 }}>
                    <Info size={23} color="#343330" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>

            <Grid item xs={12} sm="auto" sx={{ marginRight: "10px" }}>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <ExportButton
                  exportId={exportIds.opportunities}
                  loading={exportOpportunitiesAnalyticsLoading}
                  // className={classes.exportButton}
                  handleFunction={handleOpportunitiesAnalyticsExport}
                  isIcon={false}
                  sx={{
                    fontSize: "11.84px !important",
                    fontWeight: "500",
                    height: "40px",
                    width: "100px",
                    background: "#fff",
                    border: "2px solid rgba(0, 0, 0, 1)",
                    borderRadius: "0.7rem",
                    color: "rgba(0, 0, 0, 1)",
                    fontFamily: "Poppins, sans-serif",
                    "&:hover": {
                      backgroundColor: "#f0f0f0",
                      border: "1px solid #8A8A8A"
                    }
                  }}
                />
              </Stack>
            </Grid>
          </Grid>
          <DashboardDataTableNew
            tableData={enrichedTableDataFormatted || []}
            bestInClassData={opportunitiesBICData}
            loading={dashboardOppurtunitiesLoading}
            rowDefinitions={opportunityRowDefinitions}
            tableType={"B"}
          />
        </Stack>
      ) : (
        <></>
      )}

      {/* Unique Customer */}
      <Stack spacing={1} className={classes.mainContainer}>
        <Grid
          container
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid item xs={12} sm="auto">
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography
                fontSize="20px"
                fontWeight="500"
                sx={{ fontFamily: "Poppins, sans-serif" }}
              >
                Unique Customer
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton>
                  <Info size={23} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>

          <Grid item xs={12} sm="auto" sx={{ marginRight: "10px" }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <ConditionalRenderer
                condition={toggled}
                componentIfTrue={<></>}
                componentIfFalse={
                  <ButtonMui
                    buttonType="primary"
                    // className={classes.exportButton}
                    sx={{
                      fontSize: "11.84px !important",
                      fontWeight: "500",
                      height: "40px",
                      width: "100px",
                      background: "#fff",
                      border: "2px solid rgba(0, 0, 0, 1)",
                      borderRadius: "0.7rem",
                      color: "rgba(0, 0, 0, 1)",
                      fontFamily: "Poppins, sans-serif",
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #8A8A8A"
                      }
                    }}
                  >
                    Export
                  </ButtonMui>
                }
              />

              <FilterSelectMui
                searchable={false}
                items={filterItems}
                value={filterObject.revenueFilter}
                onChange={e =>
                  setFilterObject(prev => ({
                    ...prev,
                    revenueFilter: e.target.value as string
                  }))
                }
                className={classes.monthFilter}
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  "& .MuiInputBase-input": {
                    fontFamily: "Poppins, sans-serif"
                  },
                  "& .MuiMenuItem-root": {
                    fontFamily: "Poppins, sans-serif"
                  }
                }}
              />
            </Stack>
          </Grid>
        </Grid>

        <ConditionalRenderer
          condition={toggled}
          componentIfTrue={
            <GraphContainer
              chartType="composed"
              data={uniqueCustomerChartData}
              configs={uniqueCustomerConfig}
              significance={uniqueCustomerLegend}
              maxY={25000}
              minWidth={"100rem"}
              showXAxis
              showYAxis
              fontFamily="Poppins, sans-serif"
            />
          }
          componentIfFalse={
            <DashboardDataTable
              header={oppurtunityTable2Column}
              tableData={oppurtunityTable2RowData}
              tableVersion="v0"
              fontFamily="Poppins, sans-serif"
            />
          }
        />
      </Stack>

      {/* Other Section */}
      <Stack spacing={1} className={classes.mainContainer}>
        <Grid
          container
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid item xs={12} sm="auto">
            <Stack direction="row" gap={0.5} alignItems="center">
              <Typography
                fontSize="20px"
                fontWeight="500"
                sx={{ fontFamily: "Poppins, sans-serif" }}
              >
                Other
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton sx={{ padding: 0 }}>
                  <Info size={23} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            sm="auto"
            sx={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "12px 10px"
            }}
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <ConditionalRenderer
                condition={toggled}
                componentIfTrue={<></>}
                componentIfFalse={
                  <ExportButton
                    exportId={exportIds.other}
                    loading={exportOtherAnalyticsLoading}
                    // className={classes.exportButton}
                    handleFunction={handleOtherAnalyticsExport}
                    isIcon={false}
                    sx={{
                      fontSize: "11.84px !important",
                      fontWeight: "500",
                      height: "40px",
                      width: "100px",
                      background: "#fff",
                      border: "2px solid rgba(0, 0, 0, 1)",
                      borderRadius: "0.7rem",
                      color: "rgba(0, 0, 0, 1)",
                      fontFamily: "Poppins, sans-serif",
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #8A8A8A"
                      }
                    }}
                  />
                }
              />
            </Stack>
          </Grid>
        </Grid>

        <ConditionalRenderer
          condition={toggled}
          componentIfTrue={
            dashabordOtherQueryLoading ? (
              <GraphSkeletonLoader />
            ) : (
              <GraphContainer
                chartType="composed"
                data={otherChartData(dashboardOtherData)}
                configs={otherChartConfig}
                significance={otherChartSignificance}
                maxY={
                  dashboardOtherData?.reduce(
                    (max, item) =>
                      Math.max(
                        max,
                        item.customerWithOutOfPackage,
                        item.customerWithSingleOrder
                      ),
                    10
                  ) || 10
                }
                lineType="linear"
                minWidth={"100rem"}
                showXAxis
                showYAxis
                fontFamily="Poppins, sans-serif"
              />
            )
          }
          componentIfFalse={
            <DashboardDataTableNew
              tableData={(dashboardOtherData || []).map(item => ({
                ...item,
                monthYear: formatMonthYear(item.monthYear)
              }))}
              bestInClassData={formatBestInClassData(
                dashboardOtherBICData || {}
              )}
              loading={dashabordOtherQueryLoading}
              rowDefinitions={othersRowDefinitions}
              tableType="B"
              fontFamily="Poppins, sans-serif"
            />
          }
        />
      </Stack>

      {/* Chemicals Section */}
      <Stack spacing={1} className={classes.mainContainer}>
        <Grid
          container
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid item xs={12} sm="auto">
            <Stack direction="row" gap={0.5} alignItems="center">
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                Chemicals
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton sx={{ padding: 0 }}>
                  <Info size={23} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            sm="auto"
            sx={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "12px 10px"
            }}
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <ConditionalRenderer
                condition={toggled}
                componentIfTrue={<></>}
                componentIfFalse={
                  <ButtonMui
                    buttonType="primary"
                    // className={classes.exportButton}
                    sx={{
                      fontSize: "11.84px !important",
                      fontWeight: "500",
                      height: "40px",
                      width: "100px",
                      background: "#fff",
                      border: "2px solid rgba(0, 0, 0, 1)",
                      borderRadius: "0.7rem",
                      color: "rgba(0, 0, 0, 1)",
                      fontFamily: "Poppins, sans-serif",
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #8A8A8A"
                      }
                    }}
                  >
                    Export
                  </ButtonMui>
                }
              />

              <FilterSelectMui
                searchable={false}
                items={filterItems}
                value={filterObject.customerRepeatFilter}
                onChange={e =>
                  setFilterObject(prev => ({
                    ...prev,
                    customerRepeatFilter: e.target.value as string
                  }))
                }
                className={classes.monthFilter}
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  "& .MuiInputBase-input": {
                    fontFamily: "Poppins, sans-serif"
                  },
                  "& .MuiMenuItem-root": {
                    fontFamily: "Poppins, sans-serif"
                  }
                }}
              />
            </Stack>
          </Grid>
        </Grid>

        <ConditionalRenderer
          condition={toggled}
          componentIfTrue={
            <GraphContainer
              chartType="composed"
              data={chemicalChartData}
              configs={chartConfigs4}
              significance={chemicalListItem}
              maxY={maxY.chemicalValue}
              minWidth={"100rem"}
              showXAxis
              showYAxis
              fontFamily="Poppins, sans-serif"
            />
          }
          componentIfFalse={
            <DashboardDataTable
              header={chemicalsColumn}
              tableData={chemicalsRowData}
              tableVersion="v3"
              fontFamily="Poppins, sans-serif"
            />
          }
        />
      </Stack>

      {/* Key Packaging Section */}
      <Stack spacing={1} className={classes.mainContainer}>
        <Grid
          container
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid item xs={12} sm="auto">
            <Stack direction="row" gap={0.5} alignItems="center">
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                Key Packaging
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton sx={{ padding: 0 }}>
                  <Info size={23} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            sm="auto"
            sx={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "12px 10px"
            }}
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <ConditionalRenderer
                condition={toggled}
                componentIfTrue={<></>}
                componentIfFalse={
                  <ButtonMui
                    buttonType="primary"
                    // className={classes.exportButton}
                    sx={{
                      fontSize: "11.84px !important",
                      fontWeight: "500",
                      height: "40px",
                      width: "100px",
                      background: "#fff",
                      border: "2px solid rgba(0, 0, 0, 1)",
                      borderRadius: "0.7rem",
                      color: "rgba(0, 0, 0, 1)",
                      fontFamily: "Poppins, sans-serif",
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #8A8A8A"
                      }
                    }}
                  >
                    Export
                  </ButtonMui>
                }
              />

              <FilterSelectMui
                searchable={false}
                items={filterItems}
                value={filterObject.customerRepeatFilter}
                onChange={e =>
                  setFilterObject(prev => ({
                    ...prev,
                    customerRepeatFilter: e.target.value as string
                  }))
                }
                className={classes.monthFilter}
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  "& .MuiInputBase-input": {
                    fontFamily: "Poppins, sans-serif"
                  },
                  "& .MuiMenuItem-root": {
                    fontFamily: "Poppins, sans-serif"
                  }
                }}
              />
            </Stack>
          </Grid>
        </Grid>

        <ConditionalRenderer
          condition={toggled}
          componentIfTrue={
            <GraphContainer
              chartType="composed"
              data={packagingChartData}
              configs={chartConfigs5}
              significance={packagingListItem}
              maxY={maxY.chemicalValue}
              minWidth={"100rem"}
              showXAxis
              showYAxis
              fontFamily="Poppins, sans-serif"
            />
          }
          componentIfFalse={
            <DashboardDataTable
              header={keyPackagingColumn}
              tableData={keyPackagingRowData}
              tableVersion="v3"
              fontFamily="Poppins, sans-serif"
            />
          }
        />
      </Stack>

      {/* Clothes Movement Section */}
      <Stack spacing={1} className={classes.mainContainer}>
        <Grid
          container
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
        >
          <Grid item xs={12} sm="auto">
            <Stack direction="row" gap={0.5} alignItems="center">
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                Clothes Movement ({currentMonthYear}){" "}
              </Typography>
              <Tooltip
                title="The Lorem Ipsum we know today is derived from parts of the first book"
                arrow
                placement="right"
                classes={{ tooltip: classes.tooltipStyling }}
                componentsProps={{
                  tooltip: {
                    sx: { fontFamily: "Poppins, sans-serif" }
                  }
                }}
              >
                <IconButton sx={{ padding: 0 }}>
                  <Info size={23} color="#343330" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            sm="auto"
            sx={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "12px 10px"
            }}
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <ConditionalRenderer
                condition={toggled}
                componentIfTrue={<></>}
                componentIfFalse={
                  <ExportButton
                    exportId={exportIds.clothesMovement}
                    loading={exportClothesMovementLoading}
                    handleFunction={handleClothesMovementExportClick}
                    isIcon={false}
                    sx={{
                      fontSize: "11.84px !important",
                      fontWeight: "500",
                      height: "40px",
                      width: "100px",
                      background: "#fff",
                      border: "2px solid rgba(0, 0, 0, 1)",
                      borderRadius: "0.7rem",
                      color: "rgba(0, 0, 0, 1) !important",
                      fontFamily: "Poppins, sans-serif",
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                        border: "1px solid #8A8A8A"
                      }
                    }}
                  />
                }
              />
            </Stack>
          </Grid>
        </Grid>
        <ConditionalRenderer
          condition={toggled}
          componentIfTrue={
            <GraphContainer
              chartType="composed"
              data={
                clothesMovementChartData(
                  dashboardClothesMovementData?.dashboardClothesMovement
                ) || []
              }
              configs={clothesMovementChartConfig}
              significance={clothMovementChartSignificance(
                dashboardClothesMovementData?.dashboardClothesMovement
              )}
              maxY={
                dashboardClothesMovementData?.dashboardClothesMovement?.reduce(
                  (max, item) =>
                    Math.max(
                      max,
                      item.clothesIn,
                      item.clothesReady,
                      item.Delivered,
                      item.pendencyClothes
                    ),
                  10
                ) || 10
              }
              lineType="monotone"
              minWidth={"100rem"}
              showXAxis
              showYAxis
              fontFamily="Poppins, sans-serif"
            />
          }
          componentIfFalse={
            <DashboardDataTable
              header={clothesMovementColumn}
              tableData={clothesMovementRowData}
              fontFamily="Poppins, sans-serif"
              tableVersion="v5"
            />
          }
        />
      </Stack>

      {/* Value Creation Section */}
      {!toggled ? (
        <Stack spacing={1} className={classes.mainContainer}>
          <Grid
            container
            spacing={1}
            alignItems="center"
            justifyContent="space-between"
          >
            <Grid item xs={12} sm="auto">
              <Stack direction="row" gap={0.5} alignItems="center">
                <Typography
                  sx={{
                    fontSize: "20px",
                    fontWeight: 500,
                    fontFamily: "Poppins, sans-serif"
                  }}
                >
                  Value Creation
                </Typography>
                <Tooltip
                  title="The Lorem Ipsum we know today is derived from parts of the first book"
                  arrow
                  placement="right"
                  classes={{ tooltip: classes.tooltipStyling }}
                  componentsProps={{
                    tooltip: {
                      sx: { fontFamily: "Poppins, sans-serif" }
                    }
                  }}
                >
                  <IconButton sx={{ padding: 0 }}>
                    <Info size={23} color="#343330" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
            <Grid
              item
              xs={12}
              sm="auto"
              sx={{
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "12px 10px"
              }}
            >
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <ButtonMui
                  buttonType="primary"
                  // className={classes.exportButton}
                  sx={{
                    fontSize: "11.84px !important",
                    fontWeight: "500",
                    height: "40px",
                    width: "100px",
                    background: "#fff",
                    border: "2px solid rgba(0, 0, 0, 1)",
                    borderRadius: "0.7rem",
                    color: "rgba(0, 0, 0, 1)",
                    fontFamily: "Poppins, sans-serif",
                    "&:hover": {
                      backgroundColor: "#f0f0f0",
                      border: "1px solid #8A8A8A"
                    }
                  }}
                >
                  Export
                </ButtonMui>

                <FilterSelectMui
                  searchable={false}
                  items={filterItems}
                  value={filterObject.customerRepeatFilter}
                  onChange={e =>
                    setFilterObject(prev => ({
                      ...prev,
                      customerRepeatFilter: e.target.value as string
                    }))
                  }
                  className={classes.monthFilter}
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    "& .MuiInputBase-input": {
                      fontFamily: "Poppins, sans-serif"
                    },
                    "& .MuiMenuItem-root": {
                      fontFamily: "Poppins, sans-serif"
                    }
                  }}
                />
              </Stack>
            </Grid>
          </Grid>

          <DashboardDataTable
            header={valueCreationColumn}
            tableData={valueCreationRowData}
            fontFamily="Poppins, sans-serif"
          />
        </Stack>
      ) : (
        <></>
      )}
    </Stack>
  );
};

export default Dashboard;
