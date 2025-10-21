import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Radio,
  Typography
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  UserAvatar,
  UserAvatarSelected
} from "@saleor/_assets/svgIcons/UserAvatarSvg";
import ButtonMui from "@saleor/components/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import NoResultFoundBox from "@saleor/components/NoResultsFoundBox";
import { useRunnerList } from "@saleor/containers/RunnerState/queries";
import useUser from "@saleor/hooks/useUser";
import React, { useEffect, useState } from "react";
import { useIntl } from "react-intl";

import useNotifier from "../../hooks/useNotifier";
import {
  useBulkAssignRunnerToDropOff,
  useBulkAssignRunnerToPickup
} from "../views/mutations";

// Styled components
const RunnerCard = styled(Box, {
  shouldForwardProp: prop => prop !== "selected" && prop !== "disabled"
})(({ theme, selected, disabled }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  border: `1px solid ${selected ? theme.palette.primary.main : "#ccc"}`,
  borderRadius: "8px",
  padding: "12px 16px",
  marginBottom: "12px",
  backgroundColor: disabled ? "#f5f5f5" : selected ? "#fff5f0" : "#fff",
  cursor: disabled ? "not-allowed" : "pointer",
  color: disabled ? "#999" : "inherit",
  transition: "0.2s ease",
  "&:hover": {
    borderColor: disabled ? "#ccc" : theme.palette.primary.main,
    backgroundColor: disabled ? "#f5f5f5" : undefined
  }
}));

const LeftContent = styled(Box)({
  display: "flex",
  alignItems: "center"
});

const AvatarCircle = styled("div")(() => ({
  width: 40,
  height: 40,
  flexShrink: 0,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: 12
}));

const AssignToRunnerDialog = ({
  open,
  handleClose,
  selectedOrders,
  setSelectedOrders,
  setAllSelected,
  rows,
  screen,
  row,
  refetch,
  pickupMetricsRefetch,
  runnersRefetch,
  pickupCountRefetch,
  dropOffListRefetch,
  dropOffMetricsRefetch,
  alreadyAssignedRunnerId,
  ...props
}) => {
  const { store } = useUser();
  const [selectedRunnerId, setSelectedRunnerId] = useState(null);
  const [disabledRunnerId, setDisabledRunnerId] = useState(null);

  // 🔑 controls "Assign" vs "Reassign" across title, button and toasts
  const [isReassign, setIsReassign] = useState(false);

  const notify = useNotifier();
  const intl = useIntl();

  // Determine if this dialog is used for dropoffs (presence of dropOffListRefetch)
  const isDropoff = Boolean(dropOffListRefetch);

  const {
    data: runnerList,
    loading: runnerLoading,
    error: runnerError
  } = useRunnerList({
    displayLoader: true,
    variables: {
      storeId: store?.id
    },
    skip: !open || !store?.id
  });

  const [
    bulkAssignRunnerToPickup,
    { loading: bulkAssignToPickupLoading }
  ] = useBulkAssignRunnerToPickup({
    onCompleted: async data => {
      const errors = data?.bulkRunnerAssignToPickup?.PickUpErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: isReassign
              ? "Error Reassigning Runner(s)"
              : "Error Assigning Runner(s)",
            description: errors[0].message,
            id: "export_pickup_fail"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: isReassign
              ? "Runner(s) Reassigned Successfully"
              : "Runner(s) Assigned Successfully",
            description: "Runner assignment completed",
            id: "export_pickup_success"
          })
        });

        // Reset states
        setSelectedOrders([]);
        setAllSelected?.(false);

        if (props?.setPage) props.setPage(0);
        if (props?.pickupListRefetch) props.pickupListRefetch();
        if (props?.pickupMetricsRefetch) props.pickupMetricsRefetch();
        if (refetch) refetch();
        if (pickupMetricsRefetch) pickupMetricsRefetch();
        if (runnersRefetch) runnersRefetch();
        if (pickupCountRefetch) pickupCountRefetch();
      }
      handleClose();
    },
    onError: err => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: isReassign
            ? "Error Reassigning Runner"
            : "Error Assigning Runner",
          description: err.message || "An unknown error occurred",
          id: "export_pickup_fail"
        })
      });
      handleClose();
    }
  });

  const [
    bulkAssignRunnerToDropoff,
    { loading: bulkAssignToDropoffLoading }
  ] = useBulkAssignRunnerToDropOff({
    onCompleted: async data => {
      const errors =
        data?.bulkRunnerAssignToDropOff?.DropOffErrors ||
        data?.bulkRunnerAssignToDropoff?.errors ||
        data?.bulkAssignRunnerToDropOff?.errors;

      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: isReassign
              ? "Error Reassigning Runner(s)"
              : "Error Assigning Runner(s)",
            description: errors[0].message,
            id: "export_dropoff_fail"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: isReassign
              ? "Runner(s) Reassigned Successfully"
              : "Runner(s) Assigned Successfully",
            description: "Runner assignment completed",
            id: "export_dropoff_success"
          })
        });

        // Reset states
        setSelectedOrders([]);
        setAllSelected?.(false);

        if (props?.setPage) props.setPage(0);
        if (dropOffListRefetch) dropOffListRefetch();
        if (dropOffMetricsRefetch) dropOffMetricsRefetch();
        if (runnersRefetch) runnersRefetch();
        if (pickupCountRefetch) pickupCountRefetch();
      }
      handleClose();
    },
    onError: err => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: isReassign
            ? "Error Reassigning Runner to Dropoff"
            : "Error Assigning Runner to Dropoff",
          description: err.message || "An unknown error occurred",
          id: "export_dropoff_fail"
        })
      });
      handleClose();
    }
  });

  // Decide Assign vs Reassign and which runner (if any) is disabled
  useEffect(() => {
    if (!open) {
      // Reset everything when dialog closes
      setSelectedRunnerId(null);
      setDisabledRunnerId(null);
      setIsReassign(false);
      return;
    }

    // 1️⃣ If alreadyAssignedRunnerId is passed from parent, use it
    if (alreadyAssignedRunnerId) {
      setDisabledRunnerId(null);
      setSelectedRunnerId(alreadyAssignedRunnerId); // preselect
      setIsReassign(true);
      return;
    }

    // Helper to pull existing runner id from a node
    const getCurrentRunnerId = n =>
      n?.runner?.runnerId ||
      n?.runner?.id ||
      n?.assignedRunner?.runnerId ||
      n?.assignedRunner?.id ||
      n?.runnerId ||
      n?.runnerInfo?.runnerId ||
      n?.runnerInfo?.id;

    // 2️⃣ Single row case
    if (row?.node) {
      const currentAssignedRunner = getCurrentRunnerId(row.node);

      if (currentAssignedRunner) {
        setDisabledRunnerId(null);
        setSelectedRunnerId(currentAssignedRunner); // preselect
        setIsReassign(true);
      } else {
        setDisabledRunnerId(null);
        setSelectedRunnerId(null);
        setIsReassign(false);
      }
      return;
    }

    // 3️⃣ Bulk single order case
    if (selectedOrders?.length === 1 && rows?.length > 0) {
      const selectedRow = rows.find(
        r =>
          selectedOrders.includes(r?.node?.id) || selectedOrders.includes(r?.id)
      );

      const currentAssignedRunner = getCurrentRunnerId(selectedRow?.node);

      if (currentAssignedRunner) {
        setDisabledRunnerId(null);
        setSelectedRunnerId(currentAssignedRunner); // ✅ FIX: preselect, don’t disable
        setIsReassign(true);
      } else {
        setDisabledRunnerId(null);
        setSelectedRunnerId(null);
        setIsReassign(false);
      }
      return;
    }

    // 4️⃣ Default
    setDisabledRunnerId(null);
    setSelectedRunnerId(null);
    setIsReassign(false);
  }, [open, alreadyAssignedRunnerId, row, selectedOrders, rows]);

  const handleRunnerAssign = () => {
    if (!selectedRunnerId) {
      notify({ status: "error", text: "Please select a runner" });
      return;
    }

    if (!selectedOrders?.length) {
      notify({ status: "error", text: "No orders selected" });
      return;
    }

    // Log for debugging – safe to keep
    console.log("Assigning runner:", {
      mode: isReassign ? "reassign" : "assign",
      selectedRunnerId,
      selectedOrders,
      storeId: store?.id,
      isDropoff
    });

    const variables = {
      ids: selectedOrders,
      runner: selectedRunnerId,
      storeId: store?.id
    };

    if (isDropoff) {
      // Dropoff flow
      bulkAssignRunnerToDropoff({ variables });
    } else {
      // Pickup flow
      bulkAssignRunnerToPickup({ variables });
    }
  };

  const handleRunnerClick = runnerId => {
    setSelectedRunnerId(runnerId);
  };

  const renderRunnerList = () => (
    <>
      {runnerList.runners.map(runner => (
        <RunnerCard
          key={runner.runnerId}
          selected={runner.runnerId === selectedRunnerId}
          disabled={runner.runnerId === disabledRunnerId}
          onClick={() =>
            runner.runnerId !== disabledRunnerId &&
            handleRunnerClick(runner.runnerId)
          }
          sx={{
            border:
              runner.runnerId === selectedRunnerId
                ? "2px solid #E87928" 
                : "2px solid #DCDFE4", 
            borderRadius: "12px",
            padding: "0.75rem 1rem",
            cursor:
              runner.runnerId === disabledRunnerId ? "not-allowed" : "pointer",
            opacity: runner.runnerId === disabledRunnerId ? 0.5 : 1,
            backgroundColor:
              runner.runnerId === selectedRunnerId ? "#FFF7ED" : "transparent",
            transition: "all 0.2s ease-in-out",
            "&:hover": {
              border: "2px solid #E87928" 
            }
          }}
        >
          <LeftContent>
            <AvatarCircle>
              {runner.runnerId === selectedRunnerId ? (
                <UserAvatarSelected />
              ) : (
                <UserAvatar />
              )}
            </AvatarCircle>
            <Typography
              variant="body1"
              color={
                runner.runnerId === disabledRunnerId
                  ? "text.disabled"
                  : "inherit"
              }
            >
              {runner.fullName}
            </Typography>
          </LeftContent>
          <Radio
            checked={selectedRunnerId === runner.runnerId}
            value={runner.runnerId}
            disabled={runner.runnerId === disabledRunnerId}
            sx={{
              color: "#E87928",
              "&.Mui-checked": {
                color: "#E87928"
              }
            }}
          />
        </RunnerCard>
      ))}
    </>
  );

  const actionWord = isReassign ? "Reassign" : "Assign";

  return (
    <CustomDialogMui
      open={open}
      handleClose={handleClose}
      title={
        <Typography variant="h6" fontWeight={"bold"}>
          {`${actionWord} To Runner (${runnerList?.runners?.length || 0})`}
        </Typography>
      }
      actions={
        <Box display="flex" justifyContent="center" py={2}>
          <ButtonMui
            buttonType={
              !selectedRunnerId ||
              !selectedOrders?.length ||
              bulkAssignToDropoffLoading ||
              bulkAssignToPickupLoading ||
              runnerLoading
                ? "secondary"
                : "primary"
            }
            onClick={handleRunnerAssign}
            disabled={
              !selectedRunnerId ||
              !selectedOrders?.length ||
              bulkAssignToDropoffLoading ||
              bulkAssignToPickupLoading ||
              runnerLoading
            }
            sx={{ width: "6rem", height: "2.5rem" }}
          >
            {bulkAssignToDropoffLoading || bulkAssignToPickupLoading ? (
              <CustomLoader />
            ) : (
              actionWord
            )}
          </ButtonMui>
        </Box>
      }
      sx={{
        "&::-webkit-scrollbar": {
          height: 8
        },
        "&::-webkit-scrollbar-track": {
          backgroundColor: "#D9D9D9",
          borderRadius: 8,
          padding: "8px 0"
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#E87928",
          borderRadius: 8,
          paddingTop: "8px"
        }
      }}
      {...props}
    >
      {runnerLoading ? (
        <NoResultFoundBox
          noMessage
          noSubtitle
          icon={<CustomLoader size={32} />}
        />
      ) : runnerError ? (
        <NoResultFoundBox
          message={"Failed to fetch runners. Please try again."}
          noSubtitle
        />
      ) : runnerList?.runners?.length > 0 ? (
        renderRunnerList()
      ) : (
        <NoResultFoundBox message="No Runners Found" noSubtitle />
      )}
    </CustomDialogMui>
  );
};

export default AssignToRunnerDialog; 