import React, { useEffect, useState, useCallback } from "react";
import { Button, DialogActions, makeStyles } from "@material-ui/core";
import {
  Dialog,
  Grid,
  DialogTitle,
  Typography,
  Stack,
  Box,
  CircularProgress
} from "@mui/material";
import { X } from "@phosphor-icons/react";
import CategoryList from "../../CategoryList";
import ProductContainer from "../../ProductContainer";
import { productData } from "../../orderData";
import LaundryServiceForm from "./LaundryServiceForm";
import OrderCart from "../../../components/OrderCart/OrderCart";
import { useLocalState } from "../../../containers/LocalState/LocalState";
import useCheckout from "@saleor/hooks/useCheckout";
import {
  categoriesListing_garmentCategories_edges,
  categoriesListing_garmentCategories_edges_node
} from "@saleor/CreateOrder/types/categoriesListing";
import { useLazyQuery } from "react-apollo";
import {
  garmentlisting,
  garmentlistingVariables
} from "@saleor/CreateOrder/types/garmentlisting";
import {
  garmentListing,
  useCategoiesListing
} from "@saleor/CreateOrder/queries";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import SearchBarCreateOrder from "@saleor/CreateOrder/SearchBarCreateOrder";
import debounce from "lodash-es/debounce";
import CreateOrderGarmentSearchList from "../../components/CreateOrderGarmentSearchList";
import { globalFonts } from "@saleor/theme.ts";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { useTheme } from "@mui/material/styles";

const useStyles = makeStyles(
  theme => ({
    containerGrid: {
      marginTop: "16px !important"
    },
    formSection: {
      display: "flex",
      flexDirection: "column",
      gap: theme.spacing(2),
      marginTop: "-1rem"
    },
    categoryList: {
      marginTop: "0 !important",
      marginLeft: "0 !important",
      padding: "0px !important",
      width: "100% !important"
    },
    categoryDialog: {
      "& .MuiDialog-paper": {
        padding: "16px !important",
        borderRadius: "12px",
        minWidth: "650px"
      }
    },
    invalidActions: {
      padding: "12px 0px  0px 0px !important",
      marginTop: "16px",
      marginBottom: "0px",

      "& .MuiDialogActions-root": {
        padding: "12px 0px !important",
        marginTop: "24px",
        marginBottom: "12px"
      }
    }
  }),
  { name: "LaundryService" }
);

const InvalidSelectionDialog = ({ openDialog }) => {
  const classes = useStyles();
  return (
    <Dialog
      open={openDialog.open}
      onClose={openDialog.close}
      className={classes.categoryDialog}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
          padding: "0px"
        }}
      >
        <Typography
          sx={{ color: "#49494C", fontWeight: 600, fontSize: "18px" }}
        >
          {openDialog.title}
        </Typography>
        <X size={18} onClick={openDialog.close} />
      </DialogTitle>
      <Box
        sx={{
          padding: "24px 12px",
          textAlign: "center",
          backgroundColor: "rgba(231, 122, 80, 0.1)",
          border: "1px solid rgba(231, 122, 80, 1)",
          borderRadius: "12px"
        }}
      >
        <Typography
          sx={{ fontSize: "20px", lineHeight: 1.5, fontWeight: "600" }}
        >
          {openDialog.message}
        </Typography>
      </Box>
      <DialogActions className={classes.invalidActions}>
        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%"
          }}
        >
          <ButtonMui
            buttonType="secondary"
            onClick={openDialog.close}
            sx={{
              backgroundColor: "white",
              border: "1px solid black",
              borderRadius: "12px"
            }}
          >
            Match quantity as per information
          </ButtonMui>
          <ButtonMui buttonType="primary" sx={{ borderRadius: "12px" }}>
            Verify garments quantity
          </ButtonMui>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};

const LaundryService = () => {
  const theme = useTheme();
  const classes = useStyles();
  const data1 = useCheckout();
  const { selectedService, checkoutLines, updateSublines } = data1;
  const showCategoryButton =
    (!!checkoutLines[selectedService.subServiceSlug] &&
      checkoutLines[selectedService.subServiceSlug].length) ||
    false;
  const [showCategory, setShowCategory] = useState(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const [
    selectedCategory,
    setSelectedCategroy
  ] = useState<categoriesListing_garmentCategories_edges_node | null>(null);

  const selectedServiceId = selectedService?.primary;

  const [openDialog, setOpenDialog] = useState({
    open: false,
    title: "",
    message: "",
    submit: () => {},
    close: () => {
      setOpenDialog({
        ...openDialog,
        open: false,
        title: "",
        submit: () => {}
      });
    }
  });

  const [saveGarmentLoading, setSaveGarmentLoading] = useState(false);

  const { data: categorieslist, loading } = useCategoiesListing({
    displayLoader: true,
    skip: !selectedServiceId,
    variables: {
      first: 10,
      filter: {
        garmentService: [selectedServiceId]
      }
    }
  });

  const [
    getGarmentList,
    { data: garmentlist, loading: garmentloading, error, fetchMore }
  ] = useLazyQuery<garmentlisting, garmentlistingVariables>(garmentListing);

  const [
    searchGarmentList,
    { data: searchedGarmentList, loading: searchedGarmentLoading }
  ] = useLazyQuery<garmentlisting, garmentlistingVariables>(garmentListing);

  const categories: (categoriesListing_garmentCategories_edges | null)[] =
    categorieslist?.garmentCategories?.edges || [];

  const [selectedSublines, setSelectedSublines] = useState<any>([]);

  useEffect(() => {
    if (!loading && categories?.length && selectedServiceId) {
      getGarmentList({
        variables: {
          first: 10,
          filter: {
            garmentService: [selectedServiceId],
            garmentCategory: [categories[0]?.node?.id]
          },
          service: [selectedServiceId]
        }
      });
      setSelectedCategroy(categories[0]?.node);
    }
  }, [loading]);

  useEffect(() => {
    if (
      selectedService &&
      checkoutLines &&
      selectedService.subServiceSlug &&
      checkoutLines[selectedService.subServiceSlug]
    ) {
      const lines =
        checkoutLines[selectedService.subServiceSlug][0]?.sublines || [];
      setSelectedSublines(
        lines.map((line, idx) => {
          return {
            variantId: line.childLine.variant.id,
            quantity: line.childLine.quantity
          };
        })
      );
    }
  }, [checkoutLines, selectedService]);

  const handleCategory = (
    item: categoriesListing_garmentCategories_edges_node
  ) => {
    getGarmentList({
      variables: {
        first: 10,
        filter: {
          garmentService: [selectedServiceId],
          garmentCategory: [item?.id]
        },
        service: [selectedServiceId]
      }
    });
    setSelectedCategroy(item);
  };

  const handlClose = () => {
    setShowCategory(false);
  };

  const handleFetchMore = () => {
    const hasNext = garmentlist?.garments?.pageInfo?.hasNextPage;
    const after = garmentlist?.garments?.pageInfo?.endCursor;
    if (hasNext) {
      fetchMore({
        query: garmentListing,
        updateQuery: (previousResults, { fetchMoreResult }) => {
          if (!fetchMoreResult) {
            return previousResults;
          }
          return {
            garments: {
              ...fetchMoreResult?.garments,
              edges: [
                ...previousResults?.garments?.edges,
                ...fetchMoreResult?.garments?.edges
              ]
            }
          };
        },
        variables: {
          first: 10,
          filter: {
            garmentService: [selectedServiceId],
            garmentCategory: [selectedCategory?.id]
          },
          after
        }
      });
    }
  };

  const debouncedSearch = useCallback(
    debounce((searchValue: string) => {
      setSearchValue(searchValue);
      searchGarmentList({
        variables: {
          first: 10,
          filter: {
            garmentService: [selectedServiceId],
            ...(searchValue && { search: searchValue })
          }
        }
      });
    }, 500),
    []
  );

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.trim();
    debouncedSearch(value);
  };

  const handleSaveGarments = () => {
    setSaveGarmentLoading(true);
    const totalSublines = selectedSublines?.reduce(
      (acc, item) => acc + (item.quantity || 0),
      0
    );
    if (
      totalSublines ===
      checkoutLines[selectedService?.subServiceSlug]?.[0]?.subQuantity
    ) {
      const afterATC = () => {
        setShowCategory(false);
        setSaveGarmentLoading(false);
      };
      const afterError = () => {
        setSelectedSublines([]);
        setSaveGarmentLoading(false);
      };
      updateSublines(
        selectedSublines,
        selectedService.subServiceSlug,
        checkoutLines[selectedService?.subServiceSlug][0].sublines.length > 0,
        afterATC,
        afterError
      );
    } else if (
      totalSublines >
      checkoutLines[selectedService?.subServiceSlug]?.[0]?.subQuantity
    ) {
      setOpenDialog({
        ...openDialog,
        open: true,
        title: "Garments information and quantity mismatch.",
        message: (
          <span style={{ color: "#323130" }}>
            You have provided information{" "}
            <span style={{ color: "#E77A50" }}>
              {" "}
              for {totalSublines} garments{" "}
            </span>
            , however quantity mentioned in order screen is{" "}
            <span style={{ color: "#E77A50" }}>
              {" "}
              {
                checkoutLines[selectedService?.subServiceSlug]?.[0]?.subQuantity
              }{" "}
              garments.
            </span>
          </span>
          //   <span style={{ color: "#323130" }}>
          //   You have provided information{" "}
          //   <span style={{ color: "#E77A50" }}>
          //     for {totalSublines} garments
          //   </span>
          //   , however quantity mentioned in order screen is
          //   <span style={{ color: "#E77A50" }}>
          //     {" "}
          //     {
          //       checkoutLines[selectedService?.subServiceSlug]?.[0]?.subQuantity
          //     }{" "}
          //     garments.
          //   </span>
          // </span>
        )
      });
      setSaveGarmentLoading(false);
    } else if (
      totalSublines <
      checkoutLines[selectedService?.subServiceSlug]?.[0]?.subQuantity
    ) {
      setOpenDialog({
        ...openDialog,
        open: true,
        message: "You have specify garment less than defined requirement"
      });
      setSaveGarmentLoading(false);
    }
  };

  return (
    <Grid
      className={classes.containerGrid}
      sx={{ marginTop: 0 }}
      container
      spacing={2}
    >
      <Grid item xs={12} md={12}>
        <div className={classes.formSection}>
          <LaundryServiceForm
            selectedSublines={selectedSublines}
            showCategory={showCategoryButton}
            setShowCategory={setShowCategory}
          />

          <Dialog
            open={showCategory}
            onClose={handlClose}
            className={classes.categoryDialog}
          >
            <DialogTitle
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px",
                padding: "0px"
              }}
            >
              <Typography
                sx={{
                  fontSize: "18px",
                  fontWeight: "600",
                  lineHeight: "24px",
                  fontFamily: `${globalFonts.poppins}`
                }}
              >
                Add Garments
              </Typography>
              <span onClick={handlClose} style={{ cursor: "pointer" }}>
                <X size={20} />
              </span>
            </DialogTitle>

            <SearchBarCreateOrder
              placeholder="Search by Garments"
              handleOnChange={handleSearch}
              {...(searchValue && {
                ListItem: (
                  <CreateOrderGarmentSearchList
                    listData={searchedGarmentList}
                    loading={searchedGarmentLoading}
                  />
                )
              })}
            />
            <Grid container spacing={2} className={classes.categoryList}>
              <Grid
                item
                xs={12}
                sm={4}
                md={3.5}
                sx={{ paddingLeft: "0px !important" }}
              >
                <CategoryList
                  categories={categories}
                  loading={loading}
                  selectedCategory={selectedCategory}
                  handleCategory={handleCategory}
                />
              </Grid>
              <Grid item xs={12} sm={8} md={8.5}>
                <ProductContainer
                  garmentlist={garmentlist}
                  loading={garmentloading}
                  handleFetchMore={handleFetchMore}
                  error={error}
                  selectedCategory={selectedCategory} // Pass selectedCategory as a prop to trigger rerender
                  setSelectedSublines={setSelectedSublines}
                  selectedSublines={selectedSublines}
                />
              </Grid>
            </Grid>
            <ButtonMui
              sx={{
                color: "#FFF",
                fontSize: "14px",
                fontWeight: 500,
                maxWidth: "135px",
                left: "calc(100% - 135px);",
                marginTop: "1rem"
              }}
              buttonType="primary"
              type="submit"
              fullWidth
              onClick={handleSaveGarments}
            >
              {saveGarmentLoading ? (
                <CircularProgress
                  size={24}
                  color="primary"
                  sx={{ color: "white" }}
                />
              ) : (
                "Save Garments"
              )}
            </ButtonMui>

            {openDialog.open && (
              <InvalidSelectionDialog openDialog={openDialog} />
            )}
          </Dialog>
        </div>
      </Grid>
      {/* <Grid item xs={12} md={5}>
        <OrderCart />
      </Grid> */}
    </Grid>
  );
};

export default LaundryService;
