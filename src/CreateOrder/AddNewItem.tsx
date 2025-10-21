import React, { useState } from "react";
import { makeStyles } from "@material-ui/core";
import { Typography, Container, Stack } from "@mui/material";
import { parse as parseQs } from "qs";
import InputTextMui from "../components/InputTextMui/InputTextMui";
import ButtonMui from "../components/ButtonMui/ButtonMui";
import { services } from "./orderData";
import { useLocalState } from "../containers/LocalState/LocalState";
import useCheckout from "@saleor/hooks/useCheckout";

const useStyles = makeStyles(
  theme => ({
    root: {
      display: "flex",
      flexDirection: "column",
      gap: theme.spacing(2),
      maxWidth: "100%",
      margin: "auto",
      padding: "0 !important"
    },
    header: {
      marginBottom: theme.spacing(1),
      fontSize: "24px !important"
    },
    buttonContainer: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: theme.spacing(2)
    },
    addButton: {
      backgroundColor: "#C6E200",
      color: "#000",
      "&:hover": {
        backgroundColor: "#B8D700"
      }
    },
    cancelButton: {
      backgroundColor: "#E0E0E0",
      color: "#000",
      "&:hover": {
        backgroundColor: "#D5D5D5"
      }
    }
  }),
  { name: "AddNewItem" }
);
const AddNewItem = ({ closeForm }) => {
  const classes = useStyles();
  const { handleSetOrder, cartItems } = useLocalState();
  const { selectedService } = useCheckout();
  const [formState, setFormState] = useState({
    name: "",
    price: "",
    material: "",
    instruction: ""
  });

  const handleSubmit = e => {
    e.preventDefault();
    switch (selectedService?.slug) {
      case "laundry":
        break;
      default:
        handleSetOrder([
          ...cartItems,
          {
            ...formState,
            quantity: 1,
            id: `${formState.name} + ${formState.price}`,
            image: "https://via.placeholder.com/150?text=Blouse"
          }
        ]);
        break;
    }
    closeForm();
  };

  const handleOnChange = (e, fieldName) => {
    const value = e.target.value;
    setFormState({ ...formState, [fieldName]: value });
  };

  return (
    <Container maxWidth="sm" className={classes.root}>
      <Typography
        variant="h6"
        sx={{ textAlign: "center", fontWeight: 700, marginTop: 1 }}
        className={classes.header}
      >
        Add details of other item
      </Typography>
      <form onSubmit={handleSubmit} autoComplete="off">
        <Stack direction="column" spacing={2}>
          <InputTextMui
            placeholder="Please specify the item*"
            required
            value={formState.name}
            onChange={e => {
              handleOnChange(e, "name");
            }}
            fullWidth
          />
          <InputTextMui
            placeholder="Please specify price of the item?"
            required
            value={formState.price}
            type="number"
            onChange={e => {
              handleOnChange(e, "price");
            }}
            fullWidth
          />
          <InputTextMui
            placeholder="Specify the material (e.g., cotton, silk, wool)"
            required
            value={formState.material}
            onChange={e => {
              handleOnChange(e, "material");
            }}
            fullWidth
          />
          <InputTextMui
            value={formState.instruction}
            required
            placeholder="Special Instructions"
            onChange={e => {
              handleOnChange(e, "instruction");
            }}
            fullWidth
          />
        </Stack>

        <Stack
          spacing={2}
          direction="row"
          sx={{ justifyContent: "center", alignItems: "center", marginTop: 2 }}
        >
          <ButtonMui
            buttonType="primary"
            type="submit"
            fullWidth
            variant="contained"
            sx={{ color: "#fff" }}
            className={classes.addButton}
          >
            Add Item
          </ButtonMui>
          <ButtonMui
            onClick={() => {
              closeForm();
            }}
            buttonType="secondary"
            fullWidth
            variant="outlined"
            className={classes.cancelButton}
          >
            Cancel
          </ButtonMui>
        </Stack>
      </form>
    </Container>
  );
};

export default AddNewItem;
