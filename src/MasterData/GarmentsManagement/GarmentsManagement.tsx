import { makeStyles } from "@material-ui/core";
import {
  Box,
  Stack,
  TablePagination,
  Typography,
  TextField,
  InputAdornment
} from "@mui/material";
import { useTheme } from "@mui/material";
import { CaretRight, CaretUpDown, Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DataTable from "@saleor/components/DataTable/DataTable";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import SearchBarMui from "@saleor/components/SearchBarMui";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import { debounce } from "lodash";
import React, { useCallback, useState } from "react";
import { useHistory } from "react-router";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import FilterSelectMui from "../../components/FilterSelect/CommonFilter";
import { GarmentsActions } from "../components/GarmentsActions";
import AddGarments from "./AddGarments";
import AddGarmentsCategory from "./AddGarmentsCategory";
import { useGarmentCategoryList, useGarmentList } from "./queries";
import SearchIconSvg from "../../_assets/svgIcons/SearchIconSvg";

const useStyles = makeStyles(
  theme => ({
    searchHeaders: {
      alignItems: "center",
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column !important",
        marginBottom: "0.5rem"
      },
      "& .MuiOutlinedInput-input": {
        padding: "0.8rem !important"
      }
    },
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "14px !important",
        fontWeight: 400,
        fontFamily: "Poppins",
        color: "rgba(0,0,0, 1) !important"
      },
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
    },
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginLeft: 0,
      "& input": {
        height: "0.4rem"
      }
    },
    Buttons: {
      [theme.breakpoints.down("sm")]: {
        display: "flex"
      }
    },
    filterBox: {
      padding: "0.5rem 0px",
      // borderTop: "1px solid rgba(220, 223, 228, 1)",
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem 10px"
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
    filterButtonContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.5rem",
      margin: "1rem 0rem",
      [theme.breakpoints.down("sm")]: {
        position: "relative",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "start"
      }
    },
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important"
    }
  }),
  { name: "GarmentsManagement" }
);

interface garmentLisTypes {
  SNo: number;
  name: string;
  garmentType: string;
  category: {
    name: string;
  };
  shortCode: string;
  measurementUnit: string;
  referenceGarment: {
    name: string;
  };
  price: number;
  Actions: string[];
}

const GarmentsManagement = () => {
  const classes = useStyles();
  const theme = useTheme();
  const history = useHistory();

  interface Filters {
    garmentCategory?: string;
    measurementUnit?: string;
  }

  const [filters, setFilters] = useState<Filters>({});
  const [search, setSearch] = useState<string>("");
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [page, setPage] = useState<number>(0);
  const [searchText, setSearchText] = useState("");

  const debounceSearchHandler = useCallback(
    debounce((searchText: string) => {
      setSearch(searchText);
    }, 300),
    []
  );

  const {
    data: garmentList,
    loading: garmentListLoading,
    refetch: garmentListRefetch,
    loadMore: garmentListLoadMore
  } = useGarmentList({
    displayLoader: true,
    variables: {
      first: 10,
      filter: {
        search,
        ...(filters.garmentCategory &&
          filters.garmentCategory !== "All" && {
            garmentCategory: filters.garmentCategory
          }),
        ...(filters.measurementUnit &&
          filters.measurementUnit !== "All" && {
            measurementUnit: filters.measurementUnit
          })
      }
    }
  });

  const {
    data: garmentCategoryList,
    refetch: garmentCategoryListRefetch
  } = useGarmentCategoryList({
    displayLoader: true,
    variables: {
      first: 50
    }
  });

  const garmentCatrgoryListMenuItems =
    garmentCategoryList?.garmentCategories?.edges
      ?.map(item => item?.node)
      ?.map(category => ({ key: category?.name, value: category?.id })) || [];

  const convertToItemMap = (items: Array<{ key: string; value: string }>) => {
    const result: Record<string, string> = {};
    items.forEach(({ key, value }) => {
      result[key] = value;
    });
    return result;
  };

  const filterOptions = [
    { key: "All", value: "All" },
    ...garmentCatrgoryListMenuItems.map(item => ({
      key: item.key,
      value: item.value
    }))
  ];

  // Get row style function similar to first file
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

  // console.log("Garment",garmentCatrgoryListMenuItems)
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
        name: "Garment/Item Name",
        // key: 'name',
        width: "250px",
        formatter: (row: garmentLisTypes) => {
          // Get initials
          const nameWords = row?.name?.split(" ") || [];
          let initials = "";
          if (nameWords.length === 1) {
            initials = nameWords[0][0].toUpperCase();
          } else if (nameWords.length > 1) {
            initials = (
              nameWords[0][0] + nameWords[nameWords.length - 1][0]
            ).toUpperCase();
          }

          return (
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center", cursor: "pointer" }}
              onClick={() =>
                history.push(
                  `/master-data/garments-management/edit-garment/${row.id}`
                )
              }
            >
              {/* Circle with initials on the left */}
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  backgroundColor: "#DEE3FF",
                  // border: '1.5px solid rgb(145, 145, 145)',
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                  fontWeight: 400,
                  color: "rgba(91, 117, 255, 1)",
                  textTransform: "uppercase"
                }}
              >
                {initials}
              </Box>

              {/* Garment name */}
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "rgba(0, 0, 0, 1)",
                  fontFamily: "Poppins, sans-serif",
                  whiteSpace: "nowrap"
                }}
              >
                {row?.name}
              </Typography>

              {/* Garment type badge */}
              {row?.garmentType && (
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: "14px",
                    padding: "0.2rem 0.5rem",
                    borderRadius: "99px",
                    backgroundColor: "#fff",
                    whiteSpace: "nowrap",
                    border: "1.5px solid rgb(145, 145, 145)",
                    fontFamily: "Poppins, sans-serif"
                  }}
                >
                  {row?.garmentType} Garments
                </Typography>
              )}
            </Stack>
          );
        },
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "Code",
        // key: 'shortCode',
        width: "140px",
        formatter: (row: garmentLisTypes) => (
          <Typography sx={dataTextStyle}>{row?.shortCode}</Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "Category",
        // key: 'category',
        width: "150px",
        formatter: (row: garmentLisTypes) => (
          <Typography sx={dataTextStyle}>{row?.category?.name}</Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "Measurement Unit",
        // key: 'measurementUnit',
        width: "170px",
        formatter: (row: garmentLisTypes) => (
          <Typography sx={dataTextStyle}>{row?.measurementUnit}</Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      },
      {
        name: "Garment Status",
        // key: 'garmentStatus',
        width: "130px",
        formatter: (row: garmentLisTypes) => (
          <Typography sx={dataTextStyle}>{row?.garmentStatus}</Typography>
        ),
        stylesHead: headStyle,
        stylesBody: getRowStyle
      }
    ];

    return columns;
  };

  const rows =
    garmentList?.garments?.edges?.map((item, index) => {
      const node = item?.node;
      let measurementUnit = node?.measurementUnit;

      if (measurementUnit === "PER_PIECE") {
        measurementUnit = "Per Piece";
      } else if (measurementUnit === "PER_PANEL") {
        measurementUnit = "Per Panel";
      } else if (measurementUnit === "PER_WEIGHT") {
        measurementUnit = "Per Weight";
      } else if (measurementUnit === "LENGTH_BREADTH") {
        measurementUnit = "Length x Breadth";
      }

      return { SNo: index + 1, ...node, measurementUnit };
    }) || [];

  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dailog: ""
  });
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;

  const pagination = garmentList?.garments?.pageInfo || {};
  const totalCount = garmentList?.garments?.totalCount || 0;

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    if (totalRows > rows?.length && pagination?.hasNextPage) {
      garmentListLoadMore(
        (previousResults: any, fetchMoreResult: any) => ({
          garments: {
            ...fetchMoreResult?.garments,
            edges: [
              ...previousResults?.garments?.edges,
              ...fetchMoreResult?.garments?.edges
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
    if (rows?.length < rowsPerPageNew && pagination?.hasNextPage) {
      const rowsDiff = rowsPerPageNew - rowsPerPage;
      garmentListLoadMore(
        (previousResults: any, fetchMoreResult: any) => ({
          garments: {
            ...fetchMoreResult?.garments,
            edges: [
              ...previousResults?.garments?.edges,
              ...fetchMoreResult?.garments?.edges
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

  const handleClose = () => {
    setOpenDialog({
      enable: false,
      dailog: ""
    });
  };

  const visibleRows = React.useMemo(
    () =>
      [...rows]?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [page, rowsPerPage, rows]
  );

  const handleAddGarmentClick = () => {
    history.push("/master-data/garments-management/add-garment");
  };

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        padding: "0px 0px 0px 0",
        borderRadius: "1rem"
      }}
    >
      <DialogMui
        sx={{
          "& .MuiDialogContent-root": {
            paddingTop: "0 !important",
            paddingBottom: "0 !important"
          },
          "& .MuiDialog-paper": {
            minWidth: openDialog?.dailog === "add" ? "80% !important" : "40rem",
            borderRadius: "1rem",
            [theme.breakpoints.down("sm")]: {
              minWidth: "fit-content !important"
            }
          }
        }}
        openDialog={openDialog?.enable}
        onClose={handleClose}
      >
        {openDialog?.dailog === "category" ? (
          <AddGarmentsCategory
            close={handleClose}
            garmentCategoryListRefetch={garmentCategoryListRefetch}
          />
        ) : (
          <></>
        )}
      </DialogMui>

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
            minWidth: "400px",
            maxWidth: "420px",
            flex: "1 1 auto"
          }}
        >
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search garments/items"
            sx={{ maxWidth: "300px" }}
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
                    <SearchIconSvg />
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
              "& .MuiOutlinedInput-input": { padding: "10px 20px" }
            }}
          />

          {/* <Stack direction="row" spacing={0.5} whiteSpace="nowrap">
            <CustomSelectNew
              placeholder="Category"
              options={filterOptions} // array of { key, value }
              value={filters.garmentCategory ?? "All"}
              renderValue={selected => {
                const selectedOption = filterOptions.find(
                  opt => opt.value === selected
                );
                return `Category: ${selectedOption?.key ?? "All"}`;
              }}
              sx={{
                minWidth: "140px",
                height: "36px",
                borderRadius: "8px",
                flexShrink: 0,
                border: "1px solid rgba(176, 176, 176, 1)",
                fontFamily: "Poppins !important",
                fontWeight: 600,
                fontSize: "12px",
                "& .MuiSelect-select": {
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: "8px",
                  color: "rgba(0,0,0,1)",
                  fontFamily: "Poppins !important",
                  fontWeight: 600,
                  fontSize: "12px"
                },
                "& .MuiSvgIcon-root": {
                  color: "rgba(0,0,0,1)",
                  fontSize: "16px"
                }
              }}
              infiniteScroll={false}
              isRadio={true}
              handleChange={e => {
                const value = e.target.value;
                setFilters(prev => {
                  const updatedFilters = { ...prev };
                  if (value === "All" || value == null) {
                    delete updatedFilters.garmentCategory;
                  } else {
                    updatedFilters.garmentCategory = String(value);
                  }
                  return updatedFilters;
                });
              }}
            />

            <CustomSelectNew
              placeholder="Measuring Unit"
              options={[
                { key: "All", value: "All" },
                { key: "Per Pieces", value: "PerPiece" },
                { key: "Per Weight", value: "PerWeight" },
                { key: "Per Panel", value: "PerPanel" },
                { key: "Length x Breadth", value: "LengthxBreadth" }
              ]}
              value={filters.measurementUnit ?? "All"}
              renderValue={selected => {
                const selectedOption = [
                  { key: "All", value: "All" },
                  { key: "Per Pieces", value: "PerPiece" },
                  { key: "Per Weight", value: "PerWeight" },
                  { key: "Per Panel", value: "PerPanel" },
                  { key: "Length x Breadth", value: "LengthxBreadth" }
                ].find(opt => opt.value === selected);
                return `Measuring Unit: ${selectedOption?.key ?? "All"}`;
              }}
              sx={{
                width: "220", // auto width based on content
                height: "36px",
                borderRadius: "10px",
                border: "1px solid rgba(176, 176, 176, 1)",
                fontFamily: "Poppins !important",
                fontWeight: 600,
                fontSize: "12px",
                display: "inline-flex",
                "& .MuiSelect-select": {
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: "8px",
                  paddingRight: "12px !important",
                  color: "rgba(0,0,0,1)",
                  fontFamily: "Poppins !important",
                  fontWeight: 600,
                  fontSize: "12px",
                  whiteSpace: "nowrap" // prevents wrapping
                },
                "& fieldset": { border: "none" },
                "& .MuiSvgIcon-root": {
                  color: "rgba(0,0,0,1)",
                  fontSize: "16px",
                  right: "8px"
                }
              }}
              infiniteScroll={false}
              isRadio={true}
              handleChange={e => {
                const value = e.target.value;
                setFilters(prev => {
                  const updatedFilters = { ...prev };
                  if (value === "All" || value == null) {
                    delete updatedFilters.measurementUnit;
                  } else {
                    updatedFilters.measurementUnit = String(value);
                  }
                  return updatedFilters;
                });
              }}
            />
          </Stack> */}
          <Box
            display="flex"
            flexDirection="row"
            gap={0.55}
            whiteSpace="nowrap"
            alignItems="center"
          >
            {/* Category Select */}

            <CustomSelectNew
              placeholder="Category"
              options={filterOptions}
              value={filters.garmentCategory ?? "All"}
              renderValue={selected => {
                const selectedOption = filterOptions.find(
                  opt => opt.value === selected
                );
                return `Category: ${selectedOption?.key ?? "All"}`;
              }}
              sx={{
                display: "inline-flex",
                width: "auto",
                minWidth: "100px",
                maxWidth: "250px",
                height: "32px",
                borderRadius: "6px",
                border: "1px solid rgba(176, 176, 176, 1)",
                fontFamily: "Poppins !important",
                fontWeight: 600,
                fontSize: "12px",
                marginRight: 0,
                "& .MuiSelect-select": {
                  display: "block !important",
                  paddingLeft: "8px !important",
                  paddingRight: "36px !important",
                  paddingTop: "7px !important",
                  paddingBottom: "7px !important",
                  color: "rgba(0,0,0,1)",
                  fontFamily: "Poppins !important",
                  fontWeight: 600,
                  fontSize: "12px",
                  overflow: "hidden !important",
                  textOverflow: "ellipsis !important",
                  whiteSpace: "nowrap !important",
                  lineHeight: "18px"
                },
                "& .MuiSelect-select.MuiSelect-select": {
                  paddingRight: "36px !important"
                },
                "& .MuiSelect-icon": {
                  right: "8px !important",
                  color: "rgba(0,0,0,1)",
                  fontSize: "14px"
                },
                "& .MuiSvgIcon-root": {
                  color: "rgba(0,0,0,1)",
                  fontSize: "14px",
                  right: "8px !important",
                  position: "absolute"
                }
              }}
              infiniteScroll={false}
              isRadio={true}
              handleChange={e => {
                const value = e.target.value;
                setFilters(prev => {
                  const updatedFilters = { ...prev };
                  if (value === "All" || value == null) {
                    delete updatedFilters.garmentCategory;
                  } else {
                    updatedFilters.garmentCategory = String(value);
                  }
                  return updatedFilters;
                });
              }}
            />

            {/* Measuring Unit Select */}
            <CustomSelectNew
              placeholder="Measuring Unit"
              options={[
                { key: "All", value: "All" },
                { key: "Per Pieces", value: "PerPiece" },
                { key: "Per Weight", value: "PerWeight" },
                { key: "Per Panel", value: "PerPanel" },
                { key: "Length x Breadth", value: "LengthxBreadth" }
              ]}
              value={filters.measurementUnit ?? "All"}
              renderValue={selected => {
                const selectedOption = [
                  { key: "All", value: "All" },
                  { key: "Per Pieces", value: "PerPiece" },
                  { key: "Per Weight", value: "PerWeight" },
                  { key: "Per Panel", value: "PerPanel" },
                  { key: "Length x Breadth", value: "LengthxBreadth" }
                ].find(opt => opt.value === selected);
                return `Measuring Unit: ${selectedOption?.key ?? "All"}`;
              }}
              sx={{
                display: "inline-flex",
                width: "auto",
                minWidth: "120px",
                maxWidth: "250px",
                height: "32px",
                borderRadius: "6px",
                border: "1px solid rgba(176, 176, 176, 1)",
                fontFamily: "Poppins !important",
                fontWeight: 600,
                fontSize: "12px",
                marginLeft: 0,
                "& .MuiSelect-select": {
                  display: "block !important",
                  paddingLeft: "8px !important",
                  paddingRight: "36px !important",
                  paddingTop: "7px !important",
                  paddingBottom: "7px !important",
                  color: "rgba(0,0,0,1)",
                  fontFamily: "Poppins !important",
                  fontWeight: 600,
                  fontSize: "12px",
                  overflow: "hidden !important",
                  textOverflow: "ellipsis !important",
                  whiteSpace: "nowrap !important",
                  lineHeight: "18px"
                },
                "& .MuiSelect-select.MuiSelect-select": {
                  paddingRight: "36px !important"
                },
                "& .MuiSelect-icon": {
                  right: "8px !important",
                  color: "rgba(0,0,0,1)",
                  fontSize: "14px"
                },
                "& .MuiSvgIcon-root": {
                  color: "rgba(0,0,0,1)",
                  fontSize: "14px",
                  right: "8px !important",
                  position: "absolute"
                }
              }}
              infiniteScroll={false}
              isRadio={true}
              handleChange={e => {
                const value = e.target.value;
                setFilters(prev => {
                  const updatedFilters = { ...prev };
                  if (value === "All" || value == null) {
                    delete updatedFilters.measurementUnit;
                  } else {
                    updatedFilters.measurementUnit = String(value);
                  }
                  return updatedFilters;
                });
              }}
            />
          </Box>
        </Box>

        {isAdmin && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: "0.8rem",
              flexShrink: 0
            }}
          >
            <ButtonMui
              onClick={() => {
                setOpenDialog({
                  enable: true,
                  dailog: "category"
                });
              }}
              sx={{
                width: "230px",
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
                justifyContent: "space-between",
                gap: "6px",
                whiteSpace: "nowrap",
                backgroundColor: "#FFECE6",
                "&:hover": {
                  backgroundColor: "#FFECE6",
                  border: "1px solid #E77A50"
                }
              }}
              buttonType="primary"
            >
              Add Garment Category <Plus size={16} weight="bold" />
            </ButtonMui>

            <ButtonMui
              onClick={handleAddGarmentClick}
              sx={{
                width: "230px",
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
                justifyContent: "center",
                gap: "6px",
                whiteSpace: "nowrap",
                backgroundColor: "#FFECE6",
                "&:hover": {
                  backgroundColor: "#FFECE6",
                  border: "1px solid #E77A50"
                }
              }}
              buttonType="primary"
            >
              Add Garment/Item <Plus size={16} weight="bold" />
            </ButtonMui>
          </Box>
        )}
      </Stack>

      <Box
        className={classes.container}
        sx={{ borderRadius: "1rem", overflow: "hidden" }}
      >
        <DataTable
          sx={{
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
          loading={garmentListLoading}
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
      />
    </Box>
  );
};

export default GarmentsManagement;
