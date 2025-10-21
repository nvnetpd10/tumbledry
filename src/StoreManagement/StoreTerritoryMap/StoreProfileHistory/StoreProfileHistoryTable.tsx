import { useTheme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core";
import {
  Box,
  FormControlLabel,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from "@mui/material";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import TableSkeleton from "@saleor/components/TableSkeleton";
import NotFound from "@saleor/NotFound";
import TablePagination from "@mui/material/TablePagination";
// import { CheckFat, Eye, FileArrowDown } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui";
import DataTable from "@saleor/components/DataTable";
import React from "react";
import { useHistory } from "react-router";
import { parse as parseQs } from "qs";

// import {
//   TerritoryStatus,
//   ApprovalStatusEnum,
//   TerritoryAction,
//   PermissionEnum,
//   TerritoryEventAction
// } from "@saleor/types/globalTypes";
import { useTerritoryQuery } from "../queries";
import moment from "moment-timezone";
import { Eye } from "@phosphor-icons/react";

const StorePofileHistoryTable = ({ territoryId, store }) => {
  const useStyles = () =>
    React.useMemo(
      () =>
        makeStyles(
          theme => ({
            tablePagination: {
              "& .MuiTablePagination-selectLabel": {
                fontSize: "13.33px !impoterritorytIdtant",
                color: "rgba(102, 112, 133, 1) !important"
              }
            },
            searchBar: {
              // maxWidth: 500,
              // marginBottom: 10,
              marginLeft: 0,
              "& input": {
                height: "0.3rem"
              }
            }
          }),
          { name: "StoreProfileHistoryTable" }
        ),
      []
    )();
  const classes = useStyles();
  const navigate = useHistory();
  //   const [openDialog, setOpenDialog] = React.useState({
  //     enable: false,
  //     dialog: null,
  //     submit: () => {},
  //     closeDialog: () => {},
  //     message: null,
  //     props: {
  //       loading: false
  //     }
  //   });
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [page, setPage] = React.useState(0);
  //   const handleDialogClose = () => {
  //     setOpenDialog({
  //       enable: false,
  //       dialog: null,
  //       submit: () => {},
  //       closeDialog: () => {},
  //       message: null,
  //       props: {
  //         loading: false
  //       }
  //     });
  //   };

  //   function getRolesFromPermissions(permissions) {
  //     const codes = permissions.map(p => p.code);
  //     const hasManageTerritory = codes.includes(PermissionEnum.MANAGE_TERRITORY);
  //     const hasManageActiveTerritory = codes.includes(
  //       PermissionEnum.MANAGE_ACTIVE_TERRITORY
  //     );

  //     const isHeadSales = hasManageTerritory && hasManageActiveTerritory;
  //     const isTSM = hasManageTerritory && !isHeadSales;

  //     return { isTSM, isHeadSales };
  //   }

  //   const { isTSM, isHeadSales } = getRolesFromPermissions(user.userPermissions);

  const {
    data: territoryData,
    loading: territoryLoading,
    error: territoryError,
    loadMore: territoryLoadMoreData,
    refetch
  } = useTerritoryQuery({
    displayLoader: true,
    variables: {
      id: territoryId,
      eventFirst: rowsPerPage
    },
    skip: !territoryId
  });

  //   const [
  //     updateStoreTerritory,
  //     { loading: updateTerritoryLoading }
  //   ] = useUpdateStoreTerritory({
  //     onCompleted: (data: any) => {
  //       if (data) {
  //         refetch();
  //       }
  //     },
  //     onError: (err: any) => {
  //       console.error("Updating Territory Failed: ", err);
  //       refetch();
  //     }
  //   });

  //   const handleSentForApproval = async (
  //     territoryId: string,
  //     storeId: string
  //   ) => {
  //     await updateStoreTerritory({
  //       variables: {
  //         id: territoryId,
  //         input: {
  //           storeId,
  //           approvalStatus: ApprovalStatusEnum.SENT_FOR_APPROVAL
  //         }
  //       },
  //       skip: !(storeId || territoryId)
  //     });
  //   };
  const columns = React.useMemo(() => {
    const theme = useTheme();

    const toTitleCase = (str: string = "") =>
      str
        .toLowerCase()
        .split("_")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    // const formatAddress = (address?: any) => {
    //   if (!address || typeof address !== "object") {
    //     return "No address available";
    //   }
    //   const parts = [
    //     address.streetAddress1,
    //     address.streetAddress2,
    //     address.companyName,
    //     address.cityArea,
    //     address.city,
    //     // address.countryArea,
    //     address.postalCode
    //   ].filter(
    //     part => !!part && typeof part === "string" && part.trim() !== ""
    //   );
    //   return parts.length ? parts.join(", ") : "No address available";
    // };

    return [
      {
        formatter: (row): React.ReactNode => (
          //   const gender =
          //     row?.extraData?.find(({ key }: any) => key === "gender")
          //       ?.value ?? "";
          //   const prefix =
          //     gender === "MALE" ? "Mr." : gender === "FEMALE" ? "Ms." : "";
          //   const firstName = toTitleCase(row?.firstName || "");
          //   const lastName = toTitleCase(row?.lastName || "");

          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography variant="body2" width={"100%"} textAlign={"center"}>
              {(row.node.type && toTitleCase(row.node.type)) || "NA"}
            </Typography>
          </Stack>
        ),
        name: "History Event",
        border: "unset",
        width: "200px",
        align: "center",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "200px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "200px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          //   const addressText = formatAddress(row?.defaultShippingAddress);
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ width: "100%", textAlign: "center" }}
            >
              {moment(row.node.date).isValid()
                ? moment(row.node.date).format("DD/MM/YYYY")
                : "Invalid date"}
            </Typography>
          </Stack>
        ),
        name: "Date",
        border: "unset",
        align: "center",
        width: "200px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "200px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "200px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack direction="row" spacing={2}>
            <Typography
              variant="body2"
              sx={{ width: "100%", textAlign: "center" }}
            >
              {moment(row.node.date).isValid()
                ? moment(row.node.date).format("hh:mm a")
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Time",
        border: "unset",
        width: "200px",
        align: "center",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "200px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "200px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Box display="flex" justifyContent={"center"}>
            {/* View Draft Button */}
            <Tooltip title="View Draft">
              <IconButton
                onClick={() => {
                  navigate.push(
                    `/store-management/territory-map/history?event_id=${row.node.id}`
                  );
                }}
              >
                <Eye size={20} color="black" />
              </IconButton>
            </Tooltip>
          </Box>
        ),
        name: "Actions",
        border: "unset",
        align: "center",
        width: "150px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "50px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "50px"
        }
      }
    ];
  }, []);
  // const handleChangePage = (event: unknown, newPage: number) => {
  //   setPage(newPage);
  // };

  // const handleChangeRowsPerPage = (
  //   event: React.ChangeEvent<HTMLInputElement>
  // ) => {
  //   const rowsPerPageNew = parseInt(event.target.value, 10);
  //   setRowsPerPage(rowsPerPageNew);
  //   setPage(0);
  // };

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    const pageInfo = territoryData.territory?.events.pageInfo;
    if (
      totalRows > territoryData.territory?.events.edges?.length &&
      pageInfo?.hasNextPage
    ) {
      territoryLoadMoreData(
        (previousResults: any, fetchMoreResult: any) => {
          return {
            territory: {
              ...fetchMoreResult?.territory,
              events: {
                ...(fetchMoreResult?.territory?.events || {}),
                edges: [
                  ...(previousResults?.territory.events.edges || []),
                  ...(fetchMoreResult?.territory.events.edges || [])
                ]
              }
            }
          };
        },
        {
          eventFirst: rowsPerPage,
          eventAfter: pageInfo?.endCursor
        }
      );
    }
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);

    // territoryLoadMoreData(
    //   (previousResults: any, fetchMoreResult: any) => ({
    //     territory: {
    //       ...fetchMoreResult?.territories
    //     }
    //   }),
    //   {
    //     first: rowsPerPageNew
    //   }
    // );
    setRowsPerPage(rowsPerPageNew);
  };

  //   React.useEffect(() => {
  //     if (territoryLoading) return;
  //     console.log(territoryData);
  //   }, [territoryData]);

  const visibleRows = React.useMemo(() => {
    return (
      [...(territoryData?.territory?.events.edges || [])].slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ) || []
    );
  }, [page, rowsPerPage, territoryLoading]);

  React.useEffect(() => {
    setPage(0);
  }, [rowsPerPage, store]);

  return (
    <Stack spacing={2}>
      {territoryError ? (
        <NotFound />
      ) : territoryLoading || !territoryData ? (
        <TableSkeleton
          rows={rowsPerPage}
          columns={columns.length}
          sx={{ borderRadius: "8.8px" }}
        />
      ) : visibleRows.length === 0 ? (
        <NoResultsFoundBox />
      ) : (
        <>
          <Typography variant="h5">
            Store:{" "}
            {`${
              store.clientCode ? `${store.clientCode}- ` : ""
            } ${store.clientName || ""}`}
          </Typography>
          <DataTable
            sx={{ borderRadius: "0" }}
            rows={visibleRows}
            columns={columns}
            newTable
            // sorted={true}
          />
          <TablePagination
            rowsPerPageOptions={[5, 10, 20, 50]}
            component="div"
            className={classes.tablePagination}
            count={territoryData?.territory?.events.totalCount || 0}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}

      {/* <DraftTableActions
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={handleDialogClose}
        refetch={refetch}
      /> */}
    </Stack>
  );
};

export default StorePofileHistoryTable;
