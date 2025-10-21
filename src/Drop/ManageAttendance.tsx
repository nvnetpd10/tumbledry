import React, { useState } from "react";
import { FormControl, MenuItem, Select, Stack } from "@mui/material";
import { useRunnerAttendance } from "./mutation";
import { useIntl } from "react-intl";
import useNotifier from "@saleor/hooks/useNotifier";

export const ManageAttendance = ({ row, refetch }) => {
  const [attendance, setRunnerAttendance] = useState({});
  const notify = useNotifier();
  const intl = useIntl();
  const attendanceOptions = ["PRESENT", "ABSENT", "HALF_DAY"];
  const [runnerAttendanceMutation, { loading }] = useRunnerAttendance({
    onCompleted: data => {
      const mutationErrors = data?.runnerCreateAttendance?.runnerErrors;
      const updatedAttendance = data?.runnerCreateAttendance?.runnerAttendance;

      if (mutationErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              mutationErrors[0]?.message || "An unknown error occurred",
            description: "Attendance update error",
            id: "attendance_update_error"
          })
        });
      } else if (updatedAttendance) {
        setRunnerAttendance(prev => ({
          ...prev,
          [updatedAttendance?.runner?.id]: updatedAttendance?.attendance
        }));

        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Attendance updated successfully!",
            description: "Attendance update success",
            id: "attendance_update_success"
          })
        });
        refetch();
      }
    }
  });

  const updateAttendance = async (rowId, value) => {
    try {
      await runnerAttendanceMutation({
        variables: {
          input: {
            runnerId: row?.runnerId,
            attendance: value
          }
        }
      });
    } catch (error) {
      console.error("Mutation error:", error);
    }
  };

  const attendanceStatus = row?.attendance?.edges?.[0]?.node?.attendance || "";

  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ alignItems: "center", justifyContent: "center" }}
    >
      <FormControl sx={{ width: 120 }}>
        <Select
          value={attendance[row?.id] ?? attendanceStatus ?? ""}
          displayEmpty
          inputProps={{ "aria-label": "Attendance" }}
          disabled={loading}
          sx={{
            border: "none",
            padding: 0,
            boxShadow: "none",
            ".MuiSelect-select": {
              textAlign: "center",
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif",
              padding: 0
            },
            ".MuiOutlinedInput-notchedOutline": {
              border: "none"
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              border: "none"
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              border: "none"
            }
          }}
        >
          {attendanceOptions?.map(option => (
            <MenuItem
              key={option}
              value={option}
              onClick={() => {
                updateAttendance(row?.id, option);
              }}
            >
              {option?.charAt(0) +
                option
                  ?.slice(1)
                  ?.toLowerCase()
                  ?.replace("_", " ")}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
};
