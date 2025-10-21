import React from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  Stack
} from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";

import useRouter from "use-react-router";
import ButtonMui from "../../../components/ButtonMui/ButtonMui";
import { useTheme } from "@emotion/react";

const useStyles = makeStyles(theme => ({
  tableContent: {
    border: "none", // Remove table border
    "& .MuiTableCell-root": { border: "none" }, // Remove cell borders
    "& .MuiTableRow-root": { border: "none" }
  },
  tableBody: {
    fontSize: "1rem",
    px: 2,
    pt: 4,
    pb: 1,
    fontWeight: 600
  }
}));

const revenue = [
  "Last Month",
  "Best in Class",
  "LMTD",
  "MTD",
  "Pickup Conversion (Current month-July'24)",
  "Repeat Customers (Current month - 6)"
];

const packages = [
  "Last 6 Month Unique Customers",
  "Last 6 Month Customer on Package",
  "Current Month Repeat Customer",
  "Current Month Repeat Customer with Package",
  "Digital Lead Conversion",
  "Marketing Section"
];

const actionableInfo = [
  "Pending Pickups till date",
  "Due Deliveries till date",
  "Customer Complaints Open Tickets",
  "Not Ready Garments with  due date today & tomorrow"
];

const otherSection = [
  "Store Rating-Store Google Listing",
  "KAM (Key Account Manager)",
  "Lorem Ipsum",
  "Lorem Ipsum"
];

const HomeConfigComponent = () => {
  const theme = useTheme();
  const classes = useStyles();

  const [selectedValues, setSelectedValues] = React.useState(
    Array(20).fill("OFF")
  );

  const calcIndex = (baseIndex, sectionOffset) => baseIndex + sectionOffset;
  const { history } = useRouter();

  const handleToggleChange = (
    index: number,
    value: string | null,
    sectionOffset
  ) => {
    if (value) {
      const actualIndex = calcIndex(index, sectionOffset);
      const updatedValues = [...selectedValues];
      updatedValues[actualIndex] = value;
      setSelectedValues(updatedValues);
    }
  };

  const handleClick = () => {
    // history.goBack();
  };

  return (
    <Box sx={{ p: 3, pb: 0 }}>
      <Typography variant="h5" sx={{ pb: 2 }}>
        Home Page KPIs Configuration
      </Typography>
      <Stack
        spacing={2}
        sx={{
          padding: "1rem",
          border: "1px solid #e0ebeb",
          borderRadius: "0.5rem"
        }}
      >
        <Typography variant="body2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos cum dicta
          quisquam aperiam fuga facilis! Ab nam adipisci ullam repudiandae
          ipsum.
        </Typography>
        <Typography variant="h6" gutterBottom>
          List of Homepage KPIs
        </Typography>
        <Stack spacing={"1rem"} sx={{ px: 3 }}>
          <TableContainer
            component={Paper}
            sx={{
              borderRadius: 2,
              height: "55vh",
              overflowY: "auto"
              //   borderTop: "1px solid #EAEAEA",
            }}
          >
            <Table className={classes.tableContent}>
              <TableBody>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    px: 2,
                    pt: 4,
                    pb: 2,
                    fontWeight: 600
                  }}
                >
                  Revenue
                </Typography>
                {revenue.map((permission, index) => (
                  <TableRow key={index}>
                    <TableCell sx={{ minWidth: "9rem" }}>
                      {permission}
                    </TableCell>
                    <TableCell align="right">
                      <ToggleButtonGroup
                        value={selectedValues[index]}
                        exclusive
                        onChange={(event, value) =>
                          handleToggleChange(index, value, 0)
                        }
                        sx={{
                          "& .MuiToggleButton-root": {
                            textTransform: "none",
                            fontWeight: 500,
                            px: 2
                          },
                          "& .Mui-selected": {
                            backgroundColor: "#A8C820 !important",
                            color: "#fff"
                          }
                        }}
                      >
                        <ToggleButton
                          sx={{
                            height: "32px",
                            borderRadius: "8px 0 0 8px",
                            padding: "1.1rem 1.5rem"
                          }}
                          value="ON"
                        >
                          ON
                        </ToggleButton>
                        <ToggleButton
                          sx={{
                            height: "32px",
                            borderRadius: "0 8px 8px 0",
                            padding: "1.1rem 1.5rem"
                          }}
                          value="OFF"
                        >
                          OFF
                        </ToggleButton>
                      </ToggleButtonGroup>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Table className={classes.tableContent}>
              <TableBody>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    px: 2,
                    pt: 4,
                    pb: 2,
                    fontWeight: 600
                  }}
                >
                  Packages
                </Typography>
                {packages.map((permission, index) => (
                  <TableRow key={index}>
                    <TableCell sx={{ minWidth: "9rem" }}>
                      {permission}
                    </TableCell>
                    <TableCell align="right">
                      <ToggleButtonGroup
                        value={selectedValues[index + revenue.length]}
                        exclusive
                        onChange={(event, value) =>
                          handleToggleChange(index, value, revenue.length)
                        }
                        sx={{
                          "& .MuiToggleButton-root": {
                            textTransform: "none",
                            fontWeight: 500,
                            px: 2
                          },
                          "& .Mui-selected": {
                            backgroundColor: "#A8C820 !important",
                            color: "#fff"
                          }
                        }}
                      >
                        <ToggleButton
                          sx={{
                            height: "32px",
                            borderRadius: "8px 0 0 8px",
                            padding: "1.1rem 1.5rem"
                          }}
                          value="ON"
                        >
                          ON
                        </ToggleButton>
                        <ToggleButton
                          sx={{
                            height: "32px",
                            borderRadius: "0 8px 8px 0",
                            padding: "1.1rem 1.5rem"
                          }}
                          value="OFF"
                        >
                          OFF
                        </ToggleButton>
                      </ToggleButtonGroup>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Table className={classes.tableContent}>
              <TableBody>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    px: 2,
                    pt: 4,
                    pb: 2,
                    fontWeight: 600
                  }}
                >
                  Actionable Information
                </Typography>
                {actionableInfo.map((permission, index) => (
                  <TableRow key={index}>
                    <TableCell sx={{ minWidth: "9rem" }}>
                      {permission}
                    </TableCell>
                    <TableCell align="right">
                      <ToggleButtonGroup
                        value={
                          selectedValues[
                            index + revenue.length + packages.length
                          ]
                        }
                        exclusive
                        onChange={(event, value) =>
                          handleToggleChange(
                            index,
                            value,
                            revenue.length + packages.length
                          )
                        }
                        sx={{
                          "& .MuiToggleButton-root": {
                            textTransform: "none",
                            fontWeight: 500,
                            px: 2
                          },
                          "& .Mui-selected": {
                            backgroundColor: "#A8C820 !important",
                            color: "#fff"
                          }
                        }}
                      >
                        <ToggleButton
                          sx={{
                            height: "32px",
                            borderRadius: "8px 0 0 8px",
                            padding: "1.1rem 1.5rem"
                          }}
                          value="ON"
                        >
                          ON
                        </ToggleButton>
                        <ToggleButton
                          sx={{
                            height: "32px",
                            borderRadius: "0 8px 8px 0",
                            padding: "1.1rem 1.5rem"
                          }}
                          value="OFF"
                        >
                          OFF
                        </ToggleButton>
                      </ToggleButtonGroup>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Table className={classes.tableContent}>
              <TableBody>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    px: 2,
                    pt: 4,
                    pb: 2,
                    fontWeight: 600
                  }}
                >
                  Other Section
                </Typography>
                {otherSection.map((permission, index) => (
                  <TableRow key={index}>
                    <TableCell sx={{ minWidth: "9rem" }}>
                      {permission}
                    </TableCell>
                    <TableCell align="right">
                      <ToggleButtonGroup
                        value={
                          selectedValues[
                            index +
                              revenue.length +
                              packages.length +
                              actionableInfo.length
                          ]
                        }
                        exclusive
                        onChange={(event, value) =>
                          handleToggleChange(
                            index,
                            value,
                            revenue.length +
                              packages.length +
                              actionableInfo.length
                          )
                        }
                        sx={{
                          "& .MuiToggleButton-root": {
                            textTransform: "none",
                            fontWeight: 500,
                            px: 2
                          },
                          "& .Mui-selected": {
                            backgroundColor: "#A8C820 !important",
                            color: "#fff"
                          }
                        }}
                      >
                        <ToggleButton
                          sx={{
                            height: "32px",
                            borderRadius: "8px 0 0 8px",
                            padding: "1.1rem 1.5rem"
                          }}
                          value="ON"
                        >
                          ON
                        </ToggleButton>
                        <ToggleButton
                          sx={{
                            height: "32px",
                            borderRadius: "0 8px 8px 0",
                            padding: "1.1rem 1.5rem"
                          }}
                          value="OFF"
                        >
                          OFF
                        </ToggleButton>
                      </ToggleButtonGroup>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Stack direction={"row"} sx={{ marginTop: "1rem" }} spacing={2}>
            <ButtonMui
              onClick={handleClick}
              buttonType={"primary"}
              sx={{ fontWeight: 500 }}
              fullWidth
            >
              Save
            </ButtonMui>
            <ButtonMui
              onClick={handleClick}
              buttonType={"secondary"}
              sx={{ fontWeight: 500 }}
              fullWidth
            >
              Reset
            </ButtonMui>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
};

export default HomeConfigComponent;
