import { makeStyles } from "@material-ui/core";
import { useTheme } from "@material-ui/core/styles";
import {
  Box,
  CircularProgress,
  Grid,
  Stack,
  SxProps,
  Theme,
  Typography
} from "@mui/material";
import TablePagination from "@mui/material/TablePagination";
import { CongratulationsSvg } from "@saleor/_assets/svgIcons/TerritoryMapSvgs";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import DataTable from "@saleor/components/DataTable/DataTable";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import TableSkeleton from "@saleor/components/TableSkeleton";
import { useCustomersListingQuery } from "@saleor/customer/views/queries.ts";
import useNotifier from "@saleor/hooks/useNotifier";
import { PolygonActionEnum } from "@saleor/types/globalTypes";
import { debounce } from "lodash";
import { Dispatch, SetStateAction } from "react";
import React from "react";
import { useIntl } from "react-intl";

import { useAssignPolygonToTerritory, useExportCustomer } from "../mutations";
import { useStoreSearchQuery } from "../queries";
import ExportCustomerConflictButton from "./ExportCustomerConflictButton";
import MapButtonMui from "./MapButtonMui";

interface StoreProfileActionsProps {
  [key: string]: any;
  openDialog: any;
  setOpenDialog: any;
  handleClose: () => void;
  refetch?: () => void;
  sx?: SxProps<Theme>;
}
const WarningDialog = {
  title: null,
  content(openDialog) {
    return (
      <>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <Box
            height="8rem"
            width="8rem"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            {openDialog.iconProps?.icon || <CongratulationsSvg />}
          </Box>
          <Typography variant="h6" fontFamily={"Inter"} fontWeight="600">
            {openDialog.message}
          </Typography>
        </Box>
      </>
    );
  },
  actions(openDialog) {
    return (
      <Box
        sx={{
          display: "flex",
          width: "100%",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <ButtonMui
          onClick={() => {
            openDialog.closeDialog();
          }}
          fullWidth
          buttonType={"primary"}
          sx={{ maxWidth: "10rem" }}
        >
          Ok
        </ButtonMui>
      </Box>
    );
  }
};
const SuccessDialog = {
  title: (
    <Typography color={"orange"} variant="h5">
      Success!
    </Typography>
  ),
  content(openDialog) {
    return <Typography variant="h6">{openDialog.message}</Typography>;
  },
  actions(openDialog) {
    return (
      <ButtonMui
        onClick={() => {
          openDialog.submit();
          openDialog.closeDialog();
        }}
        fullWidth
        buttonType={"primary"}
      >
        Ok
      </ButtonMui>
    );
  }
};
const ConfirmationDialog = {
  title: null,
  content(openDialog) {
    return <Typography variant="h6">{openDialog.message}</Typography>;
  },
  actions(openDialog) {
    return (
      <Stack
        direction={"row"}
        spacing={2}
        justifyContent={"end"}
        alignItems={"center"}
        sx={{ width: "100%", mx: 2 }}
      >
        <MapButtonMui
          onClick={openDialog.closeDialog}
          fullWidth
          buttonType={"secondary"}
          disabled={openDialog?.props?.loading}
          sx={{ height: "3rem", width: "6rem" }}
        >
          Cancel
        </MapButtonMui>
        <MapButtonMui
          onClick={() => {
            openDialog.submit();
          }}
          fullWidth
          buttonType={openDialog?.props?.loading ? "secondary" : "primary"}
          disabled={openDialog?.props?.loading}
          sx={{ height: "3rem", width: "6rem" }}
        >
          {openDialog?.props?.loading ? <CustomLoader size={25} /> : "Yes"}
        </MapButtonMui>
      </Stack>
    );
  }
};

const OverlapDialog = {
  title: null,
  content(openDialog) {
    return (
      <>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column"
          }}
        >
          <Typography
            variant="h5"
            fontFamily="Inter"
            textAlign="center"
            sx={{ my: 2 }}
          >
            Conflict serviceable area in multiple stores
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: "normal",
              maxWidth: "30rem",
              textAlign: "center",
              width: "100%"
            }}
            fontFamily="Inter"
          >
            {openDialog?.message || "conflicts found"}
          </Typography>
        </Box>
      </>
    );
  },
  actions(openDialog) {
    return (
      <Stack
        direction={"row"}
        spacing={2}
        justifyContent={"end"}
        alignItems={"center"}
        sx={{ width: "100%", mx: 2 }}
      >
        <MapButtonMui
          onClick={openDialog.closeDialog}
          fullWidth
          buttonType={"secondary"}
          disabled={openDialog?.props?.loading}
          sx={{
            minHeight: "3rem",
            maxWidth: "20rem",
            fontFamily: "Inter"
          }}
        >
          I want to see the conflicts and resolve it
        </MapButtonMui>
        <MapButtonMui
          onClick={() => {
            openDialog.submit();
          }}
          fullWidth
          buttonType={openDialog?.props?.loading ? "secondary" : "primary"}
          disabled={openDialog?.props?.loading}
          sx={{
            minHeight: "3rem",
            maxWidth: "12rem",
            fontFamily: "Inter"
          }}
        >
          {openDialog?.props?.loading ? (
            <CustomLoader size={25} />
          ) : (
            "Yes, I want to proceed"
          )}
        </MapButtonMui>
      </Stack>
    );
  }
};
const AssignAreaDialog = ({
  openDialog,
  setOpenDialog,
  refetch,
  handleClose
}) => {
  const theme = useTheme();

  const [selectedStore, setSelectedStore] = React.useState([]);
  const [conflictMessages, setConflictMessages] = React.useState([]);
  const [customerDialog, setCustomerDialog] = React.useState({
    enable: false,
    customers: [],
    store: {},
    selectedStore: {},
    migrationType: "",
    action: null,
    polygon: {},
    territoryId: null,
    majorAction: null
  });
  const handleCustomerDialogClose = () => {
    setCustomerDialog({
      enable: false,
      customers: [],
      store: {},
      selectedStore: {},
      migrationType: "",
      action: null,
      polygon: {},
      territoryId: null,
      majorAction: null
    });
  };
  // const [searchValue, setSearchValue] = React.useState("");
  const notify = useNotifier();
  const intl = useIntl();
  const queryObject = useStoreSearchQuery({
    displayLoader: true,
    variables: {
      filter: {
        excludeNonTerritory: true
      },
      first: 10
    }
  });
  const {
    data: storeListData,
    loading: storeListLoading,
    error: storeListError
  } = queryObject;

  const storeList = React.useMemo(() => {
    const baseList =
      storeListData?.clients?.edges
        ?.map(item => {
          if (item?.node?.id === openDialog.props.storeId) {
            return;
          }
          return {
            key: item?.node?.clientCode,
            value: item?.node?.id,
            ...item
          };
        })
        .filter(Boolean) || [];
    return baseList;
  }, [storeListData]);
  const [
    assignPolygonToTerritory,
    { loading: assignLoading }
  ] = useAssignPolygonToTerritory({
    onError: (err: any) => {
      console.error(err);
      refetch();
    }
  });

  const renderCustomerDialogProps = () => ({
    title: <></>,
    content() {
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
                }
              }),
              { name: "CustomerDialog" }
            ),
          []
        )();
      const classes = useStyles();
      const theme = useTheme();
      const [rowsPerPage, setRowsPerPage] = React.useState(10);
      const [page, setPage] = React.useState(0);
      const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
      };
      const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement>
      ) => {
        const rowsPerPageNew = parseInt(event.target.value, 10);
        setRowsPerPage(rowsPerPageNew);
        setPage(0);
      };
      const visibleRows = React.useMemo(
        () =>
          [...(customerDialog?.customers || [])].slice(
            page * rowsPerPage,
            page * rowsPerPage + rowsPerPage
          ),
        [page, rowsPerPage, customerDialog]
      );
      const customerListColumns = React.useMemo(() => {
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
            address.countryArea,
            address.postalCode
          ].filter(
            part => !!part && typeof part === "string" && part.trim() !== ""
          );
          return parts.length ? parts.join(", ") : "No address available";
        };

        return [
          {
            formatter: (row): React.ReactNode => {
              const gender =
                row?.extraData?.find(({ key }: any) => key === "gender")
                  ?.value ?? "";
              const prefix =
                gender === "MALE" ? "Mr." : gender === "FEMALE" ? "Ms." : "";
              const firstName = toTitleCase(row?.firstName || "");
              const lastName = toTitleCase(row?.lastName || "");

              return (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Typography variant="body2">
                    {`${prefix} ${firstName} ${lastName}`.trim()}
                  </Typography>
                </Stack>
              );
            },
            name: "Name",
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
            formatter: (row): React.ReactNode => {
              const addressText = formatAddress(row?.defaultShippingAddress);
              return (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Typography variant="body2">{addressText}</Typography>
                </Stack>
              );
            },
            name: "Address(Flat,Society)",
            border: "unset",
            align: "center",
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
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography variant="body2">{row?.phone || "NA"}</Typography>
              </Stack>
            ),
            name: "Mobile",
            border: "unset",
            align: "center",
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
          },
          {
            formatter: (row): React.ReactNode => {
              const migrationType = customerDialog.migrationType;
              const selectedStore = customerDialog.selectedStore;
              const addressText = formatAddress(row?.client?.storeAddress);
              const selectedStoreAddressText = formatAddress(
                selectedStore?.storeAddress
              );

              const displayText =
                migrationType === "migrationSummary" ||
                migrationType === "unassignedCount" ||
                migrationType === "assignedCount"
                  ? `${
                      row?.client?.clientCode
                        ? `${row?.client?.clientCode} - ${addressText}`
                        : "N/A"
                    }`
                  : migrationType === "migrationSummaryToOtherStores"
                  ? `${
                      selectedStore?.clientCode
                        ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
                        : "N/A"
                    }`
                  : "N/A";

              return (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center", justifyContent: "center" }}
                >
                  <Typography
                    variant="body2"
                    sx={{ padding: "0 0.5rem" }}
                    marginLeft="5px"
                  >
                    {displayText}
                  </Typography>
                </Stack>
              );
            },
            name: "Before Conflict",
            border: "unset",
            align: "center",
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
            formatter: (row): React.ReactNode => {
              const { action, store, selectedStore } = customerDialog;
              const migrationType = customerDialog.migrationType;
              const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

              const storeAddressText = formatAddress(store?.storeAddress);
              const selectedStoreAddressText = formatAddress(
                selectedStore?.storeAddress
              );
              const rowAddressText = formatAddress(row?.client?.storeAddress);
              const displayText =
                (migrationType === "migrationSummary" ||
                  migrationType === "assignedCount") &&
                isDelete
                  ? `${
                      store?.clientCode
                        ? `${store?.clientCode} - ${storeAddressText}`
                        : "N/A"
                    }`
                  : (migrationType === "migrationSummary" ||
                      migrationType === "assignedCount") &&
                    !isDelete
                  ? `${
                      selectedStore?.clientCode
                        ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
                        : "N/A"
                    }`
                  : migrationType === "migrationSummaryToOtherStores"
                  ? `${
                      row?.client?.clientCode
                        ? `${row?.client?.clientCode} - ${rowAddressText}`
                        : "N/A"
                    }`
                  : "N/A";

              return (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center", justifyContent: "center" }}
                >
                  <Typography
                    variant="body2"
                    sx={{ padding: "0 0.5rem" }}
                    marginLeft="5px"
                  >
                    {displayText}
                  </Typography>
                </Stack>
              );
            },
            name: "After Conflict",
            border: "unset",
            align: "center",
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
          }
        ];
      }, [customerDialog]);

      React.useEffect(() => {
        setPage(0);
        setRowsPerPage(10);
      }, [customerDialog]);
      return (
        <Stack spacing={2} width={"70rem"}>
          {/* {JSON.stringify(customerDialog)} */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, fontFamily: "Inter" }}
            >
              Customers Conflict Details
            </Typography>
            <ExportCustomerConflictButton
              action={customerDialog?.action}
              polygonId={
                customerDialog?.action === PolygonActionEnum.DELETE_POLYGON ||
                customerDialog?.action === PolygonActionEnum.ASSIGN_POLYGON ||
                customerDialog?.action === PolygonActionEnum.EDIT_POLYGON
                  ? customerDialog.polygon?.id || null
                  : null
              }
              territoryId={
                customerDialog?.action === PolygonActionEnum.ASSIGN_POLYGON ||
                customerDialog?.action === PolygonActionEnum.ADD_NEW_POLYGON
                  ? customerDialog.territoryId || null
                  : null
              }
              coordinates={
                customerDialog?.action === PolygonActionEnum.ADD_NEW_POLYGON ||
                customerDialog?.action === PolygonActionEnum.EDIT_POLYGON
                  ? customerDialog.polygon?.coordinates || []
                  : []
              }
            />
          </Box>
          <DataTable
            sx={{ borderRadius: "0" }}
            rows={visibleRows}
            columns={customerListColumns}
            newTable
            // sorted={true}
          />
          <TablePagination
            rowsPerPageOptions={[5, 10, 20, 50]}
            component="div"
            className={classes.tablePagination}
            count={customerDialog.customers.length || 0}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Stack>
      );
    },
    actions() {
      return null;
    }
  });

  React.useEffect(() => {
    if (selectedStore.length) {
      function formatClientMessages(
        assignedUsers = [],
        unassignedUsers = [],
        migrationSummary = [],
        selectedStoreCode = null,
        migrationSummaryToOtherStores = [],
        action = null,
        polygon,
        territoryId
      ) {
        const messages = [];

        // Unassigned users
        if (unassignedUsers.length > 0) {
          const count = unassignedUsers.length;

          messages.push({
            message: `${count} customer${count > 1 ? "s" : ""} ${
              count > 1 ? "are" : "is"
            } getting removed from your ${selectedStoreCode} store.`,
            customerIds: unassignedUsers,
            polygon,
            territoryId,
            action: PolygonActionEnum.ASSIGN_POLYGON,
            migrationType: "unassignedCount"
          });
          // const clientMap = new Map();

          // for (const { id, client } of unassignedUsers) {
          //   const key = client?.clientCode || "Unassigned";

          //   if (!clientMap.has(key)) {
          //     clientMap.set(key, {
          //       clientCode: key,
          //       customerIds: []
          //     });
          //   }

          //   clientMap.get(key).customerIds.push(id);
          // }

          // for (const { clientCode, customerIds } of clientMap.values()) {
          //   const count = customerIds.length;
          //   messages.push({
          //     message: `${count} customer${count > 1 ? "s" : ""} ${
          //       count > 1 ? "are" : "is"
          //     } getting removed from your ${selectedStoreCode} store.`,
          //     customerIds,
          //     polygon,
          //     territoryId
          //   });
          // }
        }

        if (assignedUsers.length > 0) {
          const count = assignedUsers.length;
          messages.push({
            message: `${count} customer${count > 1 ? "s" : ""} ${
              count > 1 ? "are" : "is"
            } getting transferred from your ${selectedStoreCode} store to ${
              selectedStore[0]?.node.clientCode
            }`,
            customerIds: assignedUsers,
            polygon,
            territoryId,
            action: PolygonActionEnum.ASSIGN_POLYGON,

            selectedStore: selectedStore[0]?.node,
            migrationType: "assignedCount"
          });
          // const clientMap = new Map();

          // for (const { id, client } of assignedUsers) {
          //   const key = client?.clientCode || "assigned";

          //   if (!clientMap.has(key)) {
          //     clientMap.set(key, {
          //       clientCode: key,
          //       customerIds: []
          //     });
          //   }

          //   clientMap.get(key).customerIds.push(id);
          // }

          // for (const { clientCode, customerIds } of clientMap.values()) {
          //   const count = customerIds.length;
          //   messages.push({
          //     message: `${count} customer${count > 1 ? "s" : ""} ${
          //       count > 1 ? "are" : "is"
          //     } getting transferred from your ${selectedStoreCode} store to ${
          //       selectedStore?.clientCode
          //     }`,
          //     customerIds,
          //     polygon,
          //     territoryId
          //   });
          // }
        }

        // Incoming users (from other stores or new)
        for (const { storeCode, users } of migrationSummary) {
          if (!users || users.length === 0 || storeCode === selectedStoreCode) {
            continue;
          }

          const customerIds = users;
          const count = customerIds.length;

          const message =
            storeCode === "new_user"
              ? `${count} new customer${
                  count > 1 ? "s" : ""
                } are coming into your ${selectedStoreCode} store.`
              : `${count} customer${count > 1 ? "s" : ""} ${
                  count > 1 ? "are" : "is"
                } ${
                  action === PolygonActionEnum.DELETE_POLYGON
                    ? `getting removed from ${selectedStoreCode}`
                    : `coming from store ${storeCode} to your ${selectedStoreCode} store.`
                }`;

          messages.push({
            message,
            customerIds,
            polygon,
            territoryId,
            migrationType: "migrationSummary",
            action: PolygonActionEnum.ASSIGN_POLYGON
          });
        }

        // Outgoing users (leaving current store to other stores)
        for (const {
          storeCode: targetStoreCode,
          users
        } of migrationSummaryToOtherStores) {
          if (
            !users ||
            users.length === 0 ||
            !targetStoreCode ||
            targetStoreCode === selectedStoreCode
          ) {
            continue;
          }

          const customerIds = users;
          const count = customerIds.length;

          const message = `${count} customer${count > 1 ? "s" : ""} ${
            count > 1 ? "are" : "is"
          } getting transferred from your ${selectedStoreCode} store to store ${targetStoreCode}.`;

          messages.push({
            message,
            customerIds,
            polygon,
            territoryId,
            migrationType: "migrationSummaryToOtherStores",
            action: PolygonActionEnum.ASSIGN_POLYGON
          });
        }

        return messages;
      }
      const variables = {
        polygonId: openDialog.props.polygon.id,
        territoryId: selectedStore[0]?.node?.territoryId,
        execute: false
      };
      assignPolygonToTerritory({ variables }).then(async res => {
        const assigned =
          res.data.assignPolygonToTerritory?.assignedCount?.users || [];
        const unassigned =
          res.data.assignPolygonToTerritory?.unassignedCount?.users || [];
        const migrationSummary =
          res.data.assignPolygonToTerritory?.migrationSummary || [];
        const migrationSummaryToOtherStores =
          res.data.assignPolygonToTerritory?.migrationSummaryToOtherStores ||
          [];
        const allMessages = formatClientMessages(
          assigned,
          unassigned,
          migrationSummary,
          openDialog?.props?.storeCode,
          migrationSummaryToOtherStores,
          null,
          openDialog.props.polygon,
          selectedStore[0]?.node.territoryId
        );
        setConflictMessages(allMessages);
      });
    }
  }, [selectedStore]);

  const handleAssignTerritory = async () => {
    // if (allMessages.length > 0) {
    // await new Promise(resolve => {
    //   setOpenDialog({
    //     enable: true,
    //     dialog: "exportCustomer",
    //     submit: async () => {
    //       const newVariables = {
    //         polygonId: openDialog.props.polygon.id,
    //         territoryId: selectedStore[0].node.territoryId,
    //         execute: true
    //       };
    //       setOpenDialog(prev => ({
    //         ...prev,
    //         props: {
    //           ...prev.props,
    //           loading: true
    //         }
    //       }));
    //       await assignPolygonToTerritory({ variables: newVariables }).then(
    //         res => {
    //           setOpenDialog(prev => ({
    //             ...prev,
    //             props: {
    //               ...prev.props,
    //               loading: false
    //             }
    //           }));
    //           handleClose();
    //         }
    //       );
    //       resolve(true);
    //     },
    //     closeDialog: handleClose,
    //     props: {
    //       customers: allMessages,
    //       loading: false
    //     }
    //   });
    // });
    // } else {
    const newVariables = {
      polygonId: openDialog.props.polygon.id,
      territoryId: selectedStore[0]?.node.territoryId,
      execute: true
    };
    await assignPolygonToTerritory({ variables: newVariables }).then(res => {
      handleClose();
    });
    // }
    return setOpenDialog({
      enable: true,
      dialog: "warning",
      submit: handleClose,
      closeDialog: () => {
        refetch();
        handleClose();
      },
      message: `Area assigned successfully to ${selectedStore[0]?.node.clientCode}`
    });
    // });
  };

  const handleStoreChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const selectedValues = event.target.value as string[];
    const allOptions = event.options;
    const selectedOptions =
      allOptions.filter(opt => opt.value === selectedValues) || [];
    setSelectedStore(selectedOptions);
  };
  return (
    <>
      <Stack
        spacing={3}
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "1.2rem",
            textAlign: "center",
            fontFamily: "Inter",
            maxWidth: "19rem"
          }}
        >
          Select the store to reassign territory
        </Typography>
        <Box width={"100%"}>
          <Typography sx={{ fontWeight: 500, fontSize: "0.8rem" }}>
            Select Store
          </Typography>
          <CustomSelectNew
            searchPlaceholder="Search by Store Code, Name or Address"
            options={storeList}
            value={selectedStore || []}
            queryObject={queryObject}
            // multiSelect
            searchable
            isRadio
            // onSearchChange={handleSearchChange}
            handleChange={handleStoreChange}
            infiniteScroll
            MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 300,
                  overflowY: "hidden"
                }
              }
            }}
          />
        </Box>
        <Box
          sx={{
            maxWidth: "22rem",
            display: conflictMessages.length > 0 ? "block" : "none"
          }}
        >
          {conflictMessages.length > 0 &&
            !assignLoading &&
            conflictMessages.map(
              (
                {
                  message,
                  customerIds,
                  store,
                  selectedStore,
                  migrationType,
                  action,
                  polygon,
                  territoryId,
                  majorAction
                },
                index
              ) => (
                <>
                  <Typography
                    key={index}
                    sx={{ fontFamily: "Inter" }}
                    variant="subtitle2"
                  >
                    {message}
                    <Box
                      component="span"
                      sx={{
                        fontWeight: "bold",
                        textDecoration: "underline",
                        cursor: "pointer",
                        ml: 1,
                        whiteSpace: "nowrap",
                        color: "#E77A50"
                      }}
                      onClick={() =>
                        // exportCustomerLoading
                        //   ? null
                        //   : handleCustomerExport(customerIds)
                        setCustomerDialog({
                          enable: true,
                          customers: customerIds,
                          store,
                          selectedStore,
                          migrationType,
                          action,
                          polygon,
                          territoryId,
                          majorAction
                        })
                      }
                    >
                      View Customers
                    </Box>
                  </Typography>
                </>
              )
            )}
        </Box>
        <Grid container gap={2} maxWidth={"22rem"}>
          <MapButtonMui
            onClick={handleAssignTerritory}
            fullWidth
            buttonType={
              !selectedStore.length || assignLoading ? "secondary" : "primary"
            }
            disabled={!selectedStore.length || assignLoading}
            sx={{ height: "2.5rem" }}
          >
            {assignLoading ? <CustomLoader size={25} /> : "Assign Area"}
          </MapButtonMui>
          <MapButtonMui
            onClick={openDialog.closeDialog}
            fullWidth
            buttonType="primary"
            disabled={assignLoading}
            sx={{ height: "2.5rem" }}
          >
            Cancel
          </MapButtonMui>
        </Grid>
      </Stack>
      <CustomDialogMui
        open={customerDialog?.enable}
        actions={renderCustomerDialogProps().actions()}
        title={renderCustomerDialogProps().title}
        handleClose={handleCustomerDialogClose}
        sx={{
          "& .MuiDialog-paper": {
            width: "auto", // allow growing based on content
            maxWidth: "unset", // remove MUI's default 600px max
            [theme.breakpoints.up("md")]: {
              minWidth: "30rem"
            }
          },
          "& .MuiDialogContent-root": {
            maxHeight: "60vh", // enable scrolling
            overflowY: "auto" // enable scrollbar
          }
        }}
        // closeIcon={false}
        // backDropClick={false}
      >
        {renderCustomerDialogProps().content()}
      </CustomDialogMui>
    </>
  );
};

const SavingDialog = ({ openDialog }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <CircularProgress sx={{ color: theme.palette.primary.main }} />
    </Box>
  );
};

const ExportCustomerDialog = ({ openDialog }) => {
  const notify = useNotifier();
  const intl = useIntl();
  const theme = useTheme();
  const [customerDialog, setCustomerDialog] = React.useState({
    enable: false,
    customers: [],
    store: {},
    selectedStore: {},
    migrationType: "",
    action: null,
    polygon: {},
    territoryId: null,
    majorAction: null
  });
  const handleCustomerDialogClose = () => {
    setCustomerDialog({
      enable: false,
      customers: [],
      store: {},
      selectedStore: {},
      migrationType: "",
      action: null,
      polygon: {},
      territoryId: null,
      majorAction: null
    });
  };

  const renderCustomerDialogProps = () => ({
    title: <></>,
    content() {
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
                }
              }),
              { name: "CustomerDialog" }
            ),
          []
        )();
      const classes = useStyles();
      const theme = useTheme();
      const [rowsPerPage, setRowsPerPage] = React.useState(10);
      const [page, setPage] = React.useState(0);
      const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
      };
      const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement>
      ) => {
        const rowsPerPageNew = parseInt(event.target.value, 10);
        setRowsPerPage(rowsPerPageNew);
        setPage(0);
      };
      const visibleRows = React.useMemo(
        () =>
          [...(customerDialog?.customers || [])].slice(
            page * rowsPerPage,
            page * rowsPerPage + rowsPerPage
          ),
        [page, rowsPerPage, customerDialog]
      );
      const customerListColumns = React.useMemo(() => {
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
            address.countryArea,
            address.postalCode
          ].filter(
            part => !!part && typeof part === "string" && part.trim() !== ""
          );
          return parts.length ? parts.join(", ") : "No address available";
        };

        return [
          {
            formatter: (row): React.ReactNode => {
              const gender =
                row?.extraData?.find(({ key }: any) => key === "gender")
                  ?.value ?? "";
              const prefix =
                gender === "MALE" ? "Mr." : gender === "FEMALE" ? "Ms." : "";
              const firstName = toTitleCase(row?.firstName || "");
              const lastName = toTitleCase(row?.lastName || "");

              return (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Typography variant="body2">
                    {`${prefix} ${firstName} ${lastName}`.trim()}
                  </Typography>
                </Stack>
              );
            },
            name: "Name",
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
            formatter: (row): React.ReactNode => {
              const addressText = formatAddress(row?.defaultShippingAddress);
              return (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Typography variant="body2">{addressText}</Typography>
                </Stack>
              );
            },
            name: "Address(Flat,Society)",
            border: "unset",
            align: "center",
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
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography variant="body2">{row?.phone || "NA"}</Typography>
              </Stack>
            ),
            name: "Mobile",
            border: "unset",
            align: "center",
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
          },
          {
            formatter: (row): React.ReactNode => {
              const migrationType = customerDialog.migrationType;
              const selectedStore = customerDialog.selectedStore;
              const addressText = formatAddress(row?.client?.storeAddress);
              const selectedStoreAddressText = formatAddress(
                selectedStore?.storeAddress
              );
              const displayText =
                migrationType === "migrationSummary" ||
                migrationType === "unassignedCount" ||
                migrationType === "assignedCount"
                  ? `${
                      row?.client?.clientCode
                        ? `${row?.client?.clientCode} - ${addressText}`
                        : "Unassigned"
                    }`
                  : migrationType === "migrationSummaryToOtherStores"
                  ? `${
                      selectedStore?.clientCode
                        ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
                        : "Unassigned"
                    }`
                  : "Unassigned";

              return (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center", justifyContent: "center" }}
                >
                  <Typography
                    variant="body2"
                    sx={{ padding: "0 0.5rem" }}
                    marginLeft="5px"
                  >
                    {displayText}
                  </Typography>
                </Stack>
              );
            },
            name: "Before Conflict",
            border: "unset",
            align: "center",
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
            formatter: (row): React.ReactNode => {
              const { action, store, selectedStore } = customerDialog;
              const migrationType = customerDialog.migrationType;
              const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

              const storeAddressText = formatAddress(store?.storeAddress);
              const selectedStoreAddressText = formatAddress(
                selectedStore?.storeAddress
              );
              const rowAddressText = formatAddress(row?.client?.storeAddress);

              const displayText =
                (migrationType === "migrationSummary" ||
                  migrationType === "assignedCount") &&
                isDelete
                  ? `${
                      store?.clientCode
                        ? `${store?.clientCode} - ${storeAddressText}`
                        : "Unassigned"
                    }`
                  : (migrationType === "migrationSummary" ||
                      migrationType === "assignedCount") &&
                    !isDelete
                  ? `${
                      selectedStore?.clientCode
                        ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
                        : "Unassigned"
                    }`
                  : migrationType === "migrationSummaryToOtherStores"
                  ? `${
                      store?.clientCode
                        ? `${store?.clientCode} - ${storeAddressText}`
                        : "Unassigned"
                    }`
                  : "Unassigned";

              return (
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center", justifyContent: "center" }}
                >
                  <Typography
                    variant="body2"
                    sx={{ padding: "0 0.5rem" }}
                    marginLeft="5px"
                  >
                    {displayText}
                  </Typography>
                </Stack>
              );
            },
            name: "After Conflict",
            border: "unset",
            align: "center",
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
          }
        ];
      }, [customerDialog]);

      React.useEffect(() => {
        setPage(0);
        setRowsPerPage(10);
      }, [customerDialog]);
      return (
        <Stack spacing={2} width={"70rem"}>
          {/* {JSON.stringify(customerDialog)} */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, fontFamily: "Inter" }}
            >
              Customers Conflict Details
            </Typography>
            <ExportCustomerConflictButton
              action={customerDialog?.action}
              customerIds={customerDialog.customers
                ?.map(user => user.id)
                .filter(Boolean)}
              polygonId={
                customerDialog?.action === PolygonActionEnum.DELETE_POLYGON ||
                customerDialog?.action === PolygonActionEnum.ASSIGN_POLYGON ||
                customerDialog?.action === PolygonActionEnum.EDIT_POLYGON
                  ? customerDialog.polygon?.id || null
                  : null
              }
              territoryId={
                customerDialog?.action === PolygonActionEnum.ASSIGN_POLYGON ||
                customerDialog?.action === PolygonActionEnum.ADD_NEW_POLYGON
                  ? customerDialog.territoryId || null
                  : null
              }
              coordinates={
                customerDialog?.action === PolygonActionEnum.ADD_NEW_POLYGON ||
                customerDialog?.action === PolygonActionEnum.EDIT_POLYGON
                  ? customerDialog.polygon?.coordinates || []
                  : []
              }
            />
          </Box>
          <DataTable
            sx={{ borderRadius: "0" }}
            rows={visibleRows}
            columns={customerListColumns}
            newTable
            // sorted={true}
          />
          <TablePagination
            rowsPerPageOptions={[5, 10, 20, 50]}
            component="div"
            className={classes.tablePagination}
            count={customerDialog.customers.length || 0}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Stack>
      );
    },
    actions() {
      return null;
    }
  });

  return (
    <>
      <Box
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Typography
          variant="h5"
          fontFamily="Inter"
          textAlign="center"
          sx={{ my: 2 }}
        >
          Conflict in serviceable area detected
        </Typography>
      </Box>
      <Stack
        spacing={2}
        sx={{
          mb: 4
        }}
      >
        {(openDialog.props.customers || []).map(
          (
            {
              message,
              customerIds,
              store,
              selectedStore,
              migrationType,
              action,
              polygon,
              territoryId,
              majorAction
            },
            index
          ) => (
            <>
              <Typography
                key={index}
                variant="body1"
                textAlign={"center"}
                maxWidth={"30rem"}
              >
                {message}
                <Box
                  component="span"
                  sx={{
                    fontWeight: "bold",
                    textDecoration: "underline",
                    cursor: "pointer",
                    ml: 1,
                    whiteSpace: "nowrap",
                    color: "#E77A50"
                  }}
                  onClick={() =>
                    // exportCustomerLoading
                    //   ? null
                    //   : handleCustomerExport(customerIds)
                    setCustomerDialog({
                      enable: true,
                      customers: customerIds,
                      store,
                      selectedStore,
                      migrationType,
                      action,
                      polygon,
                      territoryId,
                      majorAction
                    })
                  }
                >
                  View Customers
                </Box>
              </Typography>
            </>
          )
        )}
      </Stack>
      <Box
        sx={{
          display: "flex",
          gap: 1,
          width: "100%",
          whiteSpace: "wrap",
          justifyContent: "space-between"
        }}
      >
        <MapButtonMui
          onClick={openDialog.closeDialog}
          fullWidth
          buttonType={"secondary"}
          disabled={openDialog?.props?.loading}
          sx={{ minHeight: "3rem", maxWidth: "10rem" }}
        >
          Close
        </MapButtonMui>
        <MapButtonMui
          onClick={openDialog.submit}
          fullWidth
          buttonType={openDialog?.props?.loading ? "secondary" : "primary"}
          disabled={openDialog?.props?.loading || false}
          sx={{ minHeight: "3rem", maxWidth: "25rem" }}
        >
          {openDialog?.props?.loading ? (
            <CustomLoader />
          ) : (
            <>
              {openDialog.props.customers[0]?.majorAction ===
              PolygonActionEnum.DELETE_POLYGON
                ? "Delete Area & Make Customers Unassigned"
                : openDialog.props.customers[0]?.majorAction ===
                  PolygonActionEnum.ADD_NEW_POLYGON
                ? "Assign Customers & Create Area"
                : "Move Customers & Update Serviceable Area"}
            </>
          )}
        </MapButtonMui>
      </Box>
      <CustomDialogMui
        open={customerDialog?.enable}
        actions={renderCustomerDialogProps().actions()}
        title={renderCustomerDialogProps().title}
        handleClose={handleCustomerDialogClose}
        sx={{
          "& .MuiDialog-paper": {
            width: "auto", // allow growing based on content
            maxWidth: "unset", // remove MUI's default 600px max
            [theme.breakpoints.up("md")]: {
              minWidth: "30rem"
            }
          },
          "& .MuiDialogContent-root": {
            maxHeight: "60vh", // enable scrolling
            overflowY: "auto" // enable scrollbar
          },
          zIndex: 1500
        }}
        // closeIcon={false}
        // backDropClick={false}
      >
        {renderCustomerDialogProps().content()}
      </CustomDialogMui>
    </>
  );
};

const StoreProfileActions = ({
  openDialog,
  setOpenDialog,
  handleClose,
  refetch,
  sx,
  ...props
}: StoreProfileActionsProps) => {
  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "confirmation":
        return ConfirmationDialog;
      case "warning":
        return WarningDialog;
      case "success":
        return SuccessDialog;
      case "overlap":
        return OverlapDialog;
      case "assignArea":
        return {
          title: null,
          content(openDialog) {
            return (
              <AssignAreaDialog
                openDialog={openDialog}
                setOpenDialog={setOpenDialog}
                refetch={refetch}
                handleClose={handleClose}
              />
            );
          },
          actions(openDialog) {
            return null;
          }
        };
      case "saving":
        return {
          title: (
            <Typography color="orange" variant="h5">
              {openDialog.message || "Saving..."}
            </Typography>
          ),
          content(openDialog) {
            return <SavingDialog openDialog={openDialog} />;
          },
          actions(openDialog) {
            return null;
          }
        };
      case "exportCustomer":
        return {
          title: null,
          content(openDialog) {
            return <ExportCustomerDialog openDialog={openDialog} />;
          },
          actions(openDialog) {
            return null;
          }
        };
      default:
        return {
          title: null,
          content(openDialog) {
            return null;
          },
          actions(openDialog) {
            return null;
          }
        };
    }
  };
  return (
    <>
      <CustomDialogMui
        open={openDialog?.enable}
        actions={renderDialogProps().actions(openDialog)}
        title={renderDialogProps().title}
        handleClose={handleClose}
        closeIcon={false}
        backDropClick={false}
        disableEscapeKeyDown
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "20px"
          },
          ...sx
        }}
        {...props}
      >
        {renderDialogProps().content(openDialog)}
      </CustomDialogMui>
    </>
  );
};

export default StoreProfileActions;
