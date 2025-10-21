"use client";

import * as React from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import OutlinedInput from "@mui/material/OutlinedInput";
import Select from "@mui/material/Select";
import { SelectChangeEvent } from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import useNavigator from "@saleor/hooks/useNavigator";
import { FilterButton, FilterPopover, useFilterContext } from "./FilterButton";
import { useTransactionLogsSelection } from "./TransactionLogsSelectionContext";
import { MenuItem } from "@mui/material";
import { useTheme } from "@material-ui/core/styles";
import { makeStyles } from "@material-ui/core/styles";
import { DownloadSimple } from "@phosphor-icons/react";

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
    fontWeight: 400,
    lineHeight: "26.67px",
    textAlign: "center",
    color: "#434A60",
    marginRight: "15px",
    cursor: "pointer",
    "&:hover": {
      boxShadow: "0px 4px 4px rgba(67, 74, 96, 0.2)" // Adjust the shadow as needed
    }
  }
}));

export interface Filters {
  NoOfOrders?: string;
  walletBalance?: string;
  comment?: string;
  status?: string;
  length?: number | any;
}

export type SortDir = "asc" | "desc";

export interface TransactionLogsFiltersProps {
  filters?: Filters;
  sortDir?: SortDir;
}

export function TransactionLogsFilters({
  filters = {},
  sortDir = "desc"
}: TransactionLogsFiltersProps): React.JSX.Element {
  const { walletBalance, NoOfOrders, comment, status, length } = filters;

  // The tabs should be generated using API data.
  const tabs = [
    { label: "All", value: "", count: length }
    // { label: 'Active', value: 'active', count: 3 },
    // { label: 'Pending', value: 'pending', count: 1 },
    // { label: 'Blocked', value: 'blocked', count: 1 },
  ] as const;

  const navigate = useNavigator();

  const selection = useTransactionLogsSelection();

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
      if (newFilters.comment) {
        searchParams.set("comment", newFilters.comment);
      }

      const urlParams = searchParams.toString();
      const encodedUrlParams = urlParams.replace(/\+/g, "%20");

      navigate(`/storecredit?${encodedUrlParams}`);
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

  const handleCommentChange = React.useCallback(
    (value?: string) => {
      updateSearchParams({ ...filters, comment: value }, sortDir);
    },
    [updateSearchParams, filters, sortDir]
  );

  const handleSortChange = React.useCallback(
    (event: SelectChangeEvent) => {
      updateSearchParams(filters, event.target.value as SortDir);
    },
    [updateSearchParams, filters]
  );

  const hasFilters = walletBalance || NoOfOrders || comment;
  const theme = useTheme();
  const classes = useStyles();
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingLeft: "25px",
          paddingRight: "25px",
          alignItems: "center"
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
                    font: "inter",
                    fontSize: "14.44px",
                    letterSpacing: "0.18px",
                    backgroundColor: "#F1F1F4",
                    fontFamily:"inter"
                  }}
                />
              }
              iconPosition="end"
              key={tab.value}
              label={tab.label}
              tabIndex={0}
              value={tab.value}
              sx={{
                fontFamily: "Inter"
              }}
            />
          ))}
        </Tabs>
        {/* <button className={classes.exportBtn}>
          <DownloadSimple style={{ fontSize: "larger", marginRight: "10px" }} />
          <span>Export</span>
        </button> */}
      </div>
      <Divider />
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", flexWrap: "wrap", px: 3, py: 1 }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", flex: "1 1 auto", flexWrap: "wrap" }}
        >
          {/* <FilterButton
            displayValue={NoOfOrders ? "Applied" : ""}
            label="Created Orders"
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
            displayValue={comment ? "Applied" : ""}
            label="Comment"
            onFilterApply={value => {
              handleCommentChange(value as string);
            }}
            onFilterDelete={() => {
              handleCommentChange();
            }}
            popover={<CommentFilterPopover />}
            value={comment}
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
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography color="text.secondary" variant="body2">
              {selection.selected.size} selected
            </Typography>
            <Button color="error" variant="contained">
              Delete
            </Button>
          </Stack>
        ) : null}
        <Divider
          flexItem
          orientation="vertical"
          sx={{ display: { xs: "none", lg: "block", marginRight: "17px" } }}
        />
        {/* <Select
          name="sort"
          onChange={handleSortChange}
          sx={{
            width: 133.33,
            height: 46.67,
            gap: 0,
            borderRadius: "8.89px",
            borderWidth: "1.11px"
          }}
          value={sortDir}
        >
          <MenuItem value="desc">Newest</MenuItem>
          <MenuItem value="asc">Oldest</MenuItem>
        </Select> */}
      </Stack>
    </div>
  );
}

function NoOfOrdersFilterPopover(): React.JSX.Element {
  const theme = useTheme();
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
      title="Created Orders"
    >
      <FormControl>
        <Select
          name="sort"
          style={{
            height: 42,
            marginBottom: "2px",
            borderRadius: "8px",
            borderColor: theme?.palette?.primary?.main
          }}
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
        style={{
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
        }}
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
          style={{
            height: 42,
            marginBottom: "2px",
            borderRadius: "8px",
            borderColor: theme?.palette?.primary?.main
          }}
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
        style={{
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
        }}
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
function CommentFilterPopover(): React.JSX.Element {
  const theme = useTheme();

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
      title="Comment"
    >
      <FormControl>
        <Select
          name="sort"
          style={{
            height: 42,
            marginBottom: "2px",
            borderRadius: "8px",
            borderColor: theme?.palette?.primary?.main
          }}
          onChange={event => {
            setValue(event.target.value);
          }}
          onKeyUp={event => {
            if (event.key === "Enter") {
              onApply(value);
            }
          }}
          value={value ? value : "Wallet Points Expired"}
        >
          <MenuItem value="Wallet Points Expired">
            Wallet Points Expired
          </MenuItem>
          <MenuItem value="Point Redeemed by User">
            Point Redeemed by User
          </MenuItem>
          <MenuItem value="Anniversary Cashback">
            Anniversary Cashback{" "}
          </MenuItem>
          <MenuItem value="Birthday Cashback">Birthday Cashback</MenuItem>
          <MenuItem value="Referral Cashback">Referral Cashback</MenuItem>
        </Select>
      </FormControl>
      <button
        style={{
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
        }}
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
