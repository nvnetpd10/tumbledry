import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import {
  Box,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography
} from "@mui/material";
import { CaretLeft, CaretRight, SmileyXEyes } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";

const useStyles = makeStyles(
  theme => ({
    title: {
      fontSize: "19px !important",
      padding: "18px 0 14px 10px"
    },
    box: {
      border: "1px solid rgba(220, 223, 228, 1)",
      borderRadius: 8,
      paddingLeft: "16px !important",
      paddingRight: "0px !important"
    },
    gridContainer: {
      borderTop: "1px solid rgba(220, 223, 228, 1)"
      //   rowGap: 10
    },
    caretEnabled: {
      color: "rgba(102, 112, 133, 1)",
      cursor: "pointer"
    },
    caretDisabled: {
      color: "rgba(0,0,0,0.26)"
    },
    cardContent: {
      margin: "10px auto",
      textAlign: "center",
      padding: "0.8rem 0",
      display: "flex",
      paddingLeft: "1rem !important",
      cursor: "pointer"
    },
    cardSelected: {
      border: `1px solid ${theme.palette.primary.main}`
    },
    cardImage: {
      borderRadius: 12,
      width: 65,
      height: 65
    },
    productName: {
      fontWeight: 700,
      fontSize: "18px",
      lineHeight: "21px !important",
      [theme.breakpoints.down("xs")]: {
        textAlign: "start"
      }
    },
    productPrice: {
      color: "rgba(128, 125, 126, 1)",
      fontSize: "11px !important",
      margin: "4px 2px !important"
    }
  }),
  { name: "product-container" }
);

const PriceProductGallery = ({ products, handlePriceChange }) => {
  const classes = useStyles();
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(products[0].id);
  const defultPrice = products.find(item => item.id === selectedProduct);
  const [selectProductPrice, setSelectedProductPrice] = useState(
    defultPrice?.price
  );
  const PerPage = 12; // Maximum  to show per page
  const startIndex = currentPage * PerPage;
  const endIndex = startIndex + PerPage;
  const visibleItems = products.slice(startIndex, endIndex);

  return (
    <>
      <Container maxWidth="md" className={classes.box}>
        <Typography
          variant="h5"
          className={classes.title}
          sx={{ marginBottom: "20px", textAlign: "start", fontWeight: 600 }}
        >
          Set Top Garments
        </Typography>
        <Grid className={classes.gridContainer} container spacing={2}>
          {visibleItems?.length ? (
            visibleItems.map((item, index) => (
              <Grid item xs={6} sm={4} md={4} key={index}>
                <Container
                  maxWidth="xl"
                  className={`${classes.cardContent} ${
                    selectedProduct === item.id ? classes.cardSelected : ""
                  }`}
                  onClick={() => {
                    setSelectedProduct(item.id);
                    setSelectedProductPrice(item.price);
                  }}
                >
                  <Stack direction="row" spacing={2}>
                    <img
                      className={classes.cardImage}
                      src={item?.image}
                      alt={item?.name}
                    />
                    <CardContent
                      sx={{
                        padding: "0 !important",
                        marginLeft: "4px !important",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "start",
                        justifyContent: "space-between"
                      }}
                    >
                      <Typography
                        className={classes.productName}
                        variant="h6"
                        component="div"
                      >
                        {item?.name}
                      </Typography>
                      <Typography
                        className={classes.productPrice}
                        variant="body2"
                      >
                        ₹ {item?.price}
                      </Typography>
                    </CardContent>
                  </Stack>
                </Container>
              </Grid>
            ))
          ) : (
            <Grid item xs={12} sm={12} md={12} sx={{ alignContent: "center" }}>
              <Stack
                direction={"column"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <SmileyXEyes size={64} />
                <Typography
                  sx={{
                    textAlign: "center",
                    fontSize: "18px",
                    fontWeight: 700
                  }}
                  variant="body1"
                >
                  No items found
                </Typography>
              </Stack>
            </Grid>
          )}
        </Grid>
        <Box sx={{ margin: "1rem 0" }}>
          <Typography
            sx={{ fontWeight: 600, textAlign: "start", fontSize: "0.8rem" }}
          >
            Price
          </Typography>
          <InputTextMui
            type="number"
            value={selectProductPrice}
            sx={{
              maxWidth: "10rem",
              "& input": {
                maxHeight: "0.8rem"
              }
            }}
            onChange={event => {
              const value = event.target.value;
              const isValid = /^[1-9][0-9]{0,5}$/.test(value);
              if (isValid || value === "") {
                setSelectedProductPrice(event.target.value);
              }
            }}
            onBlur={event => {
              const value = event.target.value;
              if (value.trim("") !== "") {
                handlePriceChange(value, selectedProduct);
              }
            }}
            onKeyDown={event => {
              const value = event.target.value;
              if (event.key === "Enter" && value.trim("") !== "") {
                handlePriceChange(value, selectedProduct);
              }
            }}
          />
        </Box>
        <Stack
          direction={"row"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <ButtonMui
            buttonType={"primary"}
            sx={{
              fontSize: "1.1rem",
              color: "#fff",
              fontWeight: 600,
              margin: "0.5rem auto 1.5rem"
            }}
          >
            Update Garment Price
          </ButtonMui>
        </Stack>
      </Container>
    </>
  );
};

export default PriceProductGallery;
