import { makeStyles } from "@material-ui/core";
import {
  Box,
  Grid,
  Stack,
  TablePagination,
  TextField,
  Typography,
  useTheme
} from "@mui/material";
// import { Route, Switch } from "react-router-dom";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import DataTable from "@saleor/components/DataTable/DataTable";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import { WindowTitle } from "@saleor/components/WindowTitle";
import useFormValidate from "@saleor/hooks/useFormValidate.ts";
import useUser from "@saleor/hooks/useUser.ts";
import { sectionNames } from "@saleor/intl";
import { isUserAdmin } from "@saleor/misc";
import moment from "moment";
import * as React from "react";
// import StoreProfile from "./components/StoreProfile";
import { useIntl } from "react-intl";

import HolidayApprovalDialog from "./components/HolidayApprovalDialog";
import HolidayCancelDialog from "./components/HolidayCancelDialog";
import HolidayManagementRouteLabel from "./HolidayManagementRouteLabel/HolidayManagementRouteLabel";
import holidayRows from "./holidaysRow.json";

export interface HolidayPrototype {
  id: number | null;
  date: string | null;
  reason: string | null;
}
const useStyles = makeStyles(
  () => ({
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginRight: "1rem",
      marginLeft: 0,
      "& input": {
        height: "0.8rem"
      }
    },
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    }
  }),
  { name: "HolidayManagement" }
);
const HolidayManagementContainer = () => {
  const intl = useIntl();
  const [holidaysData, setHolidaysData] = React.useState(holidayRows);
  const classes = useStyles();
  const { user } = useUser();
  const theme = useTheme();
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [page, setPage] = React.useState(0);
  const [holidayApprovalDialog, setHolidayApprovalDialog] = React.useState(
    false
  );
  const [deleteHoliday, setDeleteHoliday] = React.useState<HolidayPrototype>();
  const [holidayCancelDialog, setHolidayCancelDialog] = React.useState(false);
  const [holidayForm, setHolidayForm] = React.useState({
    id: null,
    date: null,
    reason: ""
  });
  const isAdmin = isUserAdmin(user) || false;
  const columns = [
    {
      formatter: (row: HolidayPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2" fontWeight={550}>
            {row?.date}
          </Typography>
        </Stack>
      ),
      name: "Date",
      width: "150px"
    },
    {
      formatter: (row: HolidayPrototype): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2" fontWeight={550}>
            {row?.reason}
          </Typography>
        </Stack>
      ),
      name: "Reason",
      width: "200px"
    },
    {
      formatter: (row: HolidayPrototype) => {
        const availableToCancel = new Date(row?.date) >= new Date();
        return (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                textDecoration: "underline",
                fontWeight: 550,
                cursor: availableToCancel && "pointer"
              }}
              onClick={() => {
                if (availableToCancel) {
                  setDeleteHoliday(row);
                  setHolidayCancelDialog(true);
                }
              }}
            >
              {availableToCancel ? "Cancel" : "N/A"}
            </Typography>
          </Stack>
        );
      },
      name: "Action",
      width: "200px"
    }
  ];
  const { errors, validate } = useFormValidate(holidayForm, [
    { key: "date", title: "Date" },
    { key: "reason", title: "Reason" }
  ]);

  const hasConsecutiveHolidays = (
    newDate: string,
    existingHolidays: HolidayPrototype[]
  ): boolean => {
    const formattedNewDate = moment(newDate, "DD-MMMM-YYYY").startOf("day");
    const consecutiveCount = existingHolidays.filter(({ date }) => {
      const holidayDate = moment(date!, "DD-MMMM-YYYY").startOf("day");
      const diff = Math.abs(formattedNewDate.diff(holidayDate, "days"));
      return diff <= 2;
    }).length;
    return consecutiveCount >= 2;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      if (hasConsecutiveHolidays(holidayForm.date!, holidaysData)) {
        setHolidayApprovalDialog(true);
        setHolidayForm({ id: null, date: null, reason: "" });
      } else {
        holidayForm.id = Math.floor(Math.random() * 1000000);
        setHolidaysData(prev => [holidayForm, ...prev]);
        setHolidayForm({ id: null, date: null, reason: "" });
      }
    }
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleDeleteHoliday = () => {
    if (deleteHoliday) {
      setHolidaysData(prev => prev.filter(h => h.id !== deleteHoliday.id));
      setHolidayCancelDialog(false);
    }
  };
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const visibleRows = React.useMemo(
    () =>
      [...holidaysData].slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage, holidaysData]
  );
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.holidayManagement)} />
      <Stack spacing={3}>
        <HolidayManagementRouteLabel />
        {isAdmin ? (
          <AutoCompleteSearchBar
            options={[]}
            label="Search by store code or subscription id"
          />
        ) : (
          <></>
        )}
        <Grid container flexDirection={"column"} gap={2}>
          <Grid item md={6} lg={3}>
            <CustomDatePicker
              label="Date"
              value={holidayForm.date}
              onChange={newValue => {
                errors.date = null;
                const formattedDate = newValue
                  ? moment(newValue).format("DD-MMMM-YYYY")
                  : "";
                setHolidayForm(prev => ({ ...prev, date: formattedDate }));
              }}
              inputFormat="DD-MMMM-YYYY"
              minDate={new Date()}
            />
            {/* Show error message */}
            {errors.date && (
              <Typography color="error">{errors.date}</Typography>
            )}
          </Grid>
          <Grid item md={6}>
            <InputTextMui
              multiline
              onChange={e => {
                errors.reason = null;
                setHolidayForm(prev => ({ ...prev, reason: e.target.value }));
              }}
              value={holidayForm.reason}
              placeholder="Reason For Holiday"
              minRows={3}
              variant="outlined"
              fullWidth
            />
            {/* Show error message */}
            {errors.reason && (
              <Typography color="error">{errors.reason}</Typography>
            )}
          </Grid>
          <Grid item md={6} display={"flex"} justifyContent={"end"}>
            <ButtonMui buttonType={"primary"} onClick={handleSubmit}>
              Apply Holiday
            </ButtonMui>
          </Grid>
        </Grid>
        <Typography variant="h5" fontWeight={550}>
          Holiday List
        </Typography>
        <Box
          sx={{
            border: "1.5px solid rgba(220, 223, 228, 1)",
            overflow: "hidden",
            borderRadius: "1rem",
            backgroundColor: "#F9FAFB"
          }}
        >
          <DataTable rows={visibleRows} columns={columns} />
          <TablePagination
            rowsPerPageOptions={[5, 10, 20, 50]}
            component="div"
            className={classes.tablePagination}
            count={holidaysData.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
        <HolidayApprovalDialog
          open={holidayApprovalDialog}
          handleClose={() => setHolidayApprovalDialog(false)}
        />
        <HolidayCancelDialog
          open={holidayCancelDialog}
          handleClose={() => setHolidayCancelDialog(false)}
          handleDeleteHoliday={handleDeleteHoliday}
        />
      </Stack>
    </>
  );
};
export default HolidayManagementContainer;
