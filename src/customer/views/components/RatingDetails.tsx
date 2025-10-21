import {
  Box,
  Typography,
  Checkbox,
  Popper,
  FormControl,
  Select,
  MenuItem,
  Rating,
  useTheme
} from "@mui/material";
import React from "react";
import CustomerRatingTableContainer from "./CustomerRatingTableContainer";
//   import { accountReceivableRows } from "../cashManagementJson";
import { Stack } from "@mui/material";
//   import SearchBarCreateOrder from "../../CreateOrder/SearchBarCreateOrder";
import { makeStyles, TextField } from "@material-ui/core";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import {
  BellRinging,
  ClipboardText,
  LessThanOrEqual,
  MinusCircle,
  PlusCircle
} from "@phosphor-icons/react";
import ratingDetailData from "./ratingDetailsData.json";
import FilterSelectButton from "../../../components/FilterSelectButton/FilterSelectButton";
export interface customerRatingType {
  name: string;
  address: string;
  mobile: number;
  current_rating: number;
  order_trend: string;
  over_due: string;
  total_order: number;
  yearly_order: number;
  total_revenue: number;
  yearly_revenue: number;
  total_garment: number;
  yearly_garment: number;
  total_amount_order: number;
  yearly_amount_order: number;
  total_amount_garment: number;
  yearly_amount_garment: number;
  last_order: string;
  marketing_source: string;
  remarks: string;
}

const useStyles = makeStyles(
  theme => ({
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important",
      [theme.breakpoints.down("sm")]: {
        marginLeft: "0px !important"
      }
    },
    selectedText: {
      color: theme.palette.primary.main,
      fontWeight: "bold"
    },
    searchHeaders: {
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column !important",
        marginBottom: "0.5rem"
      }
    },
    boxContent: {
      display: "flex",
      background: "#A8C820",
      padding: "1rem",
      justifyContent: "center",
      borderRadius: "0.5rem",
      marginBottom: "0.5rem"
    },
    dropDown: {
      maxWidth: "fit-content",
      margin: "1.5rem 0 0.5rem",
      display: "flex",
      flexDirection: "row",
      [theme.breakpoints.down("xs")]: {
        flexDirection: "column !important"
      }
    },
    dropdownHeading: {
      fontSize: "1rem",
      fontWeight: 700,
      padding: "13px 12px",
      background: theme.palette.primary.main,
      color: "#FFF",
      borderRadius: "8px 0 0 8px",
      minWidth: "10rem"
    },
    tableFilters: {
      border: "1px solid rgba(220, 223, 228, 1)",
      backgroundColor: "rgba(220, 223, 228, 0.2)",
      height: "auto",
      padding: "1rem",
      borderRadius: "1rem",
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column "
      }
    }
  }),
  { name: "DetailedCashbook" }
);

const columns = [
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.name}
        </Typography>
      </Stack>
    ),
    name: "Name",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {ratingDetailData?.address}
        </Typography>
      </Stack>
    ),
    name: "Address",
    width: "300px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      textAlign: "start !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      padding: "5px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {ratingDetailData?.mobile}
        </Typography>
      </Stack>
    ),
    name: "Mobile",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      textAlign: "start !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Rating
          value={ratingDetailData?.current_rating}
          precision={1} // Allows half-star ratings
          readOnly // Makes the rating component non-interactive
        />
      </Stack>
    ),
    name: "Current Rating (Last 365 days)",
    width: "325px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      textAlign: "start !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.order_trend}
        </Typography>
      </Stack>
    ),
    name: "Order Trend",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.over_due}
        </Typography>
      </Stack>
    ),
    name: "Over Due/Days",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.total_order}
        </Typography>
      </Stack>
    ),
    name: "Total Order",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.yearly_order}
        </Typography>
      </Stack>
    ),
    name: "Last 365 Days",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.total_revenue}
        </Typography>
      </Stack>
    ),
    name: "Total Revenue",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.yearly_revenue}
        </Typography>
      </Stack>
    ),
    name: "Last 365 Days",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.total_garment}
        </Typography>
      </Stack>
    ),
    name: "Total Garments",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.yearly_revenue}
        </Typography>
      </Stack>
    ),
    name: "Last 365 Days",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.total_amount_order}
        </Typography>
      </Stack>
    ),
    name: "Total Amount/Order",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.yearly_amount_order}
        </Typography>
      </Stack>
    ),
    name: "Last 365 Days",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.total_amount_garment}
        </Typography>
      </Stack>
    ),
    name: "Total Amount/Garment",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.yearly_amount_garment}
        </Typography>
      </Stack>
    ),
    name: "Last 365 Days",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.last_order}
        </Typography>
      </Stack>
    ),
    name: "Last Order",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {ratingDetailData?.marketing_source}
        </Typography>
      </Stack>
    ),
    name: "Marketing Source",
    width: "200px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  },
  {
    formatter: (ratingDetailData: customerRatingType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {ratingDetailData?.remarks}
        </Typography>
      </Stack>
    ),
    name: "Remarks",
    width: "250px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      textAlign: "start !important",
      border: "1.5px solid rgba(220, 223, 228, 1)",
      paddingLeft: "15px !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "5px !important"
    }
  }
];

const MarketingFilter = () => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [source, setSource] = React.useState("");
  const [filterApplied, setFilterApplied] = React.useState("");
  const theme = useTheme();
  const handleChange = (event: any) => {
    setSource(event.target.value);
  };

  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleApplyFilter = () => {
    setAnchorEl(null);
    if (source === "All") {
      setFilterApplied("");
    } else {
      setFilterApplied(source);
    }
  };

  const id = open ? "simple-popper" : undefined;
  return (
    <>
      <Box
        sx={{
          "& .filter-select-button": {
            fontSize: "1rem", // Default font size
            [theme.breakpoints.down("sm")]: { fontSize: "0.6rem" } // Font size for smaller screens
          }
        }}
      >
        <FilterSelectButton
          filterKey={"marketing_source"}
          label={"Marketing Source"}
          defaultValue={"All"}
          menuItems={["All", "WhatsApp", "Sms", "Email"]}
          setFilterObject={() => {}}
          handleApply={() => {}}
          sx={{ [theme.breakpoints.down("sm")]: { fontSize: "0.7rem" } }}
        />
      </Box>
    </>
  );
};

const CurrentRating = () => {
  const classes = useStyles();
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [source, setSource] = React.useState("");
  const [filterApplied, setFilterApplied] = React.useState("");

  const handleChange = (event: any) => {
    setSource(event.target.value);
  };

  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleApplyFilter = () => {
    setAnchorEl(null);
    if (source === "All") {
      setFilterApplied("");
    } else {
      setFilterApplied(source);
    }
  };

  const id = open ? "simple-popper" : undefined;
  return (
    <>
      <Box
        sx={{
          "& .filter-select-button": {
            fontSize: "1rem", // Default font size
            [theme.breakpoints.down("sm")]: { fontSize: "0.6rem" } // Font size for smaller screens
          }
        }}
      >
        <FilterSelectButton
          filterKey={"customer_rating_type"}
          label={"Current Ratings (Last 365 days)"}
          defaultValue={"All"}
          menuItems={["All", "5 Star", "4 Star", "3 Star", "2 Star", "1 Star"]}
          setFilterObject={() => {
            handleApplyFilter;
          }}
          handleApply={() => {}}
          sx={{ [theme.breakpoints.down("sm")]: { fontSize: "0.7rem" } }}
        />
      </Box>
    </>
  );
};

const RatingDetails = () => {
  const classes = useStyles();
  const tabs = { count: ratingDetailData.length, value: "", label: "All" };
  const theme = useTheme();
  return (
    <Box>
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        sx={{ [theme.breakpoints.down("sm")]: { flexDirection: "column" } }}
      >
        <Box>
          <Typography variant="h5" sx={{ marginBottom: "0.5rem" }}>
            Customer Rating Report
          </Typography>
        </Box>
        <Box
          className={classes.boxContent}
          gap={"1rem"}
          justifyContent={"space-between"}
          sx={{ background: "#f0eee9", alignItems: "center" }}
        >
          <Box display={"flex"} alignItems={"center"}>
            <ClipboardText size={32} />
            <Typography>Pending requests you have</Typography>
          </Box>
          <Typography variant="h5">1000</Typography>
        </Box>
      </Stack>
      <CustomerRatingTableContainer
        rows={ratingDetailData}
        columns={columns}
        //   enableLogs={true}
        //   enableEdit={true}
        //   tabs={tabs}
        extraFilters={
          <>
            <MarketingFilter />
            <CurrentRating />
          </>
        }
      />
    </Box>
  );
};

export default RatingDetails;
