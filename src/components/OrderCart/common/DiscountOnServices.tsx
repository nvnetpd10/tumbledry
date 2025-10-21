import {
  Box,
  Button,
  InputBase,
  ToggleButton,
  ToggleButtonGroup,
  Typography
} from "@mui/material";
import { StackSimple } from "@phosphor-icons/react";
import React, { useState, useEffect } from "react";
import { useTheme } from "@material-ui/core";
import useCheckout from "@saleor/hooks/useCheckout";
import { CUSTOMDISCOUNT, DiscountTypeEnum } from "../constant";

const DiscountOnServices = ({ serviceSlug }: { serviceSlug: string }) => {
  const {
    addDiscount,
    checkout,
    addDiscountLoading,
    customersData
  } = useCheckout();
  const theme = useTheme();
  const selectedCheckoutLine = checkout[serviceSlug];
  const isNewCustomer =
    customersData?.customers.edges?.[0].node.isNewCustomer || false;

  const extraData = selectedCheckoutLine.extraData || [];
  const findDiscountType = extraData.find(item => item.key === CUSTOMDISCOUNT);
  const findDiscountReason = extraData.find(
    item => item.key === "CUSTOM_DISCOUNT_REASON"
  );

  const discountAmount = findDiscountType
    ? parseInt(findDiscountType.value.split("-")[0], 10)
    : "";
  const discountTy = findDiscountType
    ? findDiscountType.value.split("-")[1]
    : DiscountTypeEnum.PERCENT;

  const [discountReason, setDiscountReason] = useState("");
  useEffect(() => {
    setDiscountReason(findDiscountReason?.value || "");
  }, [findDiscountReason?.value]);
  const [discountType, setDiscountType] = useState<"FLAT" | "PERCENT">(
    discountTy || "PERCENT"
  );
  const [value, setValue] = useState<number | string>(
    isNaN(Number(discountAmount)) ? "" : discountAmount
  );
  const defaultDiscount = isNaN(Number(discountAmount)) ? "" : discountAmount;

  useEffect(() => {
    setValue(defaultDiscount);
  }, [checkout[serviceSlug]]);

  const handleTypeChange = (type: "FLAT" | "PERCENT") => {
    const checkoutId = selectedCheckoutLine?.id || null;
    const currentValue = value || 0;
    setDiscountType(type);
    if (checkoutId && !addDiscountLoading) {
      addDiscount({
        variables: {
          input: [
            {
              checkoutId,
              discountAmount: currentValue,
              discountType: type,
              discountReason: discountReason.trim() || ""
            }
          ]
        }
      }).then(discountData => {
        const checkoutError =
          discountData.data.checkoutCustomDiscountAdd.checkoutErrors?.length;
        if (!checkoutError) {
          const checkout =
            discountData.data.checkoutCustomDiscountAdd &&
            discountData.data.checkoutCustomDiscountAdd?.checkouts[0];
          const extraData = checkout.extraData || [];
          const findDiscountType = extraData.find(
            item => item.key === CUSTOMDISCOUNT
          );
          if (findDiscountType) {
            const discountAmount = parseInt(
              findDiscountType.value.split("-")[0],
              10
            );
            const discountType = findDiscountType.value.split("-")[1];
            setDiscountType(discountType);
            isNaN(Number(discountAmount)) ? "" : Number(discountAmount);
          }
        } else {
          setDiscountType(type === "FLAT" ? "PERCENT" : "FLAT");
        }
      });
    }
  };

  const handleValueChange = event => {
    const inputValue = event.target.value;
    if (/^\d*$/.test(inputValue)) {
      setValue(inputValue === "" ? "" : Number(inputValue));
    }
  };

  const handleAddDiscount = event => {
    const value = event.target.value?.trim() === "" ? 0 : event.target.value;
    const currentValue = Number(value) || 0;
    const checkoutId = selectedCheckoutLine?.id || null;
    if (checkoutId && discountAmount != currentValue && !addDiscountLoading) {
      addDiscount({
        variables: {
          input: [
            {
              checkoutId,
              discountAmount: currentValue,
              discountType: discountType
            }
          ]
        }
      }).then(discountData => {
        const checkoutError =
          discountData.data.checkoutCustomDiscountAdd.checkoutErrors?.length;
        if (!checkoutError) {
          const checkout =
            discountData.data.checkoutCustomDiscountAdd &&
            discountData.data.checkoutCustomDiscountAdd?.checkouts?.[0];
          const extraData = checkout?.extraData || [];
          const findDiscountType = extraData.find(
            item => item.key === CUSTOMDISCOUNT
          );
          if (findDiscountType) {
            const discountAmount = parseInt(
              findDiscountType.value.split("-")[0],
              10
            );
            const discountType = findDiscountType.value.split("-")[1];
            setDiscountType(discountType);
            isNaN(Number(discountAmount)) ? "" : Number(discountAmount);
          }
        }
      });
    }
  };

  const handleValidateDiscount = event => {
    if (discountType === "PERCENT" && Number(event.target.value) > 100) {
      setValue(defaultDiscount);
      return;
    }
    if (isNewCustomer && Number(event.target.value) < 20) {
      setValue(defaultDiscount);
    } else {
      handleAddDiscount(event);
    }
  };

  const onBlurHandler = () => {
    const checkoutId = selectedCheckoutLine?.id || null;
    if (checkoutId && !addDiscountLoading) {
      addDiscount({
        variables: {
          input: [
            {
              checkoutId,
              discountAmount: value || 0,
              discountType,
              discountReason: discountReason.trim()
            }
          ]
        }
      });
    }
  };

  const handleReasonKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const checkoutId = selectedCheckoutLine?.id || null;
      if (checkoutId && !addDiscountLoading) {
        addDiscount({
          variables: {
            input: [
              {
                checkoutId,
                discountAmount: value || 0,
                discountType,
                discountReason: discountReason.trim()
              }
            ]
          }
        });
      }
    }
  };

  return (
    <>
      {isNewCustomer && (
        <Box mb={0.5}>
          <Typography
            sx={{
              color: "warning.main",
              display: "flex",
              alignItems: "center",
              fontSize: { xs: "0.6rem", sm: "0.8rem" },
              gap: 0.5
            }}
          >
            🔸 For New customers minimum discount is 20%
          </Typography>
        </Box>
      )}
      <Box
        display="flex"
        alignItems="center"
        justifyContent={"space-between"}
        borderRadius="12px"
        overflow="hidden"
        sx={{ border: "2px solid #ddd" }}
      >
        <Box
          bgcolor="#fff7ec"
          borderRadius={"12px 0 0 12px"}
          sx={{
            padding: { xs: "0.8rem 1rem", sm: "0.8rem 1.5rem" }
          }}
        >
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "0.8rem", sm: "1rem" }
            }}
            fontWeight={500}
          >
            Discount
          </Typography>
        </Box>

        <InputBase
          type="number"
          value={value}
          placeholder="0"
          fullWidth
          disabled={isNewCustomer}
          inputProps={{
            inputMode: "numeric",
            pattern: "[0-9]*",
            min: isNewCustomer ? 20 : 0,
            max: discountType === "PERCENT" ? 100 : undefined,
            step: 1
          }}
          onBlur={event => {
            handleValidateDiscount(event);
          }}
          onKeyDown={event => {
            if (
              !/[0-9\b]/.test(event.key) &&
              event.key !== "Enter" &&
              event.key !== "Tab" &&
              event.key !== "ArrowLeft" &&
              event.key !== "ArrowRight" &&
              event.key !== "Backspace" &&
              event.key !== "Delete"
            ) {
              event.preventDefault();
            }
            if (event.key === ".") {
              event.preventDefault();
            }
            if (event.key === "Enter") {
              event.preventDefault();
              handleValidateDiscount(event);
            }
          }}
          onChange={event => {
            handleValueChange(event);
          }}
          onWheel={e => e.target instanceof HTMLElement && e.target.blur()}
          sx={{
            input: { textAlign: "center" },
            "& input::-webkit-outer-spin-button": {
              WebkitAppearance: "none",
              margin: 0
            },
            "& input::-webkit-inner-spin-button": {
              WebkitAppearance: "none",
              margin: 0
            },
            "& input[type='number']": {
              MozAppearance: "textfield"
            }
          }}
        />
        <ToggleButtonGroup
          value={discountType}
          exclusive
          onChange={(_, val) => val && handleTypeChange(val)}
          sx={{
            height: "100%"
          }}
        >
          <ToggleButton
            value="FLAT"
            disabled={isNewCustomer}
            sx={{
              textTransform: "none",
              fontSize: { xs: "0.8rem", sm: "1rem" },
              px: { xs: 1, sm: 1.375 },
              borderRadius: "0px",
              borderTop: "none",
              borderBottom: "none",
              bgcolor:
                discountType === "FLAT"
                  ? `rgba(231, 122, 80, 0.1) !important`
                  : undefined,
              color:
                discountType === "FLAT"
                  ? "rgba(231, 122, 80, 1)!important"
                  : "#000 !important",
              "&:hover": {
                bgcolor:
                  discountType === "FLAT"
                    ? "rgba(231, 122, 80, 0.1) !important"
                    : undefined
              },
              "&.Mui-disabled": {
                opacity: 0.5,
                color: "#666 !important",
                bgcolor: "#eee !important"
              }
            }}
          >
            Flat
            <StackSimple style={{ marginLeft: "0.2rem" }} size={16} />
          </ToggleButton>
          <ToggleButton
            value="PERCENT"
            sx={{
              textTransform: "none",
              fontSize: { xs: "0.8rem", sm: "1rem" },
              px: { xs: 1, sm: 1.375 },
              borderTop: "none",
              borderBottom: "none",
              borderRight: "none",
              bgcolor:
                discountType === "PERCENT"
                  ? `rgba(231, 122, 80, 0.1) !important`
                  : undefined,
              color:
                discountType === "PERCENT"
                  ? "rgba(231, 122, 80, 1)!important"
                  : "#000 !important",
              "&:hover": {
                bgcolor:
                  discountType === "PERCENT"
                    ? "rgba(231, 122, 80, 0.1) !important"
                    : undefined
              }
            }}
          >
            Per&nbsp;%
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>{" "}
      <Box mt={1.5} width="100%">
        <InputBase
          placeholder="Discount Reason (optional)"
          fullWidth
          value={discountReason}
          onChange={e => setDiscountReason(e.target.value)}
          onBlur={onBlurHandler}
          onKeyDown={handleReasonKeyDown}
          sx={{
            border: "1px solid #D1D1D1",
            borderRadius: "8px",
            padding: "10px 12px",
            fontSize: "0.85rem",
            fontWeight: 500,
            mb: 0.5,
            color: "#6B7280"
          }}
        />
      </Box>
    </>
  );
};

export default DiscountOnServices;
