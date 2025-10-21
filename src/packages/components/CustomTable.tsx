import { Button, Stack, Typography } from "@mui/material";
import DataTable from "@saleor/components/DataTable/DataTable";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import moment from "moment-timezone";
import React from "react";
import { useIntl } from "react-intl";

import { usePackageDelete, usePackageUpdate } from "../mutations";
import PackageActions from "./PackageActions";

export interface PackagePrototype {
  id: string;
  name: string;
  description: string;
  amount: number;
  disountPercent: number;
  isActive: boolean;
  packageType: string;
  activeCustomers: number;
  validity: Date;
  availableFor: {
    totalCount: number;
  };
}

const CustomTable = ({ rows, rowsPerPageOptions = [5, 10, 25], refetch }) => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: "",
    submit: () => {},
    closeDialog: () => {},
    message: null
  });
  const handleNavigatePackage = (action, id) => {
    if (action === "view") {
      navigate(`/packages/view-package/${id}`);
      return;
    }
    if (action === "edit") {
      navigate(`/packages/edit-package/${id}`);
      return;
    }
  };

  const [packageUpdate, { loading: packageUpdateLoading }] = usePackageUpdate({
    onCompleted: async (data: any) => {
      const errors = data?.packageUpdate?.packageErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: errors[0].message,
            id: "package_update_fail"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Package Updated Successfully",
            description: "Package Updated Successfully",
            id: "package_update_success"
          })
        });
        refetch();
      }
    },
    onError: (err: any) => {
      console.error(err);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error Package Update",
          description: err.message || "An unknown error occurred",
          id: "package_delete_fail"
        })
      });
    }
  });
  const [packageDelete, { loading: packageDeleteLoading }] = usePackageDelete({
    onCompleted: async (data: any) => {
      const errors = data?.packageDelete?.packageErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: errors[0].message,
            id: "package_delete_fail"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Package Deleted Successfully",
            description: "Package Deleted Successfully",
            id: "package_delete_success"
          })
        });
        refetch();
      }
    },
    onError: (err: any) => {
      console.error(err);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error Package Delete",
          description: err.message || "An unknown error occurred",
          id: "package_delete_fail"
        })
      });
    }
  });

  const handleCloseDialog = () =>
    setOpenDialog({
      enable: false,
      dialog: "",
      submit: () => {},
      closeDialog: () => {},
      message: null
    });

  const handleActions = (action, row) => {
    if (action === "active") {
      return setOpenDialog({
        enable: true,
        dialog: "confirmation",
        submit: async () => {
          await packageUpdate({
            variables: {
              input: {
                packageId: row?.id,
                active: !row?.isActive,
                inclusion: "ALL"
              }
            }
          });
        },
        closeDialog: handleCloseDialog,
        message: `Do you want to ${
          row?.isActive ? "deactivate" : "activate"
        } the package?`
      });
    }
    if (action === "delete") {
      return setOpenDialog({
        enable: true,
        dialog: "confirmation",
        submit: async () => {
          await packageDelete({
            variables: {
              id: row?.id
            }
          });
        },
        closeDialog: handleCloseDialog,
        message: "Do you want to delete the package?"
      });
    }
  };

  const columns = [
    {
      formatter: (row: PackagePrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">{row?.node.name}</Typography>
        </Stack>
      ),
      name: "Name",
      width: "200px"
    },
    {
      formatter: (row: PackagePrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">{row?.node.activeCustomers}</Typography>
        </Stack>
      ),
      name: "No. of Customers",
      width: "180px"
    },
    {
      formatter: (row: PackagePrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">
            {row?.node.availableFor?.totalCount || "All"}
          </Typography>
        </Stack>
      ),
      name: "Stores",
      width: "100px"
    },
    {
      formatter: (row: PackagePrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">{row?.node.packageType}</Typography>
        </Stack>
      ),
      name: "Type",
      width: "150px"
    },
    {
      formatter: (row: PackagePrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">{row?.node.purchaseAmount}</Typography>
        </Stack>
      ),
      name: "Amount",
      width: "120px"
    },
    {
      formatter: (row: PackagePrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">
            {row?.node.isActive ? "Active" : "Inactive"}
          </Typography>
        </Stack>
      ),
      name: "Status",
      width: "100px"
    },
    {
      formatter: (row: PackagePrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">
            {moment(row?.node.validity).isValid()
              ? moment(row.node.validity).format("DD-MM-YYYY")
              : "Unlimited"}
          </Typography>
        </Stack>
      ),
      name: "Validity",
      width: "100px"
    },
    {
      formatter: (row: PackagePrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">
            {moment(row?.node.created).isValid()
              ? moment(row.node.created).format("DD-MM-YYYY")
              : "Unlimited"}
          </Typography>
        </Stack>
      ),
      name: "Created On",
      width: "150px"
    },
    {
      formatter: row => (
        <>
          <Button
            onClick={() => {
              handleNavigatePackage("view", row?.node?.id);
            }}
            size="small"
          >
            View
          </Button>{" "}
          |{" "}
          <Button
            size="small"
            onClick={() => {
              handleNavigatePackage("edit", row?.node?.id);
            }}
          >
            Edit
          </Button>{" "}
          |{" "}
           <Button
            size="small"
            onClick={() => handleActions("active", row?.node)}
          >
            {row?.node.isActive ? "Deactivate" : "Activate"}
          </Button>{" "}
          {/*|{" "} 
          <Button
            size="small"
            onClick={() => handleActions("delete", row?.node)}
          >
            Delete
          </Button>*/}
        </>
      ),
      name: "Action",
      width: "350px"
    }
  ];

  return (
    <>
      <DataTable rows={rows} columns={columns} />
      <PackageActions
        openDialog={openDialog}
        handleClose={handleCloseDialog}
        loading={packageUpdateLoading || packageDeleteLoading}
      />
    </>
  );
};

export default CustomTable;
