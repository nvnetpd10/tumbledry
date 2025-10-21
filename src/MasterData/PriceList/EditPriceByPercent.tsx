import {
  Box,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography
} from "@mui/material";
import React, { useMemo, useState, useEffect, useRef } from "react";
import InputTextMui from "../../components/InputTextMui/InputTextMui";
import { useTheme } from "@material-ui/styles";
import ButtonMui from "../../components/ButtonMui/ButtonMui";
import { storePriceData } from "../masterDataJson";
import DataTable from "@saleor/components/DataTable/DataTable";
import { CaretDown, CaretUp, PencilSimple } from "@phosphor-icons/react";
import DialogMui from "../../components/DialogMui/DialogMui";
import { priceRanges } from "../constants";
import EditPriceTableContainer from "./EditPriceTableContainer";

export interface pricePrototype {
  thumbnail: string;
  garment_name: string;
  old_price: number;
  new_price: number;
  difference: number;
}

const NewPrice = ({ row }) => {
  const [edit, setEdit] = useState(false);
  const [value, setValue] = useState(row?.new_price);
  const theme = useTheme();

  const inputRef = useRef(null);

  useEffect(() => {
    if (edit && inputRef.current) {
      inputRef.current.focus();
    }
  }, [edit]);

  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      {!edit ? (
        <Stack direction={"row"} justifyContent={"center"} spacing={2}>
          <Typography
            variant="body2"
            sx={{ fontSize: "14px", fontWeight: 600 }}
            marginLeft="0px !important"
          >
            {value}
          </Typography>
          <PencilSimple
            onClick={() => {
              setEdit(true);
            }}
            style={{ cursor: "pointer" }}
            size={18}
            weight="fill"
          />
        </Stack>
      ) : (
        <InputTextMui
          type="number"
          value={value}
          inputRef={inputRef}
          sx={{
            "& input": {
              maxWidth: "5rem",
              maxHeight: "0.1rem"
            },
            [theme.breakpoints.down("sm")]: {
              fontSize: "0.8rem"
            }
          }}
          onChange={event => {
            const value = event.target.value;
            const isValid = /^[1-9][0-9]{0,5}$/.test(value);
            if (isValid || value === "") {
              setValue(value);
            }
          }}
          onBlur={event => {
            const value = event.target.value;
            if (value.trim("") !== "") {
              setEdit(false);
            }
          }}
          onKeyDown={event => {
            const value = event.target.value;
            if (event.key === "Enter" && value.trim("") !== "") {
              setEdit(false);
            }
          }}
          placeholder="Enter Amount"
        />
      )}
    </Stack>
  );
};

const columns = [
  {
    formatter: (row: pricePrototype): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <img src={row?.thumbnail} alt={"thumbnail"} />
      </Stack>
    ),
    name: "Thumbnail",
    width: "auto",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)"
    }
  },
  {
    formatter: (row: pricePrototype): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "underline"
          }}
          marginLeft="0px !important"
        >
          {row?.garment_name}
        </Typography>
      </Stack>
    ),
    name: "Garment Name",
    key: "garment_name",
    width: "auto",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)"
    }
  },
  {
    formatter: (row: pricePrototype): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "underline"
          }}
          marginLeft="0px !important"
        >
          {row?.old_price}
        </Typography>
      </Stack>
    ),
    name: "Old Price",
    key: "old_price",
    width: "auto",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)"
    }
  },
  {
    formatter: (row: pricePrototype): React.ReactElement => {
      return <NewPrice row={row} />;
    },
    name: "New price",
    key: "new_price",
    width: "auto",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)"
    }
  },
  {
    formatter: (row: pricePrototype): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "14px", fontWeight: 600 }}
          marginLeft="0px !important"
        >
          {row?.difference}
        </Typography>
      </Stack>
    ),
    name: "Difference",
    key: "difference",
    width: "auto",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)"
    }
  }
];

const EditPriceByPercent = ({ store }) => {
  const [amountType, setAmountType] = useState("increase-amount");
  const [priceBy, setPriceBy] = useState("flat");
  const [values, setValues] = useState(priceRanges.map(() => ""));
  const theme = useTheme();

  const handleInputChange = (index, event) => {
    const newValue = event.target.value;

    // Regular expression to allow only numbers with 1 to 6 digits
    const isValid = /^[1-9][0-9]{0,5}$/.test(newValue);

    if (isValid || newValue === "") {
      setValues(prevValues => {
        const updatedValues = [...prevValues];
        updatedValues[index] = newValue;
        return updatedValues;
      });
    }
  };

  return (
    <Box sx={{}}>
      <Typography
        variant="h4"
        sx={{
          alignItems: "start",
          fontWeight: 700,
          fontSize: "1.2rem",
          marginBottom: "1rem",
          marginTop: "1rem"
        }}
      >
        Edit Price by % or flat discount (Zero priced garment will not be
        affected)
      </Typography>
      <Box
        sx={{
          padding: "1rem 3rem",
          boxShadow: "1px 1px 4px #888888",
          borderRadius: "8px",
          [theme.breakpoints.down("sm")]: {
            padding: "1rem"
          }
        }}
      >
        <form>
          <Box>
            <FormControl>
              <RadioGroup
                value={amountType}
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                onChange={event => {
                  setAmountType(event.target.value);
                }}
              >
                <FormControlLabel
                  value="increase-amount"
                  control={<Radio color="success" />}
                  label="Increase Amount"
                />
                <FormControlLabel
                  value="decrease-amount"
                  control={<Radio color="success" />}
                  label="Decrease Amount"
                />
              </RadioGroup>
            </FormControl>
          </Box>
          <Box>
            <FormControl>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "1rem",
                  marginTop: "0.8rem",
                  fontWeight: 700,
                  textAlign: "start"
                }}
              >
                Price by
              </Typography>
              <RadioGroup
                row
                value={priceBy}
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                onChange={event => {
                  setPriceBy(event.target.value);
                }}
              >
                <FormControlLabel
                  value="flat"
                  control={<Radio color="success" />}
                  label="Flat"
                />
                <FormControlLabel
                  value="discount"
                  control={<Radio color="success" />}
                  label="Discount"
                />
              </RadioGroup>
            </FormControl>
          </Box>
          <Box sx={{ margin: "1rem 0" }}>
            <Grid container spacing={2}>
              {priceRanges.map((range, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Stack
                    direction={"row"}
                    justifyContent={"space-between"}
                    alignItems={"center"}
                    sx={{
                      maxWidth: "23rem"
                    }}
                    spacing={1}
                  >
                    <Typography variant="body1" sx={{ fontSize: "1.2rem" }}>
                      {range.label}
                    </Typography>
                    <InputTextMui
                      type="number"
                      sx={{
                        [theme.breakpoints.down("sm")]: {
                          maxWidth: "10rem"
                        }
                      }}
                      fullWidth
                      value={values[index]}
                      placeholder="Enter Amount"
                      onChange={event => handleInputChange(index, event)}
                      // onFocus={() => setActiveIndex(index)}
                      // onBlur={event => handleOnBlur(index, event)}
                      // disabled={activeIndex !== null && activeIndex !== index}
                    />
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Box>
          <EditPriceTableContainer columns={columns} store={store} />
        </form>
      </Box>
    </Box>
  );
};

export default EditPriceByPercent;
