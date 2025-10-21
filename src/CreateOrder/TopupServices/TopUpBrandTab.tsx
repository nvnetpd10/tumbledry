import React, { useState, useMemo, useEffect } from "react";
import { Box, Typography, Stack, CircularProgress } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import SearchBarCreateOrder from "../SearchBarCreateOrder";
import { SmileyXEyes } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import useCheckout from "@saleor/hooks/useCheckout";
import { useBrands } from "@saleor/containers/CheckoutState/queries";
import { parseJson } from "@saleor/misc";
import { globalFonts } from "@saleor/theme";
import SearchBarMui from "@saleor/components/SearchBarMui";

const useStyles = makeStyles(
  theme => ({
    mainContainer: {
      maxWidth: "100%",
      minHeight: "100%",
      border: "2px solid rgba(220, 223, 228, 1)",
      borderRadius: 12,
      padding: "0.8rem 0.8rem 0rem 0.8rem",
      backgroundColor: "#F1F1F1",
      marginTop: "1.5rem"
    },
    brand: {
      padding: "0.5rem 0.5rem",
      fontSize: 18,
      fontWeight: 400,
      border: "1px solid rgba(0, 0, 0, 0.3)",
      borderRadius: 24,
      minWidth: 140,
      minHeight: 38,
      textAlign: "center",
      alignContent: "center",
      cursor: "pointer",
      boxShadow: "1px 1px 8px rgba(0, 0, 0, 0.2)",
      backgroundColor: "#fff"
    },
    brandEnabled: {
      backgroundColor: "#E77A50",
      color: "#fff"
    },
    searchBar: {
      // maxWidth: 500,
      marginBottom: 10,
      marginLeft: 0,
      backgroundColor: "#F1F1F1",
      border: "1px solid #000",
      "& input": {
        height: "0.4rem"
      },
      "& active": {
        border: "2px solid #000"
      }
    }
  }),
  { name: "TopUpBrandTab" }
);

const TopUpBrandTab = ({
  productId,
  serviceSlug
}: {
  productId: string;
  serviceSlug: string;
}) => {
  const classes = useStyles();
  const { checkoutLines, addExtraData, addExtraDataLoading } = useCheckout();

  const selectedLine = checkoutLines?.[serviceSlug]?.find(
    item => item?.id === productId
  );

  const sublinesSubQuantity =
    selectedLine?.sublines?.reduce(
      (acc: number, curr: { childLine?: { quantity?: number } }) => {
        const quantity = curr?.childLine?.quantity || 0;
        return acc + quantity;
      },
      0
    ) || 0;

  const initialSelectedBrands = selectedLine?.extraData?.some(
    obj => obj?.key === "brand"
  )
    ? parseJson(
        selectedLine?.extraData?.find(item => item?.key === "brand")?.value ||
          []
      )
    : [];

  const { data: brandsData, loading: brandsLoading } = useBrands({
    variables: { first: 20 },
    onCompleted: data => {
      setBrands(
        data?.brands?.edges
          ?.map(item => item?.node?.brandName)
          .filter(Boolean) || []
      );
    }
  });

  const masterBrands = useMemo(() => {
    return (
      brandsData?.brands?.edges
        ?.map(item => item?.node?.brandName)
        .filter(Boolean) || []
    );
  }, [brandsData]);

  const [brands, setBrands] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string[]>(
    initialSelectedBrands
  );
  const [error, setError] = useState<string>("");

  // useEffect(() => {
  //  setSelectedBrand(initialSelectedBrands);
  // }, [initialSelectedBrands]);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const filtered = masterBrands?.filter(item =>
      item?.toLowerCase()?.includes(value?.toLowerCase())
    );
    setBrands(filtered);
  };

  const handleSelect = (brand: string) => {
    
    if (selectedBrand.includes(brand)) {
      setError("");
      setSelectedBrand(prev => prev.filter(item => item !== brand));
    } else {
      if (
        (sublinesSubQuantity && selectedBrand?.length < sublinesSubQuantity) ||
        selectedBrand?.length < (selectedLine?.quantity || 0)
      ) {
        setError("");
        setSelectedBrand(prev => [...prev, brand]);
      } else {
        setError(
          "You can only add brands up to the quantity of the selected line."
        );
      }
    }
  };

  const handleAddBrands = () => {
    setError("");
    addExtraData({
      variables: {
        checkoutLineId: selectedLine?.id,
        input: [
          {
            key: "brand",
            value: JSON.stringify(selectedBrand)
          }
        ]
      }
    });
  };

  return (
    <Box>
      <Box className={classes.mainContainer}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 16,
            // marginTop: 1,
            marginBottom: 2,
            fontFamily: `${globalFonts.poppins} !important`
          }}
        >
          Brand
        </Typography>

        {/* <SearchBarCreateOrder
        placeholder="Search for Brands"
        handleOnChange={handleOnChange}
        
      /> */}

        <SearchBarMui
          handleOnChange={handleOnChange}
          placeholder="Search brands"
          className={classes.searchBar}
        />

        <Stack
          direction="row"
          sx={{
            flexWrap: "wrap",
            gap: 1,
            justifyContent: "center",
            mt: 2
          }}
        >
          {brandsLoading ? (
            <CircularProgress
              sx={{ color: "#000000", "& svg": { m: "0 !important" } }}
              size={30}
            />
          ) : brands?.length > 0 ? (
            brands.map((brand: string) => (
              <Box
                key={brand}
                onClick={() => handleSelect(brand)}
                className={`${
                  selectedBrand?.includes(brand) ? classes.brandEnabled : ""
                } ${classes.brand}`}
              >
                {brand}
              </Box>
            ))
          ) : (
            <Stack
              direction="column"
              alignItems="center"
              justifyContent="center"
            >
              <SmileyXEyes size={32} />
              <Typography
                sx={{ textAlign: "center", fontSize: 18, fontWeight: 700 }}
                variant="body1"
              >
                No Brand found
              </Typography>
            </Stack>
          )}
        </Stack>

        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle2" sx={{ color: "#C70039" }}>
            {error}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
        <ButtonMui
          buttonType="primary"
          onClick={handleAddBrands}
          // disabled={!selectedBrand.length || addExtraDataLoading}
          sx={{
            borderRadius: "0.7rem",
            fontWeight: 500,
            fontSize: 14,
            fontFamily: `${globalFonts.poppins} !important`
          }}
        >
          Save Details
        </ButtonMui>
      </Box>
    </Box>
  );
};

export default TopUpBrandTab;
