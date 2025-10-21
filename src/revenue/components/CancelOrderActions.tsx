import { useTheme } from "@material-ui/core";
import { Box, CircularProgress, Grid, Stack, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import DataTable from "@saleor/components/DataTable/DataTable";
import { UserStaffType } from "@saleor/types/globalTypes";
import moment from "moment-timezone";
import React from "react";
const LogDialog = ({ openDialog, setOpenDialog }) => {
  const cancelOrderListColumn = React.useMemo(() => {
    const theme = useTheme();
    const StaffType = {
      [UserStaffType.SUPER_ADMIN]: "Super Admin",
      [UserStaffType.RUNNER]: "Runner",
      [UserStaffType.STORE_ADMIN]: "Store Admin",
      [UserStaffType.COMPANY_ADMIN]: "Company Admin"
    };
    return [
      {
        formatter: (): React.ReactNode => {
          const user = openDialog?.data?.user;
          const firstName = user?.firstName?.trim();
          const lastName = user?.lastName?.trim();

          const displayName =
            firstName || lastName
              ? `${firstName || ""} ${lastName || ""}`.trim()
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
                {displayName}
              </Typography>
            </Stack>
          );
        },
        name: "Customer Name",
        width: "150px",
        // key: "dateField",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)",
          py: "1rem"
        }
      },
      {
        formatter: (row): React.ReactNode => {
          const edges = openDialog.data?.returnedGarments?.edges;

          let content = "N/A";

          if (edges.length > 0) {
            const returnedBy = edges[0]?.node?.returnedBy;

            if (returnedBy) {
              const firstName = returnedBy.firstName || "-";
              const lastName = returnedBy.lastName || "-";

              let decodedId = "-";
              try {
                decodedId = returnedBy.id
                  ? atob(returnedBy.id).replace("User:", "")
                  : "-";
              } catch (e) {
                decodedId = "Invalid ID";
              }

              const staffType =
                StaffType?.[returnedBy.staffType as keyof typeof StaffType] ||
                "-";

              content = `${firstName} ${lastName} (id: ${decodedId}, Staff: ${staffType})`;
            }
          }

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
                {content}
              </Typography>
            </Stack>
          );
        },
        name: "Cancelled By",
        width: "150px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)",
          py: "1rem"
        }
      },
      {
        formatter: (row): React.ReactNode => {
          const edges = openDialog?.data?.returnedGarments?.edges ?? [];
          const createdOn = edges.length > 0 ? edges[0]?.node?.createdOn : null;
          const formattedDate =
            createdOn && moment(createdOn).isValid()
              ? moment(createdOn).format("DD-MM-YYYY [at] HH:mm")
              : "N/A";

          return (
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center", justifyContent: "center" }}
            >
              <Typography
                variant="body2"
                sx={{ padding: "0 0.5rem", ml: "5px" }}
              >
                {formattedDate}
              </Typography>
            </Stack>
          );
        },
        name: "Cancelled On",
        width: "120px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)",
          py: "1rem"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                // fontSize: "0.8rem",
                // fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {openDialog.data?.returnedGarments?.edges?.length > 0
                ? openDialog.data?.returnedGarments?.edges[0].node?.reason
                : "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Reason of Cancellation",
        width: "120px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)",
          py: "1rem"
        }
      },
      {
        formatter: (row, index): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                // fontSize: "0.8rem",
                // fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {openDialog.data?.customerNote || "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Detail Remark",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",

          border: `1px solid ${theme.palette.grey[200]}`,

          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)",
          py: "1rem"
        }
      }
    ];
  }, []);
  const cancelOrderListRows = [{}];
  return (
    <>
      <Box sx={{ minWidth: "40rem" }}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "1rem",
            mb: "1rem"
          }}
        >
          Order No.: {openDialog.data?.number}
        </Typography>
        <DataTable
          columns={cancelOrderListColumn}
          rows={cancelOrderListRows}
          newTable
          sx={{ borderRadius: "15px" }}
        />
      </Box>
    </>
  );
};

const CancelOrderActions = ({ openDialog, setOpenDialog, handleClose }) => {
  const theme = useTheme();

  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "logDialog":
        return {
          title: (
            <Typography sx={{ fontWeight: 600, fontSize: "1.25rem" }}>
              Order Cancel Log
            </Typography>
          ),
          content(openDialog) {
            return (
              <LogDialog
                openDialog={openDialog}
                setOpenDialog={setOpenDialog}
              />
            );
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
        sx={{
          "& .MuiDialog-paper": {
            width: "auto", // allow growing based on content
            maxWidth: "unset", // remove MUI's default 600px max
            [theme.breakpoints.up("md")]: {
              minWidth: "40rem"
            }
          },
          "& .MuiDialogContent-root": {
            maxHeight: "60vh", // enable scrolling
            overflowY: "auto" // enable scrollbar
          }
        }}
      >
        {renderDialogProps().content(openDialog)}
      </CustomDialogMui>
    </>
  );
};

export default CancelOrderActions;
