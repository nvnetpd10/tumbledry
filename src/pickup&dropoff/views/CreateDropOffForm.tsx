import { makeStyles } from "@material-ui/core";
import {
  Box,
  Checkbox,
  CircularProgress,
  ClickAwayListener,
  Stack,
  Typography,
  useTheme
} from "@mui/material";
import { CaretDown } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import CustomTimePicker from "@saleor/components/CustomTimePicker/CustomTimePicker";
import useFormValidate from "@saleor/hooks/useFormValidate";
import useNotifier from "@saleor/hooks/useNotifier";
import useRunner from "@saleor/hooks/useRunner";
import useUser from "@saleor/hooks/useUser";
import { useOrderDetails } from "@saleor/queries";
import { OrderStatus } from "@saleor/types/globalTypes";
import debounce from "lodash-es/debounce";
import moment from "moment-timezone";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { useMutation } from "react-apollo";
import { useLazyQuery } from "react-apollo";
import { useIntl } from "react-intl";

import SearchBarCreateOrder from "../../CreateOrder/SearchBarCreateOrder";
import { dummyorders } from "../pickupNDropoffJson";
import { ordersList } from "../queries";
import { runners_runners } from "../types/runners";
import { createDropOffMutation } from "./mutations";

const useStyles = makeStyles(
  theme => ({
    form: {
      [theme.breakpoints.down("sm")]: {
        minWidth: "18.75rem !important"
      }
    },
    inputDescription: {
      border: "1px solid rgba(209, 209, 216, 1)",
      borderRadius: 8,
      width: "100%",
      backgroundColor: theme.palette.common.white,
      fontSize: "12px",
      fontWeight: "400",
      height: "2.7rem",
      outline: "none",
      padding: "0 0.5rem"
    },
    dateInput: {
      position: "absolute",
      left: 0,
      width: 0,
      height: 0,
      border: "none",
      // display:"none",
      "&:focus": {
        border: "none"
      },
      "&::-webkit-inner-spin-button": {
        display: "none",
        "-webkit-appearance": "none"
      },
      "&::-webkit-calendar-picker-indicator": {
        display: "none",
        "-webkit-appearance": "none"
      },
      "&[type='date']": {
        accentColor: "black" // Changes highlight color
      }
    },
    inputBox: {
      marginBottom: "1rem",
      "& input": {
        padding: "0.7rem 1.2rem !important"
      }
    },
    inputSearch: {
      marginTop: 0,
      "& input": {
        padding: "0 0.5rem !important",
        height: "2.7rem"
      }
    },
    dateLabel: {
      fontWeight: 700,
      marginLeft: "1rem",
      "& span": {
        fontWeight: 400
      }
    }
  }),
  { name: "CreatePickupForm" }
);

const CreateDropOffForm = ({ close, refetch, dropOffRefetch }) => {
  const classes = useStyles();
  const theme = useTheme();
  const { user, store } = useUser();
  const { runnerListing } = useRunner();
  const { data: runnerList, loading: runnerLoading } = runnerListing;
  const [formData, setFormData] = React.useState<{
    order: { number: number | string; id: string } | {};
    runner: { name: string; id: string } | {};
    date: Date;
    time: any;
  }>({
    order: {},
    runner: {},
    date: moment(),
    time: moment().add(1, "hour")
  });
  const notify = useNotifier();
  const intl = useIntl();
  const storeId = store?.id || null;
  const formRef = useRef<HTMLFormElement>(null);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState([]);

  useEffect(() => {
    const handleClickOutside = event => {
      if (
        document.querySelector(".MuiPopover-root")?.contains(event.target) ||
        datePickerOpen ||
        timePickerOpen
      ) {
        return;
      }

      if (formRef.current && !formRef.current.contains(event.target)) {
        close();
      }
    };

    const handleKeyDown = event => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close, datePickerOpen, timePickerOpen]);

  const queryVariables = {
    filter: {
      store: storeId,
      status: [
        OrderStatus.PARTIALLY_READY,
        OrderStatus.READY,
        OrderStatus.PARTIALLY_DELIVERED,
        OrderStatus.CANCELED
      ],
      havingDropOff: false
    },
    first: 10,
    sort: {
      direction: "ASC"
    }
  };

  const ordersQueryObject = useOrderDetails({
    displayLoader: true,
    variables: { ...queryVariables }
  });
  const {
    data: orderList,
    loading: orderLoading,
    loadMore
  } = ordersQueryObject;

  // const { data: runnerList, loading: runnerLoading } = useRunnerList({
  //   displayLoader: true,
  //   variables: {
  //     storeId: storeId
  //   }
  // });

  const orders = React.useMemo(() => {
    const list =
      orderList?.orders?.edges?.map(item => ({
        key: item?.node?.number,
        value: item?.node?.id
      })) || [];
    return list;
  }, [orderList]);

  const { errors, validate } = useFormValidate(formData, [
    {
      key: "order",
      title: "Order",
      validation: {
        required: true
      }
    },
    {
      key: "date",
      title: "Date"
    },
    {
      key: "time",
      title: "Time"
    }
  ]);

  moment.tz.setDefault("Asia/Kolkata");

  const handleTimeChange = time => {
    setFormData({
      ...formData,
      time
    });
  };

  const handleChangeRunner = (event: React.ChangeEvent<{ value: unknown }>) => {
    const id = event.target.value as string;
    const allOptions = event.options || [];
    const selectedRunner = allOptions?.find(runner => runner.value === id);
    setFormData({
      ...formData,
      runner: {
        name: selectedRunner?.key,
        id: selectedRunner?.value || ""
      }
    });
  };
  const handleChangeOrder = (event: React.ChangeEvent<{ value: unknown }>) => {
    errors.order = null;
    const id = event.target.value as string;
    const allOptions = event.options;
    const selected = allOptions?.find(order => order.value === id) || [];
    setSelectedOrder([selected]);
    setFormData({
      ...formData,
      order: {
        id,
        number: selected?.key || ""
      }
    });
  };

  const handleSearch = useCallback(
    debounce((value: string) => {
      loadMore((prevResult, newResult) => ({ ...newResult }), {
        ...queryVariables,
        filter: { search: value, store: storeId }
      });
    }, 500),
    []
  );

  const [createDropOff, { loading: createDropOffLoading }] = useMutation<
    any,
    any
  >(createDropOffMutation, {
    onCompleted: result => {
      const errors = result?.dropOffCreate?.errors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "dropoff error",
            id: "dropoff_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "dropoff Created",
            description: "dropoff created",
            id: "dropoff_success"
          })
        });
        close();
        dropOffRefetch();
        refetch();
      }
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: error.message || "An unexpected error occurred",
          description: "dropoff error",
          id: "dropoff_error"
        })
      });
    }
  });

  const runnerNames = useMemo(() => {
    if (runnerLoading) {
      return ["Loading..."];
    }
    return (
      runnerList?.runners?.map(runner => ({
        key: runner.fullName,
        value: runner.runnerId
      })) || []
    );
  }, [runnerLoading, runnerList]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      const dateTime = `${moment(formData?.date).format("YYYY-MM-DD")}T${moment(
        formData?.time
      ).format("HH:mm:ss")}`;
      createDropOff({
        variables: {
          dropOffDate: dateTime,
          order: formData?.order?.id,
          runner: formData?.runner?.id
        }
      });
    }
  };

  const handleSearchChange = (inputValue: string) => {
    handleSearch(inputValue);
  };

  const handleOnSearchClose = () => {
    loadMore((prevResult, newResult) => ({ ...newResult }), {
      // Using loadMore because refetch calls twice
      ...queryVariables,
      filter: { search: "", store: storeId }
    });
  };

  return (
    <form
      className={classes.form}
      onSubmit={handleSubmit}
      ref={formRef}
      style={{
        background: "#fff",
        minWidth: "29.37rem",
        padding: "1rem",
        borderRadius: "8.8px",
        border: "1.1px solid rgba(220, 223, 228, 1)"
      }}
    >
      <Box sx={{ position: "relative" }} className={classes.inputBox}>
        <Typography
          sx={{ fontSize: "0.875rem", fontWeight: 500 }}
          variant="body1"
        >
          Search order
        </Typography>
        <CustomSelectNew
          fullWidth
          options={orders}
          queryObject={ordersQueryObject}
          value={selectedOrder}
          searchable
          infiniteScroll
          isRadio
          // onSearchChange={handleSearchChange}
          handleOnClose={handleOnSearchClose}
          sx={{
            ".MuiSelect-select": {
              padding: "10px 12px !important"
            }
          }}
          handleChange={handleChangeOrder}
          // onChange={e => {
          //   const id = e.target?.value;
          //   const selectedOrder = orders.find(option => option?.value === id);
          //   if (selectedOrder) {
          //     setFormData({
          //       ...formData,
          //       order: {
          //         id,
          //         number: selectedOrder?.key
          //       }
          //     });
          //   }
          // }}
        />
        {errors.order && <Typography color="error">{errors.order}</Typography>}
      </Box>
      <Box sx={{ position: "relative" }} className={classes.inputBox}>
        <Typography
          sx={{ fontSize: "0.875rem", fontWeight: 500 }}
          variant="body1"
        >
          All Runner
        </Typography>
        <CustomSelectNew
          fullWidth
          value={formData.runner?.id || ""}
          options={runnerNames}
          infiniteScroll
          isRadio
          sx={{
            ".MuiSelect-select": {
              padding: "10px 12px !important"
            }
          }}
          handleChange={event => {
            errors.runner = "";
            handleChangeRunner(event);
          }}
        />
        {errors.runner && (
          <Typography color="error">{errors.runner}</Typography>
        )}
      </Box>
      <Box className={classes.inputBox}>
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 500,
            color: "rgba(55, 65, 81, 1)",
            fontFamily: "inter"
          }}
          variant="body1"
        >
          Select Drop Off Date
        </Typography>
        <CustomDatePicker
          value={formData.date || ""}
          onChange={newValue => {
            errors.date = null;
            setFormData({
              ...formData,
              date: newValue
            });
            setDatePickerOpen(false);
          }}
          inputFormat="DD-MM-YYYY"
          minDate={moment().startOf("day")}
          onOpen={() => setDatePickerOpen(true)}
          onClose={() => setDatePickerOpen(false)}
        />
        {errors.date && <Typography color="error">{errors.date}</Typography>}
      </Box>
      <Box className={classes.inputBox}>
        <Typography
          sx={{ fontSize: "0.875rem", fontWeight: 500 }}
          variant="body1"
        >
          Select Drop Off Time
        </Typography>
        <CustomTimePicker
          onChange={newValue => {
            errors.time = "";
            handleTimeChange(newValue);
          }}
          // minDateTime={moment()}
          minTime={moment()}
          value={formData?.time}
          onOpen={() => setTimePickerOpen(true)}
          onClose={() => setTimePickerOpen(false)}
        />
        {errors.time && <Typography color="error">{errors.time}</Typography>}
      </Box>
      <Stack
        sx={{ marginTop: "1rem" }}
        direction={"row"}
        spacing={1}
        justifyContent={"space-between"}
      >
        <ButtonMui
          sx={{
            color: "#fff",
            [theme.breakpoints.down("sm")]: {
              fontSize: "0.75rem"
            }
          }}
          disabled={createDropOffLoading}
          type="submit"
          buttonType="primary"
          fullWidth
        >
          {createDropOffLoading ? (
            <CircularProgress size={16} sx={{ color: "#FFF" }} />
          ) : (
            <>Create Drop Off</>
          )}
        </ButtonMui>
        <ButtonMui
          sx={{
            color: "#000",
            [theme.breakpoints.down("sm")]: {
              fontSize: "0.75rem"
            }
          }}
          buttonType="secondary"
          disabled={createDropOffLoading}
          onClick={() => {
            close();
          }}
          fullWidth
        >
          Cancel
        </ButtonMui>
      </Stack>
    </form>
  );
};

export default CreateDropOffForm;
