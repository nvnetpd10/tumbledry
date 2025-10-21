import React, { useState } from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { isUserAdmin } from "@saleor/misc";
import useUser from "@saleor/hooks/useUser.ts";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import { globalFonts } from "@saleor/theme";
import { Plus } from "@phosphor-icons/react";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import { makeStyles } from "@material-ui/core";
import DataTable from "@saleor/components/DataTable";
import Tooltip from "@mui/material/Tooltip";
import { Info, NotePencil } from "@phosphor-icons/react";
import CustomPagination from "@saleor/components/CustomPagination/CustomPagination";
import useNavigator from "@saleor/hooks/useNavigator";

const useStyles = makeStyles(
  theme => ({
    container: {
      backgroundColor: `${theme.palette.background.paper} !important`,
      height: "100% !important"
    },
    searchBarWrapper: {
      maxWidth: "300px !important",
      marginRight: `${theme.spacing(2)} !important`
    },
    searchBar: {
      maxWidth: "500px !important",
      // marginBottom: "10px !important",
      marginLeft: "0 !important",
      "& input": {
        height: "0.3rem !important"
      }
    },
    button: {
      // padding: "4px 12px !important",
      fontSize: "14px !important",
      display: "flex !important",
      gap: "0.5rem !important",
      fontFamily: `${globalFonts.poppins} !important`,
      fontWeight: 600,
      color: "#E77A50 !important",
      backgroundColor: "#E77A501F !important",
      borderRadius: "0.8rem !important",
      height: "50px"
    }
  }),
  {
    name: "Main"
  }
);

interface StoreSetupType {
  storeCode: string;
  storeName: string;
  status: string;
  statusCreatedDate: string;
  preLaunchDate: string;
  action: string;
}

const rows: StoreSetupType[] = [
  {
    storeCode: "T1",
    storeName: "Store A",
    status: "Approved",
    statusCreatedDate: "18 Sept 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  },
  {
    storeCode: "T13",
    storeName: "Store B",
    status: "Store  Code Generated",
    statusCreatedDate: "18 May 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  },
  {
    storeCode: "T14",
    storeName: "Store C",
    status: "Submitted by Project Head",
    statusCreatedDate: "18 June 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  },
  {
    storeCode: "T16",
    storeName: "Store D",
    status: "Submitted by Project PMFF",
    statusCreatedDate: "18 Sept 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  },
  {
    storeCode: "T19",
    storeName: "Store E",
    status: "Approved",
    statusCreatedDate: "18 Aug 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  },
  {
    storeCode: "T20",
    storeName: "Store F",
    status: "Approved",
    statusCreatedDate: "18 Sept 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  },
  {
    storeCode: "T1",
    storeName: "Store G",
    status: "Approved",
    statusCreatedDate: "18 Sept 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  },
  {
    storeCode: "T1",
    storeName: "Store H",
    status: "Approved",
    statusCreatedDate: "18 Sept 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  },
  {
    storeCode: "T1",
    storeName: "Store I",
    status: "Approved",
    statusCreatedDate: "18 Sept 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  },
  {
    storeCode: "T1",
    storeName: "Store J",
    status: "Approved",
    statusCreatedDate: "18 Sept 2025",
    preLaunchDate: "18 May 2025",
    action: "Edit"
  }
];
const StoreSetup = () => {
  const { user } = useUser();
  const navigate = useNavigator();

  const isAdmin = isUserAdmin(user) || false;
  const [page, setPage] = useState(0);
  const totalPages = 10;
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const handleChangePage = (event: unknown, newPage: number) => {
    console.log("page");
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    console.log("rows per page");
  };
  const classes = useStyles();
  const columns = [
    {
      name: "Store Code",
      width: "120px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: StoreSetupType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.storeCode}
        </Typography>
      )
    },
    {
      name: "Store Name",
      width: "140px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: StoreSetupType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.storeName}
        </Typography>
      )
    },
    {
      name: "Status",
      width: "120px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: StoreSetupType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.status}
        </Typography>
      )
    },
    {
      name: "Status Created Date",
      width: "180px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: StoreSetupType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
          noWrap
        >
          {row.statusCreatedDate}
        </Typography>
      )
    },
    {
      name: "Pre Launch Date",
      width: "120px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: StoreSetupType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.preLaunchDate}
        </Typography>
      )
    },
    {
      name: (
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography
            variant="body2"
            fontFamily={"Poppins"}
            sx={{ fontWeight: 500 }}
          >
            Action
          </Typography>
          <Tooltip
            placement="left"
            title={
              <Stack>
                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  <NotePencil size={22} color="#E77A50" />
                  <Typography
                    fontFamily={"Poppins"}
                    variant="body1"
                    color={"#585858"}
                    fontSize={14}
                    fontWeight={500}
                  >
                    Edit
                  </Typography>
                </Box>
              </Stack>
            }
            arrow
            componentsProps={{
              tooltip: {
                sx: {
                  backgroundColor: "#ffffff",
                  border: "1px solid #C2C2C2",
                  boxShadow: "0px 4px 4px 0px #0000001F",
                  padding: "0.5rem 5rem 0.5rem 1rem",
                  "& .MuiTooltip-arrow": {
                    color: "#0b0b0bff"
                    // border: "1px solid #c2bebeff"
                  }
                }
              }
            }}
          >
            <Info size={20} color="#6B7280" />
          </Tooltip>
        </Stack>
      ),
      width: "135px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: StoreSetupType) => (
        <Stack direction="row" spacing={1}>
          <Button
            sx={{
              fontWeight: "bold", // Apply a border-radius here
              color: "red",
              padding: "0px",
              minWidth: "0px !important"
            }}
            // onClick={() => handleAction("edit", row.node.id)}
          >
            <NotePencil size={20} color="#000000" />
          </Button>
        </Stack>
      )
    }
  ];
  const handleNavigateAddPackage = () => {
    navigate("/store-management/add-new-store");
  };
  return (
    <>
      <Stack spacing={3}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            flexDirection: {
              xs: "column",
              sm: "row"
            },
            gap: 2
          }}
        >
          <Box
            sx={{
              width: { xs: "100%", md: "95%" }
            }}
          >
            <AutoCompleteSearchBar
              sx={{
                "& .MuiOutlinedInput-root": {
                  paddingY: "3px !important",
                  borderRadius: "0.8rem !important",
                  height: "50px"
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "black !important"
                },
                "& .MuiAutocomplete-input": {
                  fontSize: "14px",
                  fontFamily: `${globalFonts.poppins}`
                }
              }}
              label="Search Store by Code , name , address"
              iconPosition={"end"}
              componentsProps={{
                paper: {
                  sx: {
                    // display:
                    //   searchTerm.length > 0 && !customersListLoading
                    //     ? "block"
                    //     : "none",
                    overflowY: "auto",
                    // backgroundColor:
                    //   customerList?.length === 0 ? "#FEF7ED" : "white",
                    // Scrollbar styles for WebKit browsers (Chrome, Edge, Safari)
                    "&::-webkit-scrollbar": {
                      width: "8px"
                    },
                    "&::-webkit-scrollbar-track": {
                      backgroundColor: "#f1f1f1",
                      borderRadius: "4px"
                    },
                    "&::-webkit-scrollbar-thumb": {
                      backgroundColor: "#E77A50",
                      borderRadius: "4px"
                    },
                    "&::-webkit-scrollbar-thumb:hover": {
                      backgroundColor: "#d9663d"
                    },
                    // Firefox scrollbar support (optional)
                    scrollbarColor: "#E77A50 #f1f1f1",
                    scrollbarWidth: "thin"
                  }
                }, // Directly control Paper elevation
                popupIndicator: { style: { display: "none" } },
                clearIndicator: {
                  style: {
                    // display: searchTerm.length > 0 ? "block" : "none"
                  }
                }
              }}
              adornmentStyles={{
                mr: -3
              }}
            />
          </Box>
          <Stack
            direction="row"
            flexWrap="wrap"
            sx={{
              justifyContent: { xs: "center", sm: "flex-end" },
              alignItems: "center",
              marginTop: { xs: "0", sm: "0rem" },
              width: "100%",
              gap: 2
            }}
          >
            <ButtonMui
              className={classes.button}
              onClick={handleNavigateAddPackage}
              buttonType="primary"
              sx={{}}
            >
              {/* <ButtonMui
              className={classes.button}
              onClick={() => {
                window.location.href = "/store-management/add-new-store";
              }}
              buttonType="primary"
              sx={{}}
            > */}
              <Plus weight="bold" />
              <Typography
                sx={{
                  fontFamily: `${globalFonts.poppins} !important`,
                  fontSize: "14px",
                  fontWeight: 600
                }}
              >
                Add New Store
              </Typography>
            </ButtonMui>
            <ExportButton
              exportId={""}
              buttonLabel="Export to Excel"
              // handleFunction={handleCustomerCountExport}
              isIcon={false}
              className={classes.button}
              sx={{
                width: { xs: "100%", sm: "auto" },
                fontFamily: `${globalFonts.poppins} !important`,
                fontSize: "14px",
                fontWeight: 600,
                height: "50px"
              }}
              // sx={{
              //   fontSize: "15.5px",
              //   height: "40px",
              //   width: "160px",
              //   background: "#fff",
              //   border: "2px solid #8A8A8A",
              //   borderRadius: "0.7rem",
              //   color: "#8A8A8A",
              //   "&:hover": {
              //     backgroundColor: "#f0f0f0",
              //     border: "1px solid #8A8A8A"
              //   }
              // }}
            />
          </Stack>
        </Stack>
        <DataTable
          newTable
          rows={rows}
          columns={columns}
          sx={{
            border: theme => `1px solid ${theme.palette.grey[300]}`,
            borderRadius: "16px",
            "&::-webkit-scrollbar": {
              height: 8
            }
          }}
          sorted={true}
        />
        <CustomPagination
          count={totalPages}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Stack>
    </>
  );
};

export default StoreSetup;
