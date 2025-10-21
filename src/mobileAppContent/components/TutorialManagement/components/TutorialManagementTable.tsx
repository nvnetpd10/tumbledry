import { Button, Stack, Typography } from "@mui/material";
import DataTable from "@saleor/components/DataTable";
import * as React from "react";

import TutorialManagementActions from "./TutorialManagementActions";

interface TutorialPrototype {
  tutorialDescription: string | null;
  uploadedDateAndTime: any | null;
  uploadedFile: any | null;
  actions: any | null;
}
const TutorialManagementTable = ({ tableRows }) => {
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
      formatter: (row: TutorialPrototype, index): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">{index + 1}</Typography>
        </Stack>
      ),
      name: "S.No.",
      width: "fit-content"
    },
    {
      formatter: (row: TutorialPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2">{row?.tutorialDescription}</Typography>
        </Stack>
      ),
      name: "Tutorial Title/Description",
      width: "150px"
    },
    {
      formatter: (row: TutorialPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2" sx={{ alignItems: "center" }}>
            {row?.uploadedDateAndTime}
          </Typography>
        </Stack>
      ),
      name: "Uploaded Date & Time",
      width: "100px"
    },
    {
      formatter: (row: TutorialPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} onClick={handleDownload}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: "bold",
              textDecoration: "underline",
              cursor: "pointer"
            }}
          >
            {row?.uploadedFile.fullFileName}
          </Typography>
        </Stack>
      ),
      name: "Uploaded File",
      width: "200px"
    },

    {
      formatter: (row: TutorialPrototype): React.ReactElement => (
        // <PromotionalMessageConfigurationActions row={row} />
        <TutorialManagementActions row={row} />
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

export default TutorialManagementTable;
