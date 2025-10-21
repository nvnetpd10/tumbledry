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
import useRouter from "use-react-router";
import ButtonMui from "../../../components/ButtonMui/ButtonMui";

const permissions = [
  "Lorem ipsum dolor sit amet consectetur. Sed nunc cras mattis.",
  "Lorem ipsum dolor sit amet consectetur. Vitae malesuada.",
  "Lorem ipsum dolor sit amet consectetur. Sed in vitae phasellus.",
  "Lorem ipsum dolor sit amet consectetur. Condimentum ipsum.",
  "Lorem ipsum dolor sit amet consectetur. Semper eu pharetra.",
  "Lorem ipsum dolor sit amet consectetur. Semper eu pharetra.",
  "Lorem ipsum dolor sit amet consectetur. Semper eu pharetra.",
  "Lorem ipsum dolor sit amet consectetur. Semper eu pharetra.",
  "Lorem ipsum dolor sit amet consectetur. Semper eu pharetra.",
  "Lorem ipsum dolor sit amet consectetur. Semper eu pharetra.",
  "Lorem ipsum dolor sit amet consectetur. Semper eu pharetra.",
  "Lorem ipsum dolor sit amet consectetur. Semper eu pharetra."
];

const PermissionsTable = () => {
  const [selectedValues, setSelectedValues] = React.useState(
    Array(permissions.length).fill("No")
  );

  const { history } = useRouter();

  const handleToggleChange = (index: number, value: string | null) => {
    if (value) {
      const updatedValues = [...selectedValues];
      updatedValues[index] = value;
      setSelectedValues(updatedValues);
    }
  };

  const handleClick = () => {
    history.goBack();
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={"row"} justifyContent={"space-between"}>
        <Typography variant="body2" gutterBottom>
          List of Permissions
        </Typography>
        <Typography
          variant="body2"
          sx={{
            mb: 2,
            marginRight: {
              xs: "1rem",
              sm: "1.5rem",
              md: "2rem",
              lg: "2rem"
            }
          }}
        >
          Toggle to grant
        </Typography>
      </Stack>
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 2,
          height: "60vh",
          overflowY: "auto",
          borderTop: "1px solid #EAEAEA"
        }}
      >
        <Table>
          <TableBody>
            {permissions.map((permission, index) => (
              <TableRow key={index}>
                <TableCell>{permission}</TableCell>
                <TableCell align="right">
                  <ToggleButtonGroup
                    value={selectedValues[index]}
                    exclusive
                    onChange={(event, value) =>
                      handleToggleChange(index, value)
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
                      value="Yes"
                    >
                      Yes
                    </ToggleButton>
                    <ToggleButton
                      sx={{
                        height: "32px",
                        borderRadius: "0 8px 8px 0",
                        padding: "1.1rem 1.5rem"
                      }}
                      value="No"
                    >
                      No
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
          Cancel
        </ButtonMui>
      </Stack>
    </Box>
  );
};

export default PermissionsTable;
