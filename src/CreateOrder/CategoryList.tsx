import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Box, Skeleton, Typography } from "@mui/material";
import { CaretRight } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { categoriesListing_garmentCategories_edges } from "./types/categoriesListing";
import ButtonMui from "@saleor/components/ButtonMui";

const useStyles = makeStyles(
  theme => ({
    container: {
      borderRadius: "12px",
      overflow: "hidden",
      maxWidth: "300px",
      paddingBottom: '12px',
      paddingTop: '12px',
      paddingLeft: '12px'
    },
    item: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "black",
      padding: "10px 10px",
      cursor: "pointer",
      transition: "background-color 0.3s",
      borderBottom: "1px solid #e0e0e0",
      "&:last-child": {
        borderBottom: "none"
      },
      "&:hover": {
        backgroundColor: "#E77A50"
      }
    },
    activeItem: {
      backgroundColor: "#E77A50",
      color: "white"
    },
    text: {
      fontWeight: "bold",
      fontSize: "16px"
    },
    icon: {
      color: "#8bc34a"
    }
  }),
  { name: "categoryList" }
);
const CategoryList = ({
  categories,
  loading,
  selectedCategory,
  handleCategory
}: {
  categories: (categoriesListing_garmentCategories_edges | null)[];
  selectedCategory: any;
  loading: boolean;
  handleCategory: (item: any) => void;
}) => {
  const classes = useStyles();

  return (
    <Box className={classes.container}>
      {loading ? (
        <>
          <Skeleton variant="rectangular" height={40} />
          <Skeleton variant="rectangular" height={40} />
          <Skeleton variant="rectangular" height={40} />
        </>
      ) : (
        <>
          {categories?.map(item => (
            <ButtonMui
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color:
                  selectedCategory?.id === item?.node?.id ? "white" : "black",
                padding: "10px 10px",
                cursor: "pointer",
                transition: "background-color 0.3s",
                width: "100%",
                marginBottom: '8px',
                backgroundColor:
                  selectedCategory?.id === item?.node?.id
                    ? "#E77A50"
                    : "transparent",
                "&:hover": {
                  backgroundColor: "#E77A50"
                },
                borderRadius: '12px'
              }}
              onClick={() => {
                handleCategory(item?.node);
              }}
              buttonType={"primary"}
            >
              
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: "16px"
                }}
              >
                {item?.node?.name}
              </Typography>
            </ButtonMui>
          ))}
        </>
      )}
    </Box>
  );
};

export default CategoryList;