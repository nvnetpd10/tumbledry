import { makeStyles, useTheme } from "@material-ui/core";
import { Box, Skeleton, Typography } from "@mui/material";
import { UserButton } from "@saleor/_CommonComponents/NavbarNewUi/NavbarNewUi";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser.ts";
import { staffMemberDetailsUrl } from "@saleor/staff/urls";
import React from "react";
import { useIntl } from "react-intl";

import { useActionableInfo } from "../../queries";
import { ActionableDataSet } from "../../utils";

const useStyle = makeStyles(
  () => ({
    heading: {
      fontSize: "14px !important",
      fontWeight: 500,
      padding: "0.25rem",
      borderRadius: "1rem",
      backgroundColor: "#FCF1B6",
      width: "fit-content",
      fontFamily: "Poppins, sans-serif !important",
      color: "#2A2A2A !important",
      paddingLeft: "8px"
    }
  }),
  {
    name: "ActionableInfo"
  }
);

const ActionableInfo: React.FC<{ date: string; isDrawerOpen: boolean }> = ({
  date,
  isDrawerOpen
}) => {
  const theme = useTheme();
  const classes = useStyle({});
  const { store } = useUser();
  const notify = useNotifier();
  const intl = useIntl();
  const navigate = useNavigator();
  const { logout, user } = useUser();

  const [clientDetails, setClientDetails] = React.useState({
    clientId: [],
    clientNames: []
  });

  const storeId = store?.id || "";

  const handleViewerProfile = () => {
    navigate(staffMemberDetailsUrl(user.id));
  };

  const handleLogout = () => logout();

  const {
    data: actionableInfoData,
    loading: actionableInfoLoading
  } = useActionableInfo({
    displayLoader: true,
    variables: {
      clientId: storeId,
      date
    },
    onError: () => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error fetching carousal banners",
          description: "error message",
          id: "carouselBannersError"
        })
      });
    }
  });

  const { actionableData } = ActionableDataSet(actionableInfoData);
  const colors = [
    theme.palette.background.lightGreen,
    theme.palette.background.lightOrange,
    theme.palette.background.lightPink,
    theme.palette.background.lightBlue,
    theme.palette.background.lightOrange
  ];

  const shouldShowSkeletons =
    actionableInfoLoading && actionableData.length === 0;

  return (
    <Box
      sx={{
        border: "none",
        height: "auto",
        width: "100%",
        marginTop: "0"
      }}
    >
      {/* UserButton section with Skeleton fallback */}
      {isDrawerOpen && (
        <Box sx={{ paddingBottom: "1rem" }}>
          {actionableInfoLoading ? (
            <Skeleton
              variant="rectangular"
              height={48}
              width="40%"
              sx={{ borderRadius: "0.5rem" }}
            />
          ) : (
            <UserButton
              clientDetails={clientDetails}
              user={user}
              handleLogout={handleLogout}
              handleViewerProfile={handleViewerProfile}
            />
          )}
        </Box>
      )}

      {/* Always render heading to preserve layout, hide during loading */}
      <Typography className={classes.heading}>
        Actionable Information
      </Typography>

      {/* Grid of actionable items or skeletons */}
      <Box
        sx={{
          display: "grid",
          gridTemplateRows: "repeat(4, 1fr)",
          gap: "0.5rem",
          padding: "1rem 0rem 0rem 0rem"
        }}
      >
        {(shouldShowSkeletons ? Array.from({ length: 5 }) : actionableData).map(
          (e, index) => (
            <Box
              key={e?.title || index}
              onClick={() => !shouldShowSkeletons && navigate(e.link)}
              sx={{
                display: "flex",
                alignItems: "center",
                borderRadius: "0.5rem",
                padding: "0.4rem",
                gap: "0.5rem",
                borderLeft: "2px solid #DCDFE4",
                backgroundColor: colors[index % colors.length],
                cursor: shouldShowSkeletons ? "default" : "pointer"
              }}
            >
              {/* Icon or Skeleton */}
              <Box
                sx={{
                  width: "2.5rem",
                  height: "2.5rem",
                  padding: "0.6rem",
                  fontWeight: 600,
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >
                {shouldShowSkeletons ? (
                  <Skeleton variant="circular" width={20} height={20} />
                ) : (
                  e.icon
                )}
              </Box>

              {/* Title + Value */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  width: "85%"
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%"
                  }}
                >
                  {shouldShowSkeletons ? (
                    <>
                      <Skeleton width="60%" height={20} />
                      <Skeleton width="20%" height={20} />
                    </>
                  ) : (
                    <>
                      <Typography
                        sx={{
                          fontFamily: "Poppins, sans-serif",
                          fontWeight: 400,
                          fontStyle: "normal",
                          fontSize: "12px",
                          lineHeight: "14px",
                          letterSpacing: "0.15px",
                          textDecoration: "underline",
                          textDecorationStyle: "solid",
                          textDecorationSkipInk: "auto"
                        }}
                      >
                        {e.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: "Plus Jakarta Sans",
                          fontWeight: 600,
                          fontStyle: "SemiBold",
                          fontSize: "12px",
                          lineHeight: "130%",
                          letterSpacing: "0%"
                        }}
                      >
                        {e.value}
                      </Typography>
                    </>
                  )}
                </Box>
              </Box>
            </Box>
          )
        )}
      </Box>
    </Box>
  );
};

export default ActionableInfo;
