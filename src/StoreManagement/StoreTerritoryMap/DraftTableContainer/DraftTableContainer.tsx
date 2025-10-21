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
import TablePagination from "@mui/material/TablePagination";
import { CheckFat, Eye, FileArrowDown } from "@phosphor-icons/react";
import AntSwitch from "@saleor/components/AntSwitch/AntSwitchMui";
import ButtonMui from "@saleor/components/ButtonMui";
import DataTable from "@saleor/components/DataTable";
import SearchBarMui from "@saleor/components/SearchBarMui";
import React from "react";
import { useHistory } from "react-router";
import { useTerritoryListingQuery } from "./queries";
import {
  TerritoryStatus,
  ApprovalStatusEnum,
  TerritoryAction,
  PermissionEnum,
  TerritoryEventAction
} from "@saleor/types/globalTypes";
import debounce from "lodash-es/debounce";
import { useUpdateStoreTerritory } from "../mutations";
import DraftTableActions from "./DraftTableActions";
import useUser from "@saleor/hooks/useUser.ts";

const ApprovalStatusesReversed = {
  SENT_FOR_APPROVAL: "Sent For Approval",
  APPROVED: "Approved"
};
const DraftTableContainer = () => {
  const useStyles = () =>
    React.useMemo(
      () =>
        makeStyles(
          theme => ({
            tablePagination: {
              "& .MuiTablePagination-selectLabel": {
                fontSize: "13.33px !important",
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
          { name: "DraftTableContainer" }
        ),
      []
    )();
  const classes = useStyles();
  const navigate = useHistory();
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: null,
    submit: () => {},
    closeDialog: () => {},
    message: null,
    props: {
      loading: false
    }
  });
  const [searchValue, setSearchValue] = React.useState<string>("");
  const { user } = useUser();
  const [enableSalesHeadTable, setEnableSalesHeadTable] = React.useState(false);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [page, setPage] = React.useState(0);

  const handleDialogClose = () => {
    setOpenDialog({
      enable: false,
      dialog: null,
      submit: () => {},
      closeDialog: () => {},
      message: null,
      props: {
        loading: false
      }
    });
  };

  function getRolesFromPermissions(permissions) {
    const codes = permissions.map(p => p.code);
    const hasManageTerritory = codes.includes(PermissionEnum.MANAGE_TERRITORY);
    const hasManageActiveTerritory = codes.includes(
      PermissionEnum.MANAGE_ACTIVE_TERRITORY
    );

    const isHeadSales = hasManageTerritory && hasManageActiveTerritory;
    const isTSM = hasManageTerritory && !isHeadSales;

    return { isTSM, isHeadSales };
  }

  const { isTSM, isHeadSales } = getRolesFromPermissions(user.userPermissions);

  const {
    data: territoryListData,
    loading: territoryListLoading,
    error: territoryListError,
    loadMore: territoryListLoadMoreData,
    refetch
  } = useTerritoryListingQuery({
    displayLoader: true,
    variables: {
      first: rowsPerPage,
      filter: {
        ...(searchValue.length > 0 ? { search: searchValue } : {}),
        status: TerritoryStatus.DRAFT,
        ...(isHeadSales
          ? { approvalStatus: ApprovalStatusEnum.SENT_FOR_APPROVAL }
          : {})
      },
      filterTsm: {
        eventType: [TerritoryEventAction.CREATED, TerritoryEventAction.UPDATED]
      }
    }
  });

  const [
    updateStoreTerritory,
    { loading: updateTerritoryLoading }
  ] = useUpdateStoreTerritory({
    onCompleted: (data: any) => {
      if (data) {
        refetch();
      }
    },
    onError: (err: any) => {
      console.error("Updating Territory Failed: ", err);
      refetch();
    }
  });

  const handleSentForApproval = async (
    territoryId: string,
    storeId: string
  ) => {
    await updateStoreTerritory({
      variables: {
        id: territoryId,
        input: {
          storeId,
          approvalStatus: ApprovalStatusEnum.SENT_FOR_APPROVAL
        }
      },
      skip: !(storeId || territoryId)
    });
  };
  const tsmCustomerListColumns = React.useMemo(() => {
    const theme = useTheme();

    const toTitleCase = (str: string = "") =>
      str
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    const formatAddress = (address?: any) => {
      if (!address || typeof address !== "object") {
        return "No address available";
      }
      const parts = [
        address.streetAddress1,
        address.streetAddress2,
        address.companyName,
        address.cityArea,
        address.city,
        // address.countryArea,
        address.postalCode
      ].filter(
        part => !!part && typeof part === "string" && part.trim() !== ""
      );
      return parts.length ? parts.join(", ") : "No address available";
    };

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
            <Typography variant="body2">
              {row.store[0].clientCode || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Store Code",
        border: "unset",
        width: "100px",
        // align: "center",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "100px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "100px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          //   const addressText = formatAddress(row?.defaultShippingAddress);
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography variant="body2">
              {row.store[0].clientName || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Store Name",
        border: "unset",
        // align: "center",
        width: "180px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "180px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "180px"
        }
      },
      {
        formatter: (row): React.ReactNode => {
          return (
            //   const addressText = formatAddress(row?.defaultShippingAddress);
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Typography variant="body2">
                {ApprovalStatusesReversed?.[
                  row?.approvalStatus as keyof typeof ApprovalStatusEnum
                ] || "Not Sent"}
              </Typography>
            </Stack>
          );
        },
        name: "Approval Status",
        border: "unset",
        // align: "center",
        width: "180px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "180px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "180px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography variant="body2">
              {formatAddress(row.store[0].storeAddress) || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Address(Flat,Society)",
        border: "unset",
        width: "250px",
        // align: "center",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "250px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "250px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          //   const migrationType = customerDialog.migrationType;
          //   const selectedStore = customerDialog.selectedStore;
          //   const addressText = formatAddress(row?.client?.storeAddress);
          //   const selectedStoreAddressText = formatAddress(
          //     selectedStore?.storeAddress
          //   );

          //   const displayText =
          //     migrationType === "migrationSummary" ||
          //     migrationType === "unassignedCount" ||
          //     migrationType === "assignedCount"
          //       ? `${
          //           row?.client?.clientCode
          //             ? `${row?.client?.clientCode} - ${addressText}`
          //             : "N/A"
          //         }`
          //       : migrationType === "migrationSummaryToOtherStores"
          //       ? `${
          //           selectedStore?.clientCode
          //             ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
          //             : "N/A"
          //         }`
          //       : "N/A";

          <Stack direction="row" spacing={2}>
            <Typography variant="body2">
              {row.store[0]?.storeAddress?.countryArea || "NA"}
            </Typography>
          </Stack>
        ),
        name: "State",
        border: "unset",
        width: "180px",
        // align: "center",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "180px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "180px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          //   const { action, store, selectedStore } = customerDialog;
          //   const migrationType = customerDialog.migrationType;
          //   const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

          //   const storeAddressText = formatAddress(store?.storeAddress);
          //   const selectedStoreAddressText = formatAddress(
          //     selectedStore?.storeAddress
          //   );
          //   const rowAddressText = formatAddress(row?.client?.storeAddress);

          //   const displayText =
          //     (migrationType === "migrationSummary" ||
          //       migrationType === "assignedCount") &&
          //     isDelete
          //       ? `${
          //           store?.clientCode
          //             ? `${store?.clientCode} - ${storeAddressText}`
          //             : "N/A"
          //         }`
          //       : (migrationType === "migrationSummary" ||
          //           migrationType === "assignedCount") &&
          //         !isDelete
          //       ? `${
          //           selectedStore?.clientCode
          //             ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
          //             : "N/A"
          //         }`
          //       : migrationType === "migrationSummaryToOtherStores"
          //       ? `${
          //           row?.client?.clientCode
          //             ? `${row?.client?.clientCode} - ${rowAddressText}`
          //             : "N/A"
          //         }`
          //       : "N/A";

          <Stack direction="row" spacing={2}>
            <Typography variant="body2">
              {row.store[0]?.storePhone || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Mobile",
        border: "unset",
        // align: "center",
        width: "150px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "120px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "120px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          //   const { action, store, selectedStore } = customerDialog;
          //   const migrationType = customerDialog.migrationType;
          //   const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

          //   const storeAddressText = formatAddress(store?.storeAddress);
          //   const selectedStoreAddressText = formatAddress(
          //     selectedStore?.storeAddress
          //   );
          //   const rowAddressText = formatAddress(row?.client?.storeAddress);

          //   const displayText =
          //     (migrationType === "migrationSummary" ||
          //       migrationType === "assignedCount") &&
          //     isDelete
          //       ? `${
          //           store?.clientCode
          //             ? `${store?.clientCode} - ${storeAddressText}`
          //             : "N/A"
          //         }`
          //       : (migrationType === "migrationSummary" ||
          //           migrationType === "assignedCount") &&
          //         !isDelete
          //       ? `${
          //           selectedStore?.clientCode
          //             ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
          //             : "N/A"
          //         }`
          //       : migrationType === "migrationSummaryToOtherStores"
          //       ? `${
          //           row?.client?.clientCode
          //             ? `${row?.client?.clientCode} - ${rowAddressText}`
          //             : "N/A"
          //         }`
          //       : "N/A";

          <Stack direction="row" spacing={2}>
            <Typography variant="body2">
              {row.store[0]?.storeEmail || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Email",
        border: "unset",
        width: "200px",
        // align: "center",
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
          //   const { action, store, selectedStore } = customerDialog;
          //   const migrationType = customerDialog.migrationType;
          //   const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

          //   const storeAddressText = formatAddress(store?.storeAddress);
          //   const selectedStoreAddressText = formatAddress(
          //     selectedStore?.storeAddress
          //   );
          //   const rowAddressText = formatAddress(row?.client?.storeAddress);

          //   const displayText =
          //     (migrationType === "migrationSummary" ||
          //       migrationType === "assignedCount") &&
          //     isDelete
          //       ? `${
          //           store?.clientCode
          //             ? `${store?.clientCode} - ${storeAddressText}`
          //             : "N/A"
          //         }`
          //       : (migrationType === "migrationSummary" ||
          //           migrationType === "assignedCount") &&
          //         !isDelete
          //       ? `${
          //           selectedStore?.clientCode
          //             ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
          //             : "N/A"
          //         }`
          //       : migrationType === "migrationSummaryToOtherStores"
          //       ? `${
          //           row?.client?.clientCode
          //             ? `${row?.client?.clientCode} - ${rowAddressText}`
          //             : "N/A"
          //         }`
          //       : "N/A";

          <Box display="flex">
            {/* View Draft Button */}
            {row.actions?.includes(TerritoryAction.VIEW) && (
              <Tooltip title="View Draft">
                <IconButton
                  onClick={() => {
                    navigate.push(
                      `/store-management/territory-map?draft_client_id=${row.store[0]?.id}`
                    );
                  }}
                >
                  <Eye size={20} color="black" />
                </IconButton>
              </Tooltip>
            )}

            {/* Send for Approval Button */}
            {row.actions?.includes(TerritoryAction.SEND_FOR_APPROVAL) &&
              row?.approvalStatus !== ApprovalStatusEnum.SENT_FOR_APPROVAL && (
                <Tooltip title="Send For Approval">
                  <IconButton
                    onClick={() => {
                      setOpenDialog({
                        enable: true,
                        dialog: "draftConfirmation",
                        message:
                          "Are you sure you want to send this draft for approval?",
                        submit: async () => {
                          await handleSentForApproval(
                            row.id,
                            row?.store[0]?.id
                          );
                          handleDialogClose();
                        },
                        closeDialog: () => {
                          handleDialogClose();
                        },
                        props: {
                          loading: updateTerritoryLoading
                        }
                      });
                    }}
                  >
                    <CheckFat size={20} color="black" />
                  </IconButton>
                </Tooltip>
              )}

            {/* Download Draft Button */}
            {/* {row.actions?.includes(TerritoryAction.DOWNLOAD_MAP) && (
              <Tooltip title="Download Draft">
                <IconButton>
                  <FileArrowDown size={20} color="black" />
                </IconButton>
              </Tooltip>
            )} */}
          </Box>
        ),
        name: "Actions",
        border: "unset",
        // align: "center",
        width: "150px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "150px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "150px"
        }
      }
    ];
  }, [enableSalesHeadTable]);
  const salesHeadCustomerListColumns = React.useMemo(() => {
    const theme = useTheme();

    const toTitleCase = (str: string = "") =>
      str
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    const formatAddress = (address?: any) => {
      if (!address || typeof address !== "object") {
        return "No address available";
      }
      const parts = [
        address.streetAddress1,
        address.streetAddress2,
        address.companyName,
        address.cityArea,
        address.city,
        // address.countryArea,
        address.postalCode
      ].filter(
        part => !!part && typeof part === "string" && part.trim() !== ""
      );
      return parts.length ? parts.join(", ") : "No address available";
    };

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
            <Typography variant="body2">
              {row.store[0].clientCode || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Store Code",
        border: "unset",
        width: "100px",
        // align: "center",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "100px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "100px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          //   const addressText = formatAddress(row?.defaultShippingAddress);
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography variant="body2">
              {row.store[0].clientName || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Store Name",
        border: "unset",
        // align: "center",
        width: "180px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "180px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "180px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography variant="body2">
              {formatAddress(row.store[0].storeAddress) || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Address(Flat,Society)",
        border: "unset",
        width: "250px",
        // align: "center",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "250px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "250px"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          //   const migrationType = customerDialog.migrationType;
          //   const selectedStore = customerDialog.selectedStore;
          //   const addressText = formatAddress(row?.client?.storeAddress);
          //   const selectedStoreAddressText = formatAddress(
          //     selectedStore?.storeAddress
          //   );

          //   const displayText =
          //     migrationType === "migrationSummary" ||
          //     migrationType === "unassignedCount" ||
          //     migrationType === "assignedCount"
          //       ? `${
          //           row?.client?.clientCode
          //             ? `${row?.client?.clientCode} - ${addressText}`
          //             : "N/A"
          //         }`
          //       : migrationType === "migrationSummaryToOtherStores"
          //       ? `${
          //           selectedStore?.clientCode
          //             ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
          //             : "N/A"
          //         }`
          //       : "N/A";

          <Stack direction="row" spacing={2}>
            <Typography variant="body2">
              {row.store[0]?.storeAddress?.countryArea || "NA"}
            </Typography>
          </Stack>
        ),
        name: "State",
        border: "unset",
        width: "180px",
        // align: "center",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "180px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "180px"
        }
      },
      {
        formatter: (row): React.ReactNode => {
          const user = row?.events?.edges?.[0]?.node?.user;
          const firstName = user?.firstName?.trim();
          const lastName = user?.lastName?.trim();
          const fullName =
            [firstName, lastName].filter(Boolean).join(" ") || "NA";
          return (
            //   const { action, store, selectedStore } = customerDialog;
            //   const migrationType = customerDialog.migrationType;
            //   const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

            //   const storeAddressText = formatAddress(store?.storeAddress);
            //   const selectedStoreAddressText = formatAddress(
            //     selectedStore?.storeAddress
            //   );
            //   const rowAddressText = formatAddress(row?.client?.storeAddress);

            //   const displayText =
            //     (migrationType === "migrationSummary" ||
            //       migrationType === "assignedCount") &&
            //     isDelete
            //       ? `${
            //           store?.clientCode
            //             ? `${store?.clientCode} - ${storeAddressText}`
            //             : "N/A"
            //         }`
            //       : (migrationType === "migrationSummary" ||
            //           migrationType === "assignedCount") &&
            //         !isDelete
            //       ? `${
            //           selectedStore?.clientCode
            //             ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
            //             : "N/A"
            //         }`
            //       : migrationType === "migrationSummaryToOtherStores"
            //       ? `${
            //           row?.client?.clientCode
            //             ? `${row?.client?.clientCode} - ${rowAddressText}`
            //             : "N/A"
            //         }`
            //       : "N/A";

            <Stack direction="row" spacing={2}>
              <Typography variant="body2">{fullName}</Typography>
            </Stack>
          );
        },
        name: "TSM Name",
        border: "unset",
        // align: "center",
        width: "120px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "120px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "120px"
        }
      },
      {
        formatter: (row): React.ReactNode => {
          const user = row?.events?.edges?.[0]?.node?.user;
          const phone = user?.phone || "NA";
          return (
            //   const { action, store, selectedStore } = customerDialog;
            //   const migrationType = customerDialog.migrationType;
            //   const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

            //   const storeAddressText = formatAddress(store?.storeAddress);
            //   const selectedStoreAddressText = formatAddress(
            //     selectedStore?.storeAddress
            //   );
            //   const rowAddressText = formatAddress(row?.client?.storeAddress);

            //   const displayText =
            //     (migrationType === "migrationSummary" ||
            //       migrationType === "assignedCount") &&
            //     isDelete
            //       ? `${
            //           store?.clientCode
            //             ? `${store?.clientCode} - ${storeAddressText}`
            //             : "N/A"
            //         }`
            //       : (migrationType === "migrationSummary" ||
            //           migrationType === "assignedCount") &&
            //         !isDelete
            //       ? `${
            //           selectedStore?.clientCode
            //             ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
            //             : "N/A"
            //         }`
            //       : migrationType === "migrationSummaryToOtherStores"
            //       ? `${
            //           row?.client?.clientCode
            //             ? `${row?.client?.clientCode} - ${rowAddressText}`
            //             : "N/A"
            //         }`
            //       : "N/A";

            <Stack direction="row" spacing={2}>
              <Typography variant="body2">{phone}</Typography>
            </Stack>
          );
        },
        name: "TSM Mobile",
        border: "unset",
        // align: "center",
        width: "130px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "120px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "120px"
        }
      },
      {
        formatter: (row): React.ReactNode => {
          const user = row?.events?.edges?.[0]?.node?.user;
          const email = user?.email || "NA";

          return (
            //   const { action, store, selectedStore } = customerDialog;
            //   const migrationType = customerDialog.migrationType;
            //   const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

            //   const storeAddressText = formatAddress(store?.storeAddress);
            //   const selectedStoreAddressText = formatAddress(
            //     selectedStore?.storeAddress
            //   );
            //   const rowAddressText = formatAddress(row?.client?.storeAddress);

            //   const displayText =
            //     (migrationType === "migrationSummary" ||
            //       migrationType === "assignedCount") &&
            //     isDelete
            //       ? `${
            //           store?.clientCode
            //             ? `${store?.clientCode} - ${storeAddressText}`
            //             : "N/A"
            //         }`
            //       : (migrationType === "migrationSummary" ||
            //           migrationType === "assignedCount") &&
            //         !isDelete
            //       ? `${
            //           selectedStore?.clientCode
            //             ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
            //             : "N/A"
            //         }`
            //       : migrationType === "migrationSummaryToOtherStores"
            //       ? `${
            //           row?.client?.clientCode
            //             ? `${row?.client?.clientCode} - ${rowAddressText}`
            //             : "N/A"
            //         }`
            //       : "N/A";

            <Stack direction="row" spacing={2}>
              <Typography variant="body2">{email}</Typography>
            </Stack>
          );
        },
        name: "TSM Email",
        border: "unset",
        width: "210px",
        // align: "center",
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
          //   const { action, store, selectedStore } = customerDialog;
          //   const migrationType = customerDialog.migrationType;
          //   const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

          //   const storeAddressText = formatAddress(store?.storeAddress);
          //   const selectedStoreAddressText = formatAddress(
          //     selectedStore?.storeAddress
          //   );
          //   const rowAddressText = formatAddress(row?.client?.storeAddress);

          //   const displayText =
          //     (migrationType === "migrationSummary" ||
          //       migrationType === "assignedCount") &&
          //     isDelete
          //       ? `${
          //           store?.clientCode
          //             ? `${store?.clientCode} - ${storeAddressText}`
          //             : "N/A"
          //         }`
          //       : (migrationType === "migrationSummary" ||
          //           migrationType === "assignedCount") &&
          //         !isDelete
          //       ? `${
          //           selectedStore?.clientCode
          //             ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
          //             : "N/A"
          //         }`
          //       : migrationType === "migrationSummaryToOtherStores"
          //       ? `${
          //           row?.client?.clientCode
          //             ? `${row?.client?.clientCode} - ${rowAddressText}`
          //             : "N/A"
          //         }`
          //       : "N/A";
          <Box display="flex">
            {/* View Draft Button */}
            {row.actions?.includes(TerritoryAction.VIEW) && (
              <Tooltip title="View Draft">
                <IconButton
                  onClick={() => {
                    navigate.push(
                      `/store-management/territory-map?draft_client_id=${row.store[0]?.id}`
                    );
                  }}
                >
                  <Eye size={20} color="black" />
                </IconButton>
              </Tooltip>
            )}

            {/* Send for Approval Button */}
            {row.actions?.includes(TerritoryAction.SEND_FOR_APPROVAL) &&
              row?.approvalStatus !== ApprovalStatusEnum.SENT_FOR_APPROVAL && (
                <Tooltip title="Send For Approval">
                  <IconButton
                    onClick={() => {
                      setOpenDialog({
                        enable: true,
                        dialog: "draftConfirmation",
                        message:
                          "Are you sure you want to send this draft for approval?",
                        submit: async () => {
                          await handleSentForApproval(
                            row.id,
                            row?.store[0]?.id
                          );
                          handleDialogClose();
                        },
                        closeDialog: () => {
                          handleDialogClose();
                        },
                        props: {
                          loading: updateTerritoryLoading
                        }
                      });
                    }}
                  >
                    <CheckFat size={20} color="black" />
                  </IconButton>
                </Tooltip>
              )}

            {/* Download Draft Button */}
            {/* {row.actions?.includes(TerritoryAction.DOWNLOAD_MAP) && (
              <Tooltip title="Download Draft">
                <IconButton>
                  <FileArrowDown size={20} color="black" />
                </IconButton>
              </Tooltip>
            )} */}
          </Box>
        ),
        name: "Actions",
        border: "unset",
        // align: "center",
        width: "150px",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "150px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)",
          width: "150px"
        }
      }
    ];
  }, [enableSalesHeadTable]);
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
    const pageInfo = territoryListData.territories?.pageInfo;
    if (
      totalRows > territoryListData.territories?.edges?.length &&
      pageInfo?.hasNextPage
    ) {
      territoryListLoadMoreData(
        (previousResults: any, fetchMoreResult: any) => ({
          territories: {
            ...fetchMoreResult?.territories,
            edges: [
              ...previousResults?.territories?.edges,
              ...fetchMoreResult?.territories?.edges
            ]
          }
        }),
        {
          first: rowsPerPage,
          after: pageInfo?.endCursor
        }
      );
    }
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);

    territoryListLoadMoreData(
      (previousResults: any, fetchMoreResult: any) => ({
        territories: {
          ...fetchMoreResult?.territories
        }
      }),
      {
        first: rowsPerPageNew
      }
    );
    setRowsPerPage(rowsPerPageNew);
    setPage(0);
  };

  const visibleRows = React.useMemo(
    () =>
      [
        ...(territoryListData?.territories?.edges.map(edge => edge.node) || [])
      ].slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [page, rowsPerPage, territoryListLoading]
  );

  React.useEffect(() => {
    setPage(0);
    setRowsPerPage(10);
  }, [enableSalesHeadTable]);

  const debouncedSearch2 = React.useCallback(
    debounce((searchValue: string) => {
      setSearchValue(searchValue);
    }, 500),
    []
  );
  React.useEffect(() => {
    setOpenDialog(prev => ({
      ...prev,
      props: { loading: updateTerritoryLoading }
    }));
  }, [updateTerritoryLoading]);
  return (
    <>
      <Box>
        <Grid container spacing={2}>
          <Grid item md={6} xs={12}>
            <SearchBarMui
              placeholder="Search By Customer Name, Phone Number, Address"
              handleOnChange={e => {
                const value = e.target.value;
                debouncedSearch2(value);
              }}
              className={classes.searchBar}
            />
          </Grid>
          <Grid
            item
            md={6}
            xs={12}
            sx={{
              display: "flex",
              justifyContent: "flex-end"
            }}
          >
            <ButtonMui
              buttonType="primary"
              onClick={() => navigate.push("/store-management/territory-map")}
              sx={{
                width: { xs: "100%", md: "auto" }
              }}
            >
              Return to Live Map
            </ButtonMui>
          </Grid>
        </Grid>
      </Box>
      {territoryListLoading ? (
        <TableSkeleton
          rows={rowsPerPage}
          columns={tsmCustomerListColumns.length}
          sx={{ borderRadius: "8.8px" }}
        />
      ) : visibleRows.length === 0 ? (
        <NoResultsFoundBox />
      ) : (
        <>
          <DataTable
            sx={{ borderRadius: "0" }}
            rows={visibleRows}
            columns={
              isHeadSales
                ? salesHeadCustomerListColumns
                : isTSM
                ? tsmCustomerListColumns
                : []
            }
            newTable
            // sorted={true}
          />
          <TablePagination
            rowsPerPageOptions={[5, 10, 20, 50]}
            component="div"
            className={classes.tablePagination}
            count={territoryListData?.territories?.totalCount || 0}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}

      <DraftTableActions
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={handleDialogClose}
        refetch={refetch}
      />
    </>
  );
};

export default DraftTableContainer;
