import { Button, Stack, Typography } from "@mui/material";
import DataTable from "@saleor/components/DataTable";
import * as React from "react";

import PromotionalMessageConfigurationActions from "./PromotionalMessageConfigurationActions";
interface PromotionalMessagePrototype {
  promotionalMessage: string | null;
  customersList: any | null;
  duration: string | null;
  actions: any | null;
}
const PromotionalMessageConfigurationTable = ({ tableRows }) => {
  const [rows, setRows] = React.useState(tableRows);
  const handleDownload = () => {
    // Create an invisible link element
    const link = document.createElement("a");
    link.href = "https://people.sc.fsu.edu/~jburkardt/data/csv/addresses.csv";
    link.download = "customerList"; // Desired file name
    document.body.appendChild(link); // Attach the link to the document
    link.click(); // Trigger the download
    document.body.removeChild(link); // Clean up
  };
  const columns = [
    {
      formatter: (
        row: PromotionalMessagePrototype,
        index
      ): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">{index + 1}</Typography>
        </Stack>
      ),
      name: "S.No.",
      width: "fit-content"
    },
    {
      formatter: (
        row: PromotionalMessagePrototype,
        index
      ): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">{row?.promotionalMessage}</Typography>
        </Stack>
      ),
      name: "Promotional Message",
      width: "150px"
    },
    {
      formatter: (row: PromotionalMessagePrototype): React.ReactElement => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center" }}
          onClick={handleDownload}
        >
          <Typography
            variant="body2"
            sx={{
              fontWeight: "bold",
              textDecoration: "underline",
              cursor: "pointer"
            }}
          >
            {row?.customersList}
          </Typography>
        </Stack>
      ),
      name: "Customer List",
      width: "100px"
    },
    {
      formatter: (row: PromotionalMessagePrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">{row?.duration}</Typography>
        </Stack>
      ),
      name: "Duration",
      width: "200px"
    },
    {
      formatter: (row: PromotionalMessagePrototype): React.ReactElement => (
        <PromotionalMessageConfigurationActions row={row} />
      ),
      name: "Action",
      paddingLeft: "0px",
      align: "center",
      width: "100px"
    }
  ];
  return (
    <>
      <DataTable columns={columns} rows={rows} />
    </>
  );
};

export default PromotionalMessageConfigurationTable;
