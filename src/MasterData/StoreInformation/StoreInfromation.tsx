import React, { FC, useCallback, useEffect, useState } from "react";
import { useHistory } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Avatar,
  useTheme,
  Button,
  TextField,
  InputAdornment
} from "@mui/material";
import { makeStyles } from "@material-ui/core";
import SearchBarMui from "@saleor/components/SearchBarMui/SearchBarMui";
import DataTable from "@saleor/components/DataTable/DataTable";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
// import SearchIconSvg from "@saleor/_assets/svgIcons/SearchIconSvg";
import SearchIconSvgNew from "./SearchIconSvgNew";
import { useServiceList } from "./queries";
import { isUserAdmin } from "@saleor/misc";
import useUser from "@saleor/hooks/useUser.ts";
import { ServiceActions } from "../components/ServiceActions";
import TablePagination from "@mui/material/TablePagination";
import { debounce } from "lodash";
import { CaretRight, Plus } from "@phosphor-icons/react";
import FilterSelectMui from "../../components/FilterSelect/CommonFilter";
import { defaultThumbnail } from "../constants";
import { CaretDown, MagnifyingGlass } from "@phosphor-icons/react";

interface StoreInformationTypes {
  thumbnail: {
    url: string;
    alt: string;
  };
  name: string;
  subServiceName: string;
  serviceCode: string;
  serviceType: string;
  tat: string;
  tatExpress: string;
  action: string[];
}

const useStyles = makeStyles(
  theme => ({
    searchBar: {
      fontWeight: 400,
      fontSize: "14px !important",
      color: "rgba(99, 99, 99, 1)",
      fontFamily: "Poppins !important",
      width: "500px",
      height: "40px",
      borderRadius: "12px",
      border: "1px solid rgba(0,0,0,1)",
      padding: "8px 16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      boxSizing: "border-box",
      gap: "10px",

      "& input": {
        border: "none",
        outline: "none",
        flex: 1,
        fontSize: "14px",
        fontWeight: 400,
        background: "transparent",
        height: "0.3rem",
        paddingLeft: "4px !important",
        color: "rgba(99, 99, 99, 1)"
      },

      "& svg": {
        color: "rgba(0, 0, 0, 1)"
      }
    },

    searchHeaders: {
      alignItems: "center",
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column !important",
        marginBottom: "0.5rem"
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
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "14px !important",
        fontWeight: 400,
        fontFamily: "Poppins",
        color: "rgba(0,0,0, 1) !important"
      }
    },
    container: {
      backgroundColor: "#fff",
      borderRadius: "1rem",
      marginTop: "1rem",
      border: "1.11px solid rgba(220, 223, 228, 1)"
    },
    containerBox: {
      padding: "0 1rem",
      [theme.breakpoints.down("sm")]: {
        padding: "0 0.5rem"
      }
    },
    filterBox: {
      padding: "0 25px",
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem 10px"
      }
    },
    Buttons: {
      [theme.breakpoints.down("sm")]: {
        display: "flex"
      }
    },
    filterButtonContainer: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "start",
      gap: "0.5rem",
      [theme.breakpoints.down("sm")]: {
        position: "relative",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "start",
        flexWrap: "wrap",
        gap: "0.5rem"
      }
    },
    userLogs: {
      fontSize: "15.56px",
      color: "rgba(168, 200, 32, 1)",
      [theme.breakpoints.down("sm")]: {
        fontSize: "10px",
        textAlign: "end"
      }
    },
    dateRangePicker: {},
    datePickerOverlay: {
      position: "absolute",
      display: "flex",
      alignItems: "center",
      marginBottom: "10px",
      flexDirection: "column",
      zIndex: 3,
      [theme.breakpoints.down("sm")]: {
        boxShadow: "5px 5px 2px rgba(67, 74, 96, 0.5)",
        maxHeight: "500px",
        overflowY: "scroll",
        top: 0,
        "& [class*='materialui-daterange-picker-makeStyles-header']": {
          padding: "20px 15px"
        },
        "& [class*='materialui-daterange-picker-makeStyles-headerItem']": {
          padding: "0"
        }
      },

      "& .MuiPaper-elevation5": {
        border: "1px solid rgba(67, 74, 96, 0.5)",
        borderRadius: "8px"
      },

      "& [class*='materialui-daterange-picker-MuiMenu-paper']": {
        maxHeight: "calc(100% - 200px)",
        top: "140px !important"
      },

      "& [class*='MuiGrid-wrap-xs-nowrap']": {
        [theme.breakpoints.down("sm")]: {
          flexDirection: "column"
        }
      },
      "& [class*='makeStyles-filled']": {
        backgroundColor: theme.palette.primary.main
      },
      "& [class*='makeStyles-highlighted']": {
        backgroundColor: "rgba(238, 255, 166, 1)"
      },
      "& [class*='MuiListItem-button']:focus": {
        backgroundColor: theme.palette.primary.main
      },
      "& [class*='MuiListItem-root'][class*='MuiListItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='materialui-daterange-picker-MuiMenuItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='MuiListItem-button']:hover": {
        backgroundColor: `${theme.palette.primary.main} !important`
      }
    }
  }),
  { name: "StoreInformation" }
);

const StoreInformation: FC = () => {
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const classes = useStyles();
  const theme = useTheme();
  const history = useHistory();

  const [filters, setFilters] = useState({
    tat: "All",
    serviceType: "All"
  });
  const [searchText, setSearchText] = useState(""); // <-- add this

  const [search, setSearch] = useState<string>("");
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [page, setPage] = useState<number>(0);

  const debounceSearchHandler = useCallback(
    debounce((search: string) => {
      setSearch(search);
    }, 300),
    []
  );

  // Move useServiceList hook BEFORE using its data
  const {
    data: serviceListData,
    loading: serviceListLoading,
    refetch: serviceListRefetch,
    error: serviceListError,
    loadMore: serviceListLoadMore
  } = useServiceList({
    displayLoader: true,
    variables: {
      first: rowsPerPage,
      filter: {
        search: search,
        ...(filters?.serviceType && filters.serviceType !== "All"
          ? { serviceType: filters.serviceType }
          : {})
      }
    }
  });

  // Now define variables that depend on serviceListData
  const allRows =
    serviceListData?.serviceUnits?.edges?.map(service => {
      const node = service?.node;
      let serviceType = node?.serviceType;

      if (serviceType === "PRIMARY") {
        serviceType = "Primary";
      } else if (serviceType === "SUB_SERVICE") {
        serviceType = "Sub-Service";
      } else if (serviceType === "TOP_UP") {
        serviceType = "Top-Up";
      }

      return { ...node, serviceType };
    }) || [];

  const pagination = serviceListData?.serviceUnits?.pageInfo || {};
  const totalCount = serviceListData?.serviceUnits?.totalCount || 0;

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    if (totalRows > allRows?.length && pagination?.hasNextPage) {
      serviceListLoadMore(
        (previousResults: any, fetchMoreResult: any) => ({
          serviceUnits: {
            ...fetchMoreResult?.serviceUnits,
            edges: [
              ...previousResults?.serviceUnits?.edges,
              ...fetchMoreResult?.serviceUnits?.edges
            ]
          }
        }),
        {
          first: rowsPerPage,
          after: pagination?.endCursor
        }
      );
    }
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);
    if (allRows?.length < rowsPerPageNew && pagination?.hasNextPage) {
      const rowsDiff = rowsPerPageNew - rowsPerPage;
      serviceListLoadMore(
        (previousResults: any, fetchMoreResult: any) => ({
          serviceUnits: {
            ...fetchMoreResult?.serviceUnits,
            edges: [
              ...previousResults?.serviceUnits?.edges,
              ...fetchMoreResult?.serviceUnits?.edges
            ]
          }
        }),
        {
          first: rowsDiff,
          after: pagination?.endCursor
        }
      );
    }
    setRowsPerPage(rowsPerPageNew);
    setPage(0);
  };

  // Apply client-side TAT filtering
  const filteredRows = React.useMemo(() => {
    let rows = allRows;

    if (filters.tat && filters.tat !== "All") {
      rows = rows.filter(row => {
        const rowTat = parseInt(row.tat, 10);
        const filterTat = parseInt(filters.tat, 10);
        return rowTat === filterTat;
      });
    }

    if (filters.serviceType && filters.serviceType !== "All") {
      rows = rows.filter(row => {
        const serviceTypeMap = {
          PRIMARY: "Primary",
          SUBSERVICE: "Sub-Service",
          TOPUP: "Top-Up"
        };

        const filterDisplayValue =
          serviceTypeMap[filters.serviceType] || filters.serviceType;
        return row.serviceType === filterDisplayValue;
      });
    }

    if (search && search.trim() !== "") {
      const searchLower = search.toLowerCase();
      rows = rows.filter(
        row =>
          row?.name?.toLowerCase().includes(searchLower) ||
          row?.serviceCode?.toLowerCase().includes(searchLower) ||
          row?.serviceType?.toLowerCase().includes(searchLower) // <-- added this
      );
    }

    return rows;
  }, [allRows, filters.tat, filters.serviceType, search]);

  // Calculate visible rows from filtered data
  const visibleRows = React.useMemo(
    () =>
      [...filteredRows]?.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage, filteredRows]
  );

  // Generate TAT options from all available data
  const tatOptions = React.useMemo(() => {
    return Array.from(
      new Set(allRows?.map(row => row.tat).filter(Boolean))
    ).reduce((acc, tat) => {
      const numericTat = parseInt(tat, 10);
      acc[`${numericTat} days`] = String(numericTat);
      return acc;
    }, {});
  }, [allRows]);

  const getRowStyle = (
    rowIndex: number,
    key?: string
  ): React.CSSProperties => ({
    fontSize: "14px",
    fontWeight: 400,
    color: "#454545",
    textAlign: "left",
    backgroundColor: rowIndex % 2 === 0 ? "rgba(254, 247, 237, 1)" : "#fff",
    padding: "11px 16px",
    fontFamily: "Poppins, sans-serif"
  });

  const headStyle = (key?: string): React.CSSProperties => ({
    fontSize: "14px",
    fontWeight: 500,
    color: "#454545",
    textAlign: "left",
    backgroundColor: "rgb(246, 247, 249)",
    padding: "11px 16px",
    fontFamily: "Poppins, sans-serif"
  });

  const getColumns = (isAdmin: boolean) => {
    const headStyle = {
      fontSize: "14px",
      fontWeight: 600,
      color: "rgba(0, 0, 0, 1)",
      fontFamily: "Poppins, sans-serif"
    };
    const ClickedDataTextStyle = {
      fontSize: "14px",
      fontWeight: 500,
      color: "rgba(0, 0, 0, 1)",
      fontFamily: "Poppins, sans-serif"
    };
    const ClickedDataTextStyleTwo = {
      fontSize: "14px",
      fontWeight: 600,
      color: "rgba(0, 0, 0, 1)",
      fontFamily: "Poppins, sans-serif"
    };

    const dataTextStyle = {
      fontSize: "14px",
      fontWeight: 400,
      color: "rgba(0, 0, 0, 1)",
      fontFamily: "Poppins, sans-serif"
    };

    const columns = [
      {
        name: "Service Name",
        key: "name",
        width: "200px",
        formatter: (row: StoreInformationTypes) => (
          <Typography
            sx={{
              ...ClickedDataTextStyle,
              textDecoration: "underline",
              cursor: "pointer"
            }}
            onClick={() =>
              history.push(
                `/master-data/store-information/edit-service/${row?.id}`
              )
            }
          >
            {row?.name}
          </Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "Ser. Code",
        key: "serviceCode",
        width: "170px",
        formatter: (row: StoreInformationTypes) => (
          <Typography sx={dataTextStyle}>{row?.serviceCode}</Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "Sub Ser. Name",
        key: "subServiceName",
        width: "200px",
        formatter: (row: StoreInformationTypes) => (
          <Typography sx={dataTextStyle}>{row?.subServiceName}</Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "Service Type",
        key: "serviceType",
        width: "170px",
        formatter: (row: StoreInformationTypes) => (
          <Typography sx={dataTextStyle}>{row?.serviceType}</Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "TAT",
        key: "tat",
        width: "150px",
        formatter: (row: StoreInformationTypes) => (
          <Typography sx={dataTextStyle}>
            {row?.tat
              ? `${String(parseInt(row?.tat, 10)).padStart(2, "0")} days`
              : ""}
          </Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "Express TAT",
        key: "tatExpress",
        width: "200px",
        formatter: (row: StoreInformationTypes) => (
          <Typography sx={dataTextStyle}>
            {row?.tatExpress
              ? `${String(parseInt(row?.tatExpress, 10)).padStart(2, "0")} days`
              : ""}
          </Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "Active On Stores",
        width: "120px",
        formatter: (row: StoreInformationTypes) => (
          <Typography
            sx={{
              ...ClickedDataTextStyleTwo,
              textDecoration: "underline",
              cursor: "pointer"
            }}
          >
            500
          </Typography>
        ),
        stylesHead: {
          fontSize: "14px",
          fontWeight: 600,
          color: "rgba(0, 0, 0, 1) !important",
          fontFamily: "Poppins, sans-serif"
        }
      }
    ];

    return columns;
  };

  const handleAddServiceClick = () => {
    history.push("/master-data/store-information/add-new-service");
  };
  const handleServiceSeqClick = () => {
    history.push("/master-data/service-sequence");
  };

  // Reset page when filters change
  useEffect(() => {
    setPage(0);
  }, [filters, search]);

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        padding: "16px 0px 0px 0",
        borderRadius: "1rem"
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
        sx={{
          width: "100%",
          gap: 2,
          [theme.breakpoints.down("md")]: {
            flexDirection: "column",
            gap: 2
          }
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
            minWidth: "300px",
            maxWidth: "450px",
            flex: "1 1 auto"
          }}
        >
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search by service name, code or type"
            value={searchText}
            onClick={e => e.stopPropagation()}
            onKeyDown={e => e.stopPropagation()}
            onChange={event => {
              const val = event.target.value;
              setSearchText(val);
              debounceSearchHandler(val);
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Box width={"28px"} height={"28px"}>
                    <SearchIconSvgNew />
                  </Box>
                </InputAdornment>
              )
            }}
            inputProps={{
              style: {
                color: "rgba(99, 99, 99, 1)",
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: "Poppins !important"
              }
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                fontFamily: "Poppins !important",
                "& fieldset": { border: "1px solid rgba(0, 0, 0, 1)" }, // default border
                "&:hover fieldset": { borderColor: "rgba(0, 0, 0, 1)" }, // hover border
                "&.Mui-focused fieldset": { borderColor: "rgba(0, 0, 0, 1)" } // focused border
              },
              "& .MuiOutlinedInput-input": { padding: "10px 14px" }
            }}
          />

          <Stack direction="row" spacing={1} flexWrap="wrap">
            <FilterSelectMui
              label="TAT"
              items={{ All: "All", ...tatOptions }}
              value={filters.tat ?? null}
              variant="outlined"
              renderValue={selected => {
                const displayLabel =
                  Object.keys({ All: "All", ...tatOptions }).find(
                    key => ({ All: "All", ...tatOptions }[key] === selected)
                  ) || "All";

                return (
                  <span
                    style={{
                      fontWeight: 600,
                      fontFamily: "Poppins, sans-serif",
                      fontSize: "12px"
                    }}
                  >
                    TAT: {displayLabel}
                  </span>
                );
              }}
              onChange={e => {
                const value = e.target.value;
                setFilters(prev => {
                  const updated = { ...prev };
                  if (value === "All" || value == null) {
                    delete updated.tat;
                  } else {
                    updated.tat = String(value);
                  }
                  return updated;
                });
              }}
              sx={{
                minWidth: "120px",
                height: "36px",
                borderRadius: "10px",
                border: "1px solid rgba(176, 176, 176, 1)",
                "& .MuiSelect-select": {
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: "12px",
                  paddingRight: "32px", // gives spacing before arrow
                  color: "rgba(0,0,0,1)"
                },
                "& fieldset": { border: "none" },
                "& .MuiSvgIcon-root": {
                  color: "rgba(0,0,0,1)",
                  fontSize: "16px",
                  right: "8px" // controls arrow spacing
                }
              }}
            />

            <FilterSelectMui
              label="Service"
              items={{
                All: "All",
                Primary: "PRIMARY",
                "Sub-Service": "SUBSERVICE",
                "Top-Up": "TOPUP"
              }}
              value={filters.serviceType || "All"}
              variant="outlined"
              renderValue={selected => {
                const items = {
                  All: "All",
                  Primary: "PRIMARY",
                  "Sub-Service": "SUBSERVICE", // 👈 match exactly
                  "Top-Up": "TOPUP"
                };

                const displayLabel =
                  Object.keys(items).find(key => items[key] === selected) ||
                  "All";

                return (
                  <span
                    style={{
                      fontWeight: 600,
                      fontFamily: "Poppins, sans-serif",
                      fontSize: "12px"
                    }}
                  >
                    Service: {displayLabel}
                  </span>
                );
              }}
              onChange={e => {
                const value = e.target.value;
                setFilters(prev => ({
                  ...prev,
                  serviceType: value || "All"
                }));
              }}
              sx={{
                minWidth: "120px",
                height: "36px",
                borderRadius: "10px",
                border: "1px solid rgba(176, 176, 176, 1)",
                "& .MuiSelect-select": {
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: "12px",
                  paddingRight: "32px", // gives spacing before arrow
                  color: "rgba(0,0,0,1)"
                },
                "& fieldset": { border: "none" },
                "& .MuiSvgIcon-root": {
                  color: "rgba(0,0,0,1)",
                  fontSize: "16px",
                  right: "8px" // controls arrow spacing
                }
              }}
            />
          </Stack>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: "0.8rem",
            flexShrink: 0
          }}
        >
          <Button
            onClick={handleServiceSeqClick}
            sx={{
              width: "180px", // fixed width
              border: "1px solid #E77A50",
              color: "#E77A50",
              borderRadius: "10px",
              padding: "8px 16px",
              fontSize: "14px",
              fontFamily: "Poppins",

              fontWeight: 600,
              textTransform: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between", // spaces text + icon evenly
              gap: "6px",
              backgroundColor: "#FFECE6",
              "&:hover": {
                backgroundColor: "#FFECE6",
                border: "1px solid #E77A50"
              }
            }}
          >
            Set Services Seq <Plus size={16} weight="bold" />
          </Button>

          <Button
            onClick={handleAddServiceClick}
            sx={{
              width: "180px", // same fixed width
              border: "1px solid #E77A50",
              color: "#E77A50",
              borderRadius: "10px",
              padding: "8px 16px",
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "Poppins",
              textTransform: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              backgroundColor: "#FFECE6",
              "&:hover": {
                backgroundColor: "#FFECE6",
                border: "1px solid #E77A50"
              }
            }}
          >
            Add Services <Plus size={16} weight="bold" />
          </Button>
        </Box>
      </Stack>

      <Box
        className={classes.container}
        sx={{ borderRadius: "1rem", overflow: "hidden" }}
      >
        <DataTable
          sx={{
            // Keep the table styles, but remove the borderRadius
            // as it will now be handled by the parent container.
            "& .MuiTableHead-root .MuiTableCell-root": {
              backgroundColor: "rgb(246, 247, 249) !important",
              textAlign: "left !important",
              padding: "11px 16px",
              fontSize: "14px",
              fontWeight: 500,
              color: "rgb(0,0,0,1) !important",
              fontFamily: "Poppins, sans-serif"
            },
            "& .MuiTableBody-root .MuiTableRow-root:nth-of-type(odd)": {
              backgroundColor: "rgba(254, 247, 237, 1) !important"
            },
            "& .MuiTableBody-root .MuiTableRow-root:nth-of-type(even)": {
              backgroundColor: "#fff !important"
            },
            "& .MuiTableBody-root .MuiTableCell-root": {
              color: "rgb(0,0,0,1) !important",
              textAlign: "left !important",
              padding: "11px 16px",
              fontSize: "14px",
              fontWeight: 400,
              fontFamily: "Poppins, sans-serif"
            },
            "&::-webkit-scrollbar": {
              height: 8
            }
          }}
          rows={visibleRows}
          columns={getColumns(isAdmin)}
          loading={serviceListLoading}
          sorted={true}
          pagination={false}
        />
      </Box>

      <TablePagination
        rowsPerPageOptions={[5, 10, 20, 50]}
        component="div"
        className={classes.tablePagination}
        count={totalCount}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{
          "& .MuiTablePagination-select": {
            border: "1px solid rgba(176, 176, 176, 1)",
            borderRadius: "6px",
            padding: "2px 8px",
            minWidth: "40px",
            fontWeight: 500,
            textAlign: "center",
            color: "#000"
          },
          "& .MuiTablePagination-actions .MuiIconButton-root": {
            border: "1px solid rgba(176, 176, 176, 1)",
            borderRadius: "6px",
            marginLeft: "4px",
            marginRight: "4px",
            padding: "2px",
            color: "#000",
            "&.Mui-disabled": {
              color: "rgba(176, 176, 176, 1)",
              borderColor: "rgba(176, 176, 176, 1)"
            }
          },
          "& .MuiTablePagination-displayedRows": {
            margin: "0 8px"
          }
        }}
      />
    </Box>
  );
};

export default StoreInformation;
