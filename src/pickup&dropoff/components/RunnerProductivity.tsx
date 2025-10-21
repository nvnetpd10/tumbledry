import {
  Box,
  Grid,
  Skeleton,
  Stack,
  Typography,
  useTheme
} from "@mui/material";
import { PersonSimpleBike } from "@phosphor-icons/react";
import CardSkeleton from "@saleor/_NayePages/HomePage/Components/CardSkeleton/CardSkeleton";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import useUser from "@saleor/hooks/useUser";
import { parse } from "qs";
import React from "react";

const RunnerProductivity = ({ location, runnerQueryObject }) => {
  const qs = parse(location.search.substr(1));
  const screen = qs?.screen;
  const orderDetails = qs["order-details"];
  const theme = useTheme();
  const { user, store } = useUser();

  const { data: runnersData, loading: runnersLoading } = runnerQueryObject;

  const average = (a, b) => {
    const numA = typeof a === "number" ? a : 0;
    const numB = typeof b === "number" ? b : 0;
    return (numA + numB) / 2;
  };

  const newArray = runnersData?.runners.map(runner => {
    const { productivity, fullName } = runner;

    const pickupProd = productivity?.pickupSummary || {};
    const dropoffProd = productivity?.dropoffSummary || {};

    if (orderDetails === "pickup") {
      return {
        fullName,
        assigned: pickupProd.assigned ?? 0,
        completed: pickupProd.completed ?? 0,
        ongoing: pickupProd.ongoing ?? 0,
        productivityPercentage: pickupProd.productivityPercentage ?? 0
      };
    } else if (orderDetails === "dropoff") {
      return {
        fullName,
        assigned: dropoffProd.assigned ?? 0,
        completed: dropoffProd.completed ?? 0,
        ongoing: dropoffProd.ongoing ?? 0,
        productivityPercentage: dropoffProd.productivityPercentage ?? 0
      };
    } else {
      const completed = pickupProd.completed + dropoffProd.completed;
      const assigned = pickupProd.assigned + dropoffProd.assigned;
      const roundedPercentage =
        assigned > 0 ? Math.ceil((completed / assigned) * 1000) / 10 : 0;
      return {
        fullName,
        assigned: pickupProd.assigned + dropoffProd.assigned,
        completed: pickupProd.completed + dropoffProd.completed,
        ongoing: pickupProd.ongoing + dropoffProd.ongoing,
        productivityPercentage: roundedPercentage
      };
    }
  });

  const isAssignedOrUnassigned =
    screen === "assigned" || screen === "unassigned";
  return (
    <Box
      sx={{
        padding: "1rem",
        borderRadius: "20px",
        border: "1px solid #E5E5E5",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
        marginTop: "2rem",
        backgroundColor: "white"
      }}
    >
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"start"}
        marginTop={"0.5rem"}
      >
        <Typography
          sx={{
            fontSize: "1rem",
            fontWeight: 600,
            fontFamily: "Poppins",
            color: "#494A4A",
            [theme.breakpoints.down("sm")]: {
              fontSize: "0.75rem"
            }
          }}
          variant="body1"
        >
          Runner Productivity
        </Typography>
        <Typography
          sx={{
            fontSize: "1rem",
            fontWeight: 600,
            fontFamily: "Poppins",
            display: "flex",
            color: "#494A4A",
            alignItems: "center",
            gap: 2,
            [theme.breakpoints.down("sm")]: {
              fontSize: "0.75rem"
            }
          }}
          variant="body1"
        >
          Available Runner:{" "}
          {runnersLoading ? (
            <CustomLoader size={15} />
          ) : (
            runnersData?.runners?.length
          )}
        </Typography>
      </Stack>
      {!runnersLoading && newArray?.length == 0 ? (
        <NoResultsFoundBox
          message="No Runner Exists"
          subtitle=""
          icon={<PersonSimpleBike size={32}></PersonSimpleBike>}
        />
      ) : (
        <Grid
          container
          marginTop={"1rem"}
          sx={{
            // overflowX: "auto",
            flexWrap: "wrap",
            border: "1px solid #FAECE6",
            borderRadius: "20px",
            alignItems: "normal",
            padding: "0.2rem",
            "&::-webkit-scrollbar": {
              display: "none" // Chrome, Safari
            }
          }}
        >
          {runnersLoading
            ? Array.from({ length: 4 }).map((_, idx) => (
                <Grid
                  item
                  key={idx}
                  sx={{
                    minWidth: "17rem",
                    minHeight: "12rem",
                    flex: "1 1 0",
                    padding: "1rem",
                    borderRight: "2px solid #ECE5E3",
                    "&:last-of-type": {
                      borderRight: "none"
                    }
                  }}
                >
                  <Skeleton
                    width={"100%"}
                    height={"100%"}
                    variant="rectangular"
                    animation="wave"
                    sx={{ borderRadius: "0.5rem" }}
                  />
                </Grid>
              ))
            : newArray?.map((item, index) => (
                <Grid
                  item
                  key={index}
                  md={3}
                  xs={12}
                  sm={6}
                  sx={{
                    // width: "17rem",
                    height: "12rem",
                    // flex: "0 0 auto", // ✅ FIXED
                    padding: "1rem",
                    borderRight: {
                      xs: "none",
                      sm: "none",
                      md: (index + 1) % 4 === 0 ? "none" : "2px solid #ECE5E3"
                    }
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      gap: 2,
                      alignItems: "center",
                      justifyContent: "space-between"
                    }}
                  >
                    <Typography
                      fontWeight={600}
                      fontFamily={"Poppins"}
                      sx={{
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        width: "11rem"
                      }}
                    >
                      {item?.fullName}
                    </Typography>
                    <Typography
                      fontWeight={600}
                      variant="h5"
                      color={"#E9825B"}
                      fontFamily={"Poppins"}
                    >
                      {item?.productivityPercentage + "%"}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1,
                      mt: 1
                    }}
                  >
                    <Box
                      sx={{
                        borderRadius: "100px",
                        height: "2rem",
                        width: "100%",
                        padding: "0.2rem",
                        display: "flex",
                        justifyContent: "space-between",
                        backgroundColor: "#F5CAB9"
                      }}
                    >
                      <Typography
                        sx={{
                          paddingLeft: "0.5rem",
                          fontWeight: 500
                        }}
                      >
                        Ongoing
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: "bolder",
                          paddingRight: "0.5rem"
                        }}
                      >
                        {item.ongoing}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        borderRadius: "100px",
                        height: "2rem",
                        width: "100%",
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "0.2rem",
                        backgroundColor: "#EFA285"
                      }}
                    >
                      <Typography
                        sx={{
                          paddingLeft: "0.5rem",
                          fontWeight: 500
                        }}
                      >
                        Assigned
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: "bolder",
                          paddingRight: "0.5rem"
                        }}
                      >
                        {item.assigned}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        borderRadius: "100px",
                        height: "2rem",
                        display: "flex",
                        justifyContent: "space-between",
                        width: "100%",
                        padding: "0.2rem",
                        backgroundColor: "#E77A50"
                      }}
                    >
                      <Typography
                        sx={{
                          paddingLeft: "0.5rem",
                          fontWeight: 500
                        }}
                      >
                        Bill Generated
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: "bolder",
                          paddingRight: "0.5rem"
                        }}
                      >
                        {item.completed}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
        </Grid>
      )}
    </Box>
  );
};

export default RunnerProductivity;
