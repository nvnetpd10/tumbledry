import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Box } from "@mui/material";
import { Typography } from "@mui/material";
import { Info } from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core/styles";
import BasicTooltip from "../Tooltip/InfoToolTip";
import { Height } from "@material-ui/icons";

function createData(
  name: string,
  pickupReceived: number,
  pickupConverted: number,
  pickupConversion: number,
  best: number
) {
  return { name, pickupReceived, pickupConverted, pickupConversion, best };
}

const rows = [
  createData("Existing Customers", 100, 100, 60, 80),
  createData("New Customers", 100, 100, 60, 80)
];

export default function RepeatCustomers() {
  const isVSmallScreen = window.innerWidth < 1441;
  const tooltipInfo = "Last Month-85%";
  return (
    <TableContainer component={Paper} sx={{ height: "100%", width: "100%" }}>
      <Box
        display="flex"
        justifyContent="space-between"
        sx={{ padding: "0.7rem 0.6rem 1.2rem 0.6rem" }}
      >
        <Box display="flex" alignItems="center">
          <Typography
            sx={{
              fontFamily: "Inter",
              fontWeight: "bold",
              fontSize: isVSmallScreen ? "0.9rem" : "1rem"
            }}
          >
            Pickup Conversion
          </Typography>
          <Typography
            sx={{
              fontFamily: "Inter",
              paddingLeft: "3px",
              fontSize: isVSmallScreen ? "0.5rem" : "0.625rem"
            }}
          >
            (Current Month-July’24)
          </Typography>
        </Box>
        <Box display="flex" alignItems="center" justifyContent="center">
          <Info color="#000000" size={"0.8rem"} />
          <Typography
            sx={{ fontSize: "10px", paddingLeft: "3px", fontWeight: "bold" }}
          >
            Last Month Stats
          </Typography>
        </Box>
      </Box>
      <Table aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell
              align="center"
              sx={{
                paddingX: 0,
                paddingY: 0,
                fontSize: "12px",
                fontWeight: "bold",
                fontFamily: "Inter",
                lineHeight: "0.75rem",
                borderBottom: "0px"
              }}
            ></TableCell>
            <TableCell
              align="center"
              sx={{
                paddingX: 0,
                paddingY: 0,
                fontSize: "12px",
                fontWeight: "bold",
                fontFamily: "Inter",
                lineHeight: "0.75rem",
                borderBottom: "0px"
              }}
            >
              Pickup Received
            </TableCell>
            <TableCell
              align="center"
              sx={{
                paddingX: 0,
                paddingY: 0,
                fontSize: "12px",
                fontWeight: "bold",
                fontFamily: "Inter",
                lineHeight: "0.75rem",
                borderBottom: "0px"
              }}
            >
              Pickup Converted
            </TableCell>
            <TableCell
              align="center"
              sx={{
                paddingX: 0,
                paddingY: 0,
                fontSize: "12px",
                fontWeight: "bold",
                fontFamily: "Inter",
                lineHeight: "0.75rem",
                borderBottom: "0px"
              }}
            >
              Pickup Conversion %
            </TableCell>
            <TableCell
              align="center"
              sx={{
                paddingX: 0,
                paddingY: 0,
                fontSize: "12px",
                fontWeight: "bold",
                fontFamily: "Inter",
                lineHeight: "0.75rem",
                borderBottom: "0px"
              }}
            >
              Best In Class
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(row => (
            <TableRow
              key={row.name}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                <Typography
                  sx={{
                    paddingX: 0,
                    paddingY: 0,
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                    fontFamily: "Inter",
                    lineHeight: "0.75rem"
                  }}
                >
                  {row.name}
                </Typography>
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  paddingX: 0,
                  paddingY: 0,
                  fontFamily: "Inter",
                  fontSize: "0.75rem"
                }}
              >
                {row.pickupReceived}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  paddingX: 0,
                  paddingY: 0,
                  fontFamily: "Inter",
                  fontSize: "0.75rem"
                }}
              >
                {row.pickupConverted}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  paddingX: 0,
                  paddingY: 0,
                  fontFamily: "Inter",
                  fontSize: "0.75rem"
                }}
              >
                {row.pickupConverted}%
                {
                  <BasicTooltip
                    title={tooltipInfo}
                    size="0.75rem"
                    placement="top"
                  />
                }
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  paddingX: 0,
                  paddingY: 0,
                  color: "red",
                  fontFamily: "Inter",
                  fontSize: "0.75rem"
                }}
              >
                {row.best}%
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
