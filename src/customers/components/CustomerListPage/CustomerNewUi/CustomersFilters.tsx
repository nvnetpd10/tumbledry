import * as React from "react";
import {
  Button,
  Chip,
  Divider,
  FormControl,
  OutlinedInput,
  Select,
  MenuItem,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { customerUrl, customerSection, customerListUrl } from "../../../urls";
import { SelectChangeEvent } from "@mui/material/Select";
import { makeStyles } from "@material-ui/core/styles";
import useNavigator from "@saleor/hooks/useNavigator";
import { FilterButton, FilterPopover, useFilterContext } from "./FilterButton";
import { useCustomersSelection } from "./CustomersSelectionContext";
import SearchInput from "../../../../components/SearchBar/SearchInput";
import {
  DownloadSimple,
  Plus,
  TrashSimple
} from "@phosphor-icons/react/dist/ssr";
import { useTheme } from "@material-ui/core/styles";
import useNotifier from "@saleor/hooks/useNotifier";
import { FormattedMessage, useIntl } from "react-intl";


const useStyles = makeStyles(theme => ({
  customButton: {
    color: theme?.palette?.primary?.main,
    padding: 10,
    borderRadius: 10,
    border: "none",
    fontWeight: 500,
    fontSize: 14,
    backgroundColor: "transparent",
    transition: "background-color 0.25s ease",
    "&:hover": {
      backgroundColor: "rgba(99, 91, 255, 0.05)"
    }
  },
  addBtn: {
    width: 108,
    height: "40.5px",
    backgroundColor: "#635BFF",
    border: "1px solid #4E36F5",
    borderRadius: "10px",
    borderColor: "#635BFF",
    fontFamily: "Inter, sans-serif",
    fontSize: "15.56px",
    fontWeight: 400,
    lineHeight: "26.67px",
    textAlign: "center",
    color: "white",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "&:hover": {
      boxShadow: "0px 2px 2px rgba(67, 74, 96, 0.2)" // Adjust the shadow as needed
    }
  },
  exportBtn: {
    width: 112.22,
    height: "40.5px",
    gap: 0,
    borderRadius: "10px",
    border: "2px solid",
    borderColor: `rgba(67, 74, 96, 0.2)`,
    backgroundColor: `rgba(99, 91, 255, 0.08)`,
    fontFamily: "Inter, sans-serif",
    fontSize: "15.56px",
    fontWeight: 500,
    lineHeight: "26.67px",
    textAlign: "center",
    color: "#434A60",
    marginRight: "15px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "&:hover": {
      boxShadow: "0px 4px 4px rgba(67, 74, 96, 0.2)" // Adjust the shadow as needed
    }
  },
  deleteBtn: {
    width: 103.22,
    height: "40.5px",
    gap: 0,
    borderRadius: "10px",
    border: "2px solid",
    borderColor: "#DE3024",
    backgroundColor: "#DE3024",
    fontFamily: "Inter, sans-serif",
    fontSize: "15.56px",
    fontWeight: 500,
    lineHeight: "26.67px",
    textAlign: "center",
    color: "white",
    marginRight: "16px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "&:hover": {
      boxShadow: "0px 4px 4px rgba(67, 74, 96, 0.2)" // Adjust the shadow as needed
    }
  },
  apply: {
    textTransform: "capitalize",
    backgroundColor: theme?.palette?.primary?.main,
    height: 40.33,
    width: "100%",
    border: "none",
    borderRadius: "8.89px",
    borderWidth: "1.11px",
    color: "white",
    marginTop: "18px",
    cursor:"pointer"
  },
  select: {
    height: 42,
    marginBottom: "2px",
    borderRadius: "8px",
    borderColor: theme?.palette?.primary?.main
  }
}));

export interface Filters {
  walletBalance?: string;
  NoOfOrders?: string;
  cashbackExpiry?: string;
  type?: string;
  status?: string;
  length?: number | any;
}

export type SortDir = "asc" | "desc";

export interface CustomersFiltersProps {
  filters?: Filters;
  sortDir?: SortDir;
  onSearchChange?: any;
  placeholder?: string | any;
  initialSearch?: string | any;

}

export function CustomersFilters({
  filters = {},
  onSearchChange,
  placeholder,
  initialSearch,
  sortDir = "desc"
}: CustomersFiltersProps): React.JSX.Element {
  const {
    walletBalance,
    NoOfOrders,
    cashbackExpiry,
    status,
    length,
    type,
  } = filters;
// console.log("customers",customers)
  // The tabs should be generated using API data.
  const intl = useIntl();
  const notify = useNotifier();

  const notifyMyBoy = () => {
    notify({
      status: "error",
      text: intl.formatMessage({
        defaultMessage: "U are not Authorized to Block a Customer",
        description: "You'll be notified when campaign arrives."
      })
    });
  };

  const tabs = [{ label: "All", value: "", count: length }] as const;

  const navigate = useNavigator();

  const selection = useCustomersSelection();

  const updateSearchParams = React.useCallback(
    (newFilters: Filters, newSortDir: SortDir): void => {
      const searchParams = new URLSearchParams();

      if (newSortDir === "asc") {
        searchParams.set("sortDir", newSortDir);
      }

      if (newFilters.status) {
        searchParams.set("status", newFilters.status);
      }

      if (newFilters.walletBalance) {
        searchParams.set("walletBalance", newFilters.walletBalance);
      }
      if (newFilters.NoOfOrders) {
        searchParams.set("NoOfOrders", newFilters.NoOfOrders);
      }

      if (newFilters.cashbackExpiry) {
        searchParams.set("cashbackExpiry", newFilters.cashbackExpiry);
      }

      if (newFilters.type) {
        searchParams.set("type", newFilters.type);
      }

      const urlParams = searchParams.toString();
      const encodedUrlParams = urlParams.replace(/\+/g, "%20");

      navigate(`/customers?${encodedUrlParams}`);
    },
    [navigate]
  );

  const handleClearFilters = React.useCallback(() => {
    updateSearchParams({}, sortDir);
  }, [updateSearchParams, sortDir]);

  const handleStatusChange = React.useCallback(
    (_: React.SyntheticEvent, value: string) => {
      updateSearchParams({ ...filters, status: value }, sortDir);
    },
    [updateSearchParams, filters, sortDir]
  );

  const handleWalletBalanceChange = React.useCallback(
    (value?: string) => {
      updateSearchParams({ ...filters, walletBalance: value }, sortDir);
    },
    [updateSearchParams, filters, sortDir]
  );

  const handleNoOfOrdersChange = React.useCallback(
    (value?: string) => {
      updateSearchParams({ ...filters, NoOfOrders: value }, sortDir);
    },
    [updateSearchParams, filters, sortDir]
  );

  const handleCashbackExpiryChange = React.useCallback(
    (value?: string) => {
      updateSearchParams({ ...filters, cashbackExpiry: value }, sortDir);
    },
    [updateSearchParams, filters, sortDir]
  );

  const handleTypeChange = React.useCallback(
    (value?: string) => {
      updateSearchParams({ ...filters, type: value }, sortDir);
    },
    [updateSearchParams, filters, sortDir]
  );

  const handleSortChange = React.useCallback(
    (event: SelectChangeEvent) => {
      updateSearchParams(filters, event.target.value as SortDir);
    },
    [updateSearchParams, filters]
  );

  const hasFilters =
    status || walletBalance || NoOfOrders || cashbackExpiry || type;
  const theme = useTheme();
  const classes = useStyles();
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingLeft: "15px",
          paddingRight: "15px"
        }}
      >
        <Tabs
          onChange={handleStatusChange}
          aria-label="basic tabs example"
          indicatorColor="primary"
          textColor="primary"
          sx={{
            fontFamily: "Inter",
            fontSize: 15.56,
            fontWeight: 500,
            lineHeight: 24.42,
            textAlign: "left",
            textTransform: "capitalize",
            "& .MuiTabs-indicator": {
              height: 4, // increase the thickness of the line
              color: theme?.palette?.primary?.main,
              backgroundColor: theme?.palette?.primary?.main,
              textTransform: "capitalize",
              left: "25px"
            },
            "& .MuiTab-root.Mui-selected": {
              fontWeight: 500,
              color: theme?.palette?.primary?.main,
              textTransform: "capitalize",
              lineHeight: "24.42px",
              left: "25px"
            }
          }}
          value={status || ""}
          variant="scrollable"
        >
          {tabs.map(tab => (
            <Tab
              icon={
                <Chip
                  label={tab.count}
                  size="small"
                  sx={{
                    width: "auto",
                    height: 26.67,
                    fontWeight: 500,
                    color: "#212636",
                    padding: "3.33px 4.44px",
                    borderRadius: "8.89px",
                    fontSize: "14.44px",
                    letterSpacing: "0.18px",
                    backgroundColor: "#F1F1F4",
                    fontFamily: "Inter"
                  }}
                />
              }
              iconPosition="end"
              key={tab.value}
              label={tab.label}
              tabIndex={0}
              value={tab.value}
              sx={{fontFamily: "Inter"}}
            />
          ))}
        </Tabs>
        {/* add & export btn */}
        {/* <div style={{ display: "flex", flexDirection: "row" }}>
          <button className={classes.exportBtn}>
            <DownloadSimple
              style={{
                cursor: "pointer",
                marginRight: "10px",
                fontSize: "large"
              }}
              weight="bold"
            />
            <span>Export</span>
          </button>
          <button className={classes.addBtn}>
            <Plus
              style={{
                cursor: "pointer",
                color: "white",
                marginRight: "10px",
                fontSize: "large"
              }}
              weight="bold"
            />
            <span>Import</span>
          </button>
        </div> */}
      </div>
      <Divider />
      <Stack
        direction="column"
        spacing={2}
        sx={{ flexWrap: "wrap", px: "15px", py: 2 }}
      >
        <SearchInput
          initialSearch={initialSearch}
          placeholder={placeholder}
          onSearchChange={onSearchChange}
        />
        <Stack direction="row" sx={{ alignItems: "center", flexWrap: "wrap" }}>
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", flex: "1 1 auto", flexWrap: "wrap" }}
          >
            {/* <FilterButton
              displayValue={walletBalance ? "Applied" : ""}
              label="wallet Balance"
              onFilterApply={value => {
                handleWalletBalanceChange(value as string);
              }}
              onFilterDelete={() => {
                handleWalletBalanceChange();
              }}
              popover={<WalletBalanceFilterPopover />}
              value={walletBalance}
            /> */}
            {/* <FilterButton
              displayValue={NoOfOrders ? "Applied" : ""}
              label="Number Of Orders"
              onFilterApply={value => {
                handleNoOfOrdersChange(value as string);
              }}
              onFilterDelete={() => {
                handleNoOfOrdersChange();
              }}
              popover={<NoOfOrdersFilterPopover />}
              value={NoOfOrders}
            /> */}
            {/* <FilterButton
                displayValue={cashbackExpiry ? "Applied" : ""}
                label="CashbackExpiry"
                onFilterApply={(value) => {
                  handleCashbackExpiryChange(value as string);
                }}
                onFilterDelete={() => {
                  handleCashbackExpiryChange();
                }}
                popover={<CashbackExpiryFilterPopover />}
                value={cashbackExpiry}
              /> */}
            {/* <FilterButton
                displayValue={type ? "Applied" : ""}
                label="Type"
                onFilterApply={(value) => {
                  handleTypeChange(value as string);
                }}
                onFilterDelete={() => {
                  handleTypeChange();
                }}
                popover={<TypeFilterPopover />}
                value={type}
              /> */}

            {hasFilters ? (
              <button
                className={classes.customButton}
                onClick={handleClearFilters}
              >
                Clear filters
              </button>
            ) : null}
          </Stack>
          {selection.selectedAny ? (
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center", marginRight: "16px" }}
            >
              <Typography color="text.secondary" variant="body2">
                {selection.selected.size} selected
              </Typography>
              <button className={classes.deleteBtn} color="error" 
              onClick={() => {
                  navigate(
                    customerListUrl({
                      action: "remove"
                    })
                  );
                  notifyMyBoy();
                }}>
                <TrashSimple
                  style={{
                    cursor: "pointer",
                    marginRight: "10px",
                    fontSize: "larger"
                  }}
                  weight="bold"
                  color="white"
                />
                <span>Block</span>
              </button>
            </Stack>
          ) : null}

          {/* ********** newest/ oldest sort ********** */}
          {/* <Divider
            flexItem
            orientation="vertical"
            sx={{ display: { xs: "none", lg: "block", marginRight: "17px" } }}
          /> */}
          {/* <Select
            name="sort"
            onChange={handleSortChange}
            sx={{
              width: 133.33,
              height: 46.67,
              gap: 0,
              borderRadius: "8.89px",
              borderWidth: "1.11px",
              "& .MuiSelect-outlined-root.Mui-focused .MuiSelect-outlined-notchedOutline": {
                borderColor: theme.palette.primary.main
              }
            }}
            value={sortDir}
          >
            <MenuItem value="desc">Newest</MenuItem>
            <MenuItem value="asc">Oldest</MenuItem>
          </Select> */}
        </Stack>
      </Stack>
    </div>
  );
}

function WalletBalanceFilterPopover(): React.JSX.Element {
  const theme = useTheme();
  const classes = useStyles();
  const {
    anchorEl,
    onApply,
    onClose,
    open,
    value: initialValue
  } = useFilterContext();
  const [value, setValue] = React.useState<string>("");

  React.useEffect(() => {
    setValue((initialValue as string | undefined) || "");
  }, [initialValue]);

  return (
    <FilterPopover
      anchorEl={anchorEl}
      onClose={onClose}
      open={open}
      title="Wallet Balance"
    >
      <FormControl>
        <Select
          name="sort"
          className={classes.select}
          onChange={event => {
            setValue(event.target.value);
          }}
          onKeyUp={event => {
            if (event.key === "Enter") {
              onApply(value);
            }
          }}
          value={value ? value : "50"}
        >
          <MenuItem value="50">More than 50</MenuItem>
          <MenuItem value="Between 50 and 100">Between 50 and 100</MenuItem>
          <MenuItem value="200">More than 200</MenuItem>
        </Select>
      </FormControl>
      <button
        className={classes.apply}
        onClick={() => {
          onApply(value);
        }}
        variant="contained"
      >
        Apply
      </button>
    </FilterPopover>
  );
}
function NoOfOrdersFilterPopover(): React.JSX.Element {
  const theme = useTheme();
  const classes = useStyles();
  const {
    anchorEl,
    onApply,
    onClose,
    open,
    value: initialValue
  } = useFilterContext();
  const [value, setValue] = React.useState<string>("");

  React.useEffect(() => {
    setValue((initialValue as string | undefined) || "");
  }, [initialValue]);

  return (
    <FilterPopover
      anchorEl={anchorEl}
      onClose={onClose}
      open={open}
      title="Number of Orders"
    >
      <FormControl>
        <Select
          name="sort"
          className={classes.select}
          onChange={event => {
            setValue(event.target.value);
          }}
          onKeyUp={event => {
            if (event.key === "Enter") {
              onApply(value);
            }
          }}
          value={value ? value : "1"}
        >
          <MenuItem value="1">One Order (exact to 1)</MenuItem>
          <MenuItem value="2">Repeat Order (2 or more than 2 order)</MenuItem>
          <MenuItem value="3">Frequent (3 or more than 3 order)</MenuItem>
          <MenuItem value="0">No Order (exact to 0)</MenuItem>
        </Select>
      </FormControl>
      <button
        className={classes.apply}
        onClick={() => {
          onApply(value);
        }}
        variant="contained"
      >
        Apply
      </button>
    </FilterPopover>
  );
}
function CashbackExpiryFilterPopover(): React.JSX.Element {
  const theme = useTheme();
  const classes = useStyles();
  const {
    anchorEl,
    onApply,
    onClose,
    open,
    value: initialValue
  } = useFilterContext();
  const [value, setValue] = React.useState<string>("");

  React.useEffect(() => {
    setValue((initialValue as string | undefined) || "");
  }, [initialValue]);

  return (
    <FilterPopover
      anchorEl={anchorEl}
      onClose={onClose}
      open={open}
      title="Cashback Expiry"
    >
      <FormControl>
        <Select
          name="sort"
          className={classes.select}
          onChange={event => {
            setValue(event.target.value);
          }}
          onKeyUp={event => {
            if (event.key === "Enter") {
              onApply(value);
            }
          }}
          value={value ? value : "7"}
        >
          <MenuItem value="7">Less than 7 days</MenuItem>
          <MenuItem value="Between 7 to 15 days">Between 7 to 15 days</MenuItem>
          <MenuItem value="Between 15 to 30 days  ">
            Between 15 to 30 days{" "}
          </MenuItem>
          <MenuItem value="20">More than 30 days</MenuItem>
        </Select>
      </FormControl>
      <button
        className={classes.apply}
        onClick={() => {
          onApply(value);
        }}
        variant="contained"
      >
        Apply
      </button>
    </FilterPopover>
  );
}
function TypeFilterPopover(): React.JSX.Element {
  const theme = useTheme();
  const classes = useStyles();
  const {
    anchorEl,
    onApply,
    onClose,
    open,
    value: initialValue
  } = useFilterContext();
  const [value, setValue] = React.useState<string>("");

  React.useEffect(() => {
    setValue((initialValue as string | undefined) || "");
  }, [initialValue]);

  return (
    <FilterPopover
      anchorEl={anchorEl}
      onClose={onClose}
      open={open}
      title="Type"
    >
      <FormControl>
        <Select
          name="sort"
          className={classes.select}
          onChange={event => {
            setValue(event.target.value);
          }}
          onKeyUp={event => {
            if (event.key === "Enter") {
              onApply(value);
            }
          }}
          value={value ? value : "Signup"}
        >
          <MenuItem value="Signup">Signup</MenuItem>
          <MenuItem value="Referral">Referral</MenuItem>
          <MenuItem value="Direct">Direct</MenuItem>
        </Select>
      </FormControl>
      <button
        className={classes.apply}
        onClick={() => {
          onApply(value);
        }}
        variant="contained"
      >
        Apply
      </button>
    </FilterPopover>
  );
}
