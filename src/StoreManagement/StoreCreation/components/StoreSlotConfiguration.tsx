import {
  Box,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  Stack,
  Switch,
  styled,
  Typography,
  InputLabel
} from "@mui/material";
import React from "react";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomTimePicker from "@saleor/components/CustomTimePicker/CustomTimePicker";
import moment from "moment-timezone";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import { CalendarBlank, Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 42,
  height: 24,
  padding: 0,
  display: "flex",
  "& .MuiSwitch-switchBase": {
    padding: "2px 0 0 2px",
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(17px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: "#E87928",
        opacity: 1
      }
    }
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
    width: 20,
    height: 20,
    borderRadius: 11,
    backgroundColor: "#fff"
  },
  "& .MuiSwitch-track": {
    borderRadius: 13,
    backgroundColor: "#cbd1d8",
    opacity: 1,
    boxSizing: "border-box",
    transition: "background-color 500ms"
  }
}));
const StoreSlotConfiguration = () => {
  const defaultFormState = {
    openingTime: moment(),
    closingTime: moment()
      .clone()
      .add(10.5, "hours"),
    firstPickupSlot: "7AM - 8PM",
    lastPickupSlot: "8AM - 9PM",
    pickupSlotsDuration: "10hrs",
    slotsPickupCount: "3",
    pickupSlot: "8AM - 9PM",
    lastDeliveryTime: moment(),
    weekOffAllowed: "1",
    consecutiveHolidaysAllowed: "2",
    weekOffDay: ["Tuesday"],
    dateOfHoliday: null,
    reason: null
  };
  const [formData, setFormData] = React.useState({
    openingTime: "9:30AM",
    closingTime: "8:00PM",
    firstPickupSlot: "10:00AM",
    lastPickupSlot: "8:00PM",
    pickupSlotsDuration: "10hrs",
    slotsPickupCount: "3",
    pickupSlot: "8:00AM - 9:00PM",
    lastDeliveryTime: "8:00PM",
    weekOffAllowed: "1",
    consecutiveHolidaysAllowed: "2",
    weekOffDay: ["Tuesday"],
    dateOfHoliday: null,
    reason: null
  });
  const slots = {
    openingTime: ["8:30AM", "9:30AM", "10:30AM", "11:30AM", "12:30PM"],
    closingTime: ["7:00PM", "8:00PM", "9:00PM", "10:00PM", "11:00PM"],
    firstPickupSlot: ["9:00AM", "10:00AM", "11:00AM", "12:00PM", "1:00PM"],
    lastPickupSlot: ["7:00PM", "8:00PM", "9:00PM", "10:00PM", "11:00PM"],
    pickupSlot: ["8:00AM - 9:00PM", "9:00AM - 10:00PM", "10:00AM - 11:00PM"],
    slotsDuration: ["10hrs", "20hrs", "30hrs"],
    weekOffAllowed: ["1", "2", "3"],
    consecutiveHolidaysAllowed: ["2", "3"],
    weekOffDay: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    reason: ["Public Holiday", "Maintenance", "Festival"]
  };
  return (
    <>
      <Stack spacing={6}>
        {/* Pickup Configuration */}
        <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
          <Typography
            fontSize={16}
            sx={{ fontFamily: "Poppins", color: "black" }}
            variant="h6"
          >
            Pickup Configuration
          </Typography>
          <Grid container spacing={2}>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="Store Opening Time"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.openingTime}
                options={slots.openingTime}
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    openingTime: e.target.value
                  }));
                }}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="Store Closing Time (+10.5 hours before Opening)"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.closingTime}
                options={slots.closingTime}
                disabled
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    closingTime: e.target.value
                  }));
                }}
                backendValue={"8:00PM"}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="First Pickup Slot (after half and hour from store opening)"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.firstPickupSlot}
                options={slots.firstPickupSlot}
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    firstPickupSlot: e.target.value
                  }));
                }}
                disabled
                backendValue={"10:00AM"}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="Last Pickup Slot"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.lastPickupSlot}
                options={slots.lastPickupSlot}
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    lastPickupSlot: e.target.value
                  }));
                }}
                disabled
                backendValue={"8:00PM"}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="Pickup Slots Duration(in hrs)"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.pickupSlotsDuration}
                options={slots.slotsDuration}
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    pickupSlotsDuration: e.target.value
                  }));
                }}
                disabled
                backendValue={"10hrs"}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="Pick Up Slots"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.pickupSlot}
                options={slots.pickupSlot}
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    pickupSlot: e.target.value
                  }));
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <InputTextMui
                label="No of Pickup in Slots"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.slotsPickupCount}
                valueType="number-positive-no-decimal"
                onWheel={e => e.target.blur()}
                endAdornment={
                  <InputAdornment position="end">
                    <Typography color={"black"} fontWeight={700}>
                      Per Runner
                    </Typography>
                  </InputAdornment>
                }
                onChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    slotsPickupCount: e.target.value
                  }));
                }}
              />
            </Grid>
          </Grid>
          <Box display={"flex"} gap={2} alignItems={"center"} mt={2}>
            <FormControlLabel
              control={
                <AntSwitch
                  defaultChecked
                  inputProps={{ "aria-label": "ant design" }}
                />
              }
              sx={{
                margin: 0
                // alignItems: "end"
              }}
              labelPlacement="start"
              label={
                <Box
                  component="span"
                  sx={{
                    display: "block",
                    lineHeight: 1,
                    fontWeight: "light",
                    mr: 1
                  }}
                >
                  <Typography
                    fontFamily={"Poppins"}
                    fontSize={14}
                    color="#000000"
                    lineHeight={"150%"}
                    letterSpacing={0}
                  >
                    Pickup Done Button (Runner app)
                    <Typography
                      fontFamily={"Poppins"}
                      fontSize={12}
                      color="#000000"
                      component="span"
                      lineHeight={"20px"}
                      letterSpacing={"0.5%"}
                      sx={{ ml: "10px" }}
                    >
                      Allow
                    </Typography>
                  </Typography>
                </Box>
              }
            />
          </Box>
        </Box>
        {/* Delivery Configuration */}
        <Box
          gap={2}
          sx={{
            display: "flex",
            flexDirection: "column",
            mt: "30px !important"
          }}
        >
          <Typography
            sx={{ fontFamily: "Poppins", mb: "8px" }}
            variant="h6"
            color={"#000000"}
            fontSize={16}
          >
            Delivery Configuration
          </Typography>
          <Grid container spacing={2}>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="Last Delivery Time"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.lastDeliveryTime}
                options={slots.closingTime}
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    lastDeliveryTime: e.target.value
                  }));
                }}
              />
            </Grid>
          </Grid>
        </Box>
        {/* Holiday Configuration */}
        <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
          <Typography
            sx={{ fontFamily: "Poppins", mb: "8px" }}
            variant="h6"
            color={"#000000"}
            fontSize={16}
          >
            Holiday Configuration
          </Typography>
          <Grid container spacing={2}>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="Week-off allowed in a week"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.weekOffAllowed}
                options={slots.weekOffAllowed}
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    weekOffAllowed: e.target.value,
                    weekOffDay: ["Tuesday"]
                  }));
                }}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="No. of Holidays allowed in Consecutive Days"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                value={formData.consecutiveHolidaysAllowed}
                options={slots.consecutiveHolidaysAllowed}
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    consecutiveHolidaysAllowed: e.target.value,
                    weekOffDay: ["Tuesday"]
                  }));
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <InputLabel>
                <Typography
                  sx={{
                    color: "#000000",
                    fontFamily: "Poppins",
                    mb: "0.3rem"
                  }}
                >
                  Week Off Day
                </Typography>
              </InputLabel>
              {/* <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "nowrap",
                overflow: "scroll",
                justifyContent: "space-evenly",
                pb: 1
              }}
            >
              {slots.weekOffDay.map(day => (
                <Box
                  sx={{
                    p: 1.5,
                    border: "1px solid #E6E7EB",
                    borderRadius: "10px",
                    width: "100%",
                    textAlign: "center",
                    cursor: "pointer",
                    fontFamily: "Poppins",
                    backgroundColor: formData.weekOffDay.includes(day)
                      ? "#E77A4F"
                      : "white",
                    color: formData.weekOffDay.includes(day)
                      ? "white"
                      : "black",
                    minWidth: "7rem"
                  }}
                  onClick={() => {
                    if (
                      formData.weekOffDay.length <
                        Number(formData.weekOffAllowed) ||
                      formData.weekOffDay.includes(day)
                    ) {
                      setFormData(prev => {
                        if (prev.weekOffDay.includes(day)) {
                          return {
                            ...prev,
                            weekOffDay: prev.weekOffDay.filter(
                              weekday => weekday !== day
                            ) // remove day
                          };
                        } else {
                          return {
                            ...prev,
                            weekOffDay: [...prev.weekOffDay, day] // add day
                          };
                        }
                      });
                    }
                  }}
                >
                  {day}
                </Box>
              ))}
            </Box> */}
              <CustomSelectNew
                options={slots.weekOffDay}
                value={formData.weekOffDay}
                isCheckbox
                multiSelect
                handleChange={e => {
                  const newValue = e.target.value;

                  // 1. Check total limit
                  if (newValue?.length > Number(formData.weekOffAllowed))
                    return;

                  // 2. Week mapping
                  const weekOrder = [
                    "Sunday",
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                  ];
                  const indices = newValue
                    .map(v => weekOrder.indexOf(v))
                    .sort((a, b) => a - b);

                  // 3. Find longest consecutive streak (circular)
                  let maxConsecutive = 0;

                  if (indices.length > 0) {
                    let current = 1;
                    maxConsecutive = 1;

                    for (let i = 1; i < indices.length; i++) {
                      if (indices[i] === indices[i - 1] + 1) {
                        current++;
                      } else {
                        current = 1;
                      }
                      maxConsecutive = Math.max(maxConsecutive, current);
                    }

                    // ✅ Special case: wrap around Sat (6) → Sun (0)
                    if (indices.includes(0) && indices.includes(6)) {
                      let wrapCount = 2; // Sat + Sun
                      // expand forward from Sun
                      let i = 1;
                      while (indices.includes(i)) {
                        wrapCount++;
                        i++;
                      }
                      // expand backward from Sat
                      let j = 5;
                      while (indices.includes(j)) {
                        wrapCount++;
                        j--;
                      }
                      maxConsecutive = Math.max(maxConsecutive, wrapCount);
                    }
                  }

                  // 4. Enforce limit
                  if (
                    maxConsecutive > Number(formData.consecutiveHolidaysAllowed)
                  ) {
                    return; // ❌ don’t allow update
                  }

                  // ✅ Passed → update
                  setFormData(prev => ({
                    ...prev,
                    weekOffDay: newValue
                  }));
                }}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <CustomDatePicker
                customLabel="Date of Holiday"
                customLabelProps={{
                  fontFamily: "Poppins"
                }}
                minDate={moment()}
                value={formData.dateOfHoliday}
                onChange={newValue =>
                  setFormData(prev => ({ ...prev, dateOfHoliday: newValue }))
                }
                iconProps={{ icon: <CalendarBlank color="#000000" /> }}
                height={20}
                inputFormat="DD-MM-YYYY"
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <CustomSelectNew
                label="Select Reason"
                // inputLabel="Select Reason"
                placeholder="Select"
                labelProps={{
                  fontFamily: "Poppins"
                }}
                placeholderStyling={{
                  fontWeight: 400
                }}
                value={formData.reason}
                options={slots.reason}
                isRadio
                handleChange={e => {
                  setFormData(prev => ({
                    ...prev,
                    reason: e.target.value
                  }));
                }}
              />
            </Grid>
            <Grid
              item
              md={6}
              xs={12}
              display={"flex"}
              flexWrap={"wrap"}
              alignItems="center"
              gap={2}
            >
              <ButtonMui
                buttonType="primary"
                startIcon={<Plus size={20} weight="bold" />}
                sx={{
                  // width: "160px",
                  backgroundColor: "rgba(231, 122, 80, 0.12)",
                  border: "1px solid rgba(231, 122, 80, 1)",
                  color: "rgba(231, 122, 80, 1)",
                  height: "44px",
                  "&:hover": { color: "#ffffff" },
                  fontWeight: 600
                }}
              >
                Add Holidays
              </ButtonMui>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "14px",
                  color: "rgba(231, 122, 80, 1)",
                  cursor: "pointer",
                  textDecoration: "underline",
                  fontWeight: 600
                }}
              >
                View List of added Holidays
              </Typography>
            </Grid>
            <Grid
              item
              md={6}
              xs={12}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                justifyContent: "flex-end"
              }}
            >
              <ButtonMui
                buttonType="primary"
                sx={{
                  borderRadius: "12px",
                  height: "44px",
                  width: "74px",
                  fontWeight: 600
                }}
              >
                Save
              </ButtonMui>
            </Grid>
          </Grid>
        </Box>
        {/* <Box
        sx={{
          display: "flex",
          gap: 2,
          mt: 4,
          justifyContent: "flex-end"
        }}
      >
        <ButtonMui
          buttonType="tertiary"
          onClick={() => setFormData(defaultFormState)}
        >
          Reset
        </ButtonMui>
        <ButtonMui buttonType="primary">Save</ButtonMui>
      </Box> */}
      </Stack>
    </>
  );
};
export default StoreSlotConfiguration;
