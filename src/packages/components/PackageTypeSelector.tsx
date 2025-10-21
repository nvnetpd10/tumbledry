import { useTheme } from "@material-ui/core/styles";
import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup
} from "@mui/material";
import { PackagesPackageType } from "@saleor/types/globalTypes";
import React from "react";

const PackageTypeSelector = ({
  packageType,
  onPackageTypeChange,
  packageId
}) => {
  const theme = useTheme();
  return (
    <FormControl>
      <RadioGroup row value={packageType} onChange={onPackageTypeChange}>
        <FormControlLabel
          value={PackagesPackageType.DEFAULT}
          disabled={packageId && packageType !== PackagesPackageType.DEFAULT}
          control={
            <Radio
              sx={{
                "&.Mui-checked": {
                  color: theme.palette.primary.main
                }
              }}
              // classes.radio
            />
          }
          label="Default"
        />
        <FormControlLabel
          value={PackagesPackageType.SERVICE}
          disabled={packageId && packageType !== PackagesPackageType.SERVICE}
          control={
            <Radio
              sx={{
                "&.Mui-checked": {
                  color: theme.palette.primary.main
                }
              }}
            />
          }
          label="Service"
        />
        <FormControlLabel
          value={PackagesPackageType.GARMENT}
          disabled={packageId && packageType !== PackagesPackageType.GARMENT}
          control={
            <Radio
              sx={{
                "&.Mui-checked": {
                  color: theme.palette.primary.main
                }
              }}
            />
          }
          label="Garment"
        />
        <FormControlLabel
          value={PackagesPackageType.MULTI_SERVICE}
          disabled={
            packageId && packageType !== PackagesPackageType.MULTI_SERVICE
          }
          control={
            <Radio
              sx={{
                "&.Mui-checked": {
                  color: theme.palette.primary.main
                }
              }}
            />
          }
          label="Multiple Services"
        />
        <FormControlLabel
          value={PackagesPackageType.DISCOUNT_AND_SERVICE}
          disabled={
            packageId &&
            packageType !== PackagesPackageType.DISCOUNT_AND_SERVICE
          }
          control={
            <Radio
              sx={{
                "&.Mui-checked": {
                  color: theme.palette.primary.main
                }
              }}
            />
          }
          label="Discount and Service"
        />
        <FormControlLabel
          value={PackagesPackageType.DISCOUNT_AND_VOUCHER}
          disabled={
            packageId &&
            packageType !== PackagesPackageType.DISCOUNT_AND_VOUCHER
          }
          control={
            <Radio
              sx={{
                "&.Mui-checked": {
                  color: theme.palette.primary.main
                }
              }}
            />
          }
          label="Discount and Voucher"
        />
        <FormControlLabel
          value={PackagesPackageType.UNPAID}
          disabled={packageId && packageType !== PackagesPackageType.UNPAID}
          control={
            <Radio
              sx={{
                "&.Mui-checked": {
                  color: theme.palette.primary.main
                }
              }}
            />
          }
          label="Unpaid"
        />
      </RadioGroup>
    </FormControl>
  );
};

export default PackageTypeSelector;
