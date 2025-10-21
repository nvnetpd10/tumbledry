import {
  Box,
  Typography,
  Checkbox,
  Popper,
  FormControl,
  Select,
  MenuItem
} from "@mui/material";
import React from "react";
import CashManagementTableContainer from "./CashManagementTableContainer";
import { accountReceivableRows } from "../cashManagementJson";
import { Stack } from "@mui/material";
import SearchBarCreateOrder from "../../CreateOrder/SearchBarCreateOrder";
import { makeStyles } from "@material-ui/core";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import {
  BellRinging,
  LessThanOrEqual,
  MinusCircle,
  PlusCircle
} from "@phosphor-icons/react";

export interface accountReceivableType {
  name: string;
  address: string;
  mobile: number;
  preference: string;
  orders: number;
  pcs: number;
  net_amount: number;
  balance_pcs: number;
  balance_amount: number;
  first_visit: string;
  last_visit: string;
  registration: string;
}

const useStyles = makeStyles(
  theme => ({
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginLeft: 0,
      "& input": {
        height: "0.8rem"
      }
    },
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
    }
  }),
  { name: "DetailedCashbook" }
);

const columns = [
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "start", marginLeft: 1 }}
      >
        <Checkbox
          color="primary"
          sx={{
            color: "#000",
            "&  svg": {
              color: "rgba(102, 112, 133, 1)"
            }
          }}
        />
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="0px !important"
        >
          {row?.name}
        </Typography>
      </Stack>
    ),
    name: "Name",
    width: "154px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)",
      textAlign: "start !important",
      paddingLeft: "20px !important"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.address}
        </Typography>
      </Stack>
    ),
    name: "Address",
    width: "114px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.mobile}
        </Typography>
      </Stack>
    ),
    name: "Mobile",
    width: "102px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.preference}
        </Typography>
      </Stack>
    ),
    name: "Preference",
    width: "100px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.orders}
        </Typography>
      </Stack>
    ),
    name: "Orders",
    width: "70px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.pcs}
        </Typography>
      </Stack>
    ),
    name: "Pcs",
    width: "70px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.net_amount}
        </Typography>
      </Stack>
    ),
    name: "Net Amount",
    width: "75px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.balance_pcs}
        </Typography>
      </Stack>
    ),
    name: "Balance Pcs",
    width: "75px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.balance_amount}
        </Typography>
      </Stack>
    ),
    name: "Balance Amount",
    width: "75px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.first_visit}
        </Typography>
      </Stack>
    ),
    name: "First Visit",
    width: "90px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.last_visit}
        </Typography>
      </Stack>
    ),
    name: "Last Visit",
    width: "90px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  },
  {
    formatter: (row: accountReceivableType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.registration}
        </Typography>
      </Stack>
    ),
    name: "Registration",
    width: "119px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)"
    },
    stylesBody: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      padding: "0 !important"
    }
  }
];

const SourceFilter = () => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [source, setSource] = React.useState("All");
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
      <ButtonMui
        aria-describedby={id}
        buttonType="secondary"
        className={classes.filterButton}
        onClick={handleClick}
        sx={{
          fontSize: "15.5px",
          height: "40px",
          minWidth: "100px",
          marginLeft: 1
        }}
      >
        {" "}
        {filterApplied ? (
          <>
            <MinusCircle size={22} style={{ marginRight: "8px" }} /> Source:
            <Typography
              sx={{
                fontSize: "15.56px",
                color: "rgba(168, 200, 32, 1)",
                marginLeft: "4px"
              }}
              variant="body1"
            >
              {filterApplied}
            </Typography>
          </>
        ) : (
          <>
            <PlusCircle size={22} style={{ marginRight: "8px" }} /> Source
          </>
        )}
      </ButtonMui>
      <Popper id={id} open={open} anchorEl={anchorEl}>
        <Box
          sx={{
            minWidth: 355,
            background: "#fff",
            padding: "0.8rem 1rem",
            border: "1px solid rgba(220, 223, 228, 1)",
            borderRadius: "9px",
            marginTop: "8px",
            marginLeft: "32px"
          }}
        >
          <FormControl fullWidth>
            <Typography
              variant="body2"
              sx={{
                fontSize: 14,
                fontWeight: 500,
                textAlign: "start",
                marginBottom: 1
              }}
            >
              Source
            </Typography>
            <Select
              labelId="source-select-label"
              value={source}
              onChange={handleChange}
              displayEmpty
              sx={{
                borderRadius: "8px",
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgba(220, 223, 228, 1)" // Focus border color (on click)
                },
                "& .MuiSelect-select": {
                  padding: "10px"
                },
                "& .MuiPaper-root": {
                  border: "1px solid rgba(220, 223, 228, 1) !important", // Dropdown border color
                  borderRadius: "12px !important", // Dropdown border radius
                  overflow: "hidden"
                },
                "& .MuiMenu-paper": {
                  border: "1px solid rgba(220, 223, 228, 1)", // Dropdown border color
                  borderRadius: "12px" // Dropdown border radius
                }
              }}
            >
              <MenuItem value="All">
                <Typography
                  className={source === "All" ? classes.selectedText : ""}
                >
                  All
                </Typography>
              </MenuItem>
              <MenuItem value="Walk in">
                <Typography
                  className={source === "Walk in" ? classes.selectedText : ""}
                >
                  Walk in
                </Typography>
              </MenuItem>
              <MenuItem value="Store">
                <Typography
                  className={source === "Store" ? classes.selectedText : ""}
                >
                  Store
                </Typography>
              </MenuItem>
            </Select>
          </FormControl>
          <ButtonMui
            fullWidth
            buttonType="primary"
            sx={{ marginTop: 2, color: "#FFF" }}
            onClick={handleApplyFilter}
          >
            Apply
          </ButtonMui>
        </Box>
      </Popper>
    </>
  );
};

const AccountReceivable = () => {
  const classes = useStyles();
  const tabs = { count: accountReceivableRows.length, value: "", label: "All" };

  return (
    <Box>
      <Typography
        sx={{
          fontSize: 32,
          fontWeight: 700,
          textAlign: "start",
          marginBottom: 0.4
        }}
        variant="h2"
      >
        Account Receivable
      </Typography>
      <Typography
        sx={{
          fontSize: 16,
          fontWeight: 400,
          textAlign: "start",
          marginBottom: 2,
          color: "#444444"
        }}
        variant="body1"
      >
        This report display: Total Receivables, Customers Business Volume, Total
        Pending Account & Quantity, and compare customers.
      </Typography>
      <Stack
        className={classes.searchHeaders}
        direction={"row"}
        justifyContent={"space-between"}
      >
        <SearchBarCreateOrder
          handleOnChange={() => {}}
          placeholder="Search Customer Name here"
          className={classes.searchBar}
        />
        <Box>
          <ButtonMui
            sx={{ fontSize: "15.5px", marginRight: 1 }}
            buttonType="primary"
          >
            <LessThanOrEqual size={24} style={{ marginRight: "5px" }} />
            Compare
          </ButtonMui>
          <ButtonMui sx={{ fontSize: "15.5px" }} buttonType="primary">
            <BellRinging size={24} style={{ marginRight: "5px" }} /> Set
            Reminder
          </ButtonMui>
        </Box>
      </Stack>
      <CashManagementTableContainer
        rows={accountReceivableRows}
        columns={columns}
        enableLogs={true}
        enableEdit={true}
        tabs={tabs}
        extraFilters={<SourceFilter />}
      />
    </Box>
  );
};

export default AccountReceivable;
