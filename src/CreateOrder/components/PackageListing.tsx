import { makeStyles, useTheme } from "@material-ui/core";
import {
  Box,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery
} from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui";
import { globalFonts } from "@saleor/theme";
import {
  PackageActionsTypeEnum,
  PackageCartTypeEnum,
  PackagesPackageType
} from "@saleor/types/globalTypes";
import moment from "moment-timezone";
import React from "react";
import { PACKAGE_EXTRA_KEY } from "../constant";

const useStyles = makeStyles(
  theme => ({
    outlineButton: {
      backgroundColor: "#FFF !important",
      color: `${theme.palette.primary.main} !important`,
      fontSize: "0.9rem !important",
      marginTop: "0.5rem !important",
      padding: "4px 14px !important",
      borderRadius: "12px !important",
      "&:hover": {
        backgroundColor: "white !important",
        boxShadow: "none !important"
      }
    },
    buttonStyle: {
      backgroundColor: "#FFF !important",
      color: `${theme.palette.primary.main} !important`,
      fontSize: "0.9rem !important",
      marginTop: "0.5rem !important",
      padding: "4px 14px !important",
      borderRadius: "12px !important",
      "&:hover": {
        backgroundColor: "white !important",
        boxShadow: "none !important"
      }
    }
  }),
  { name: "PackageListing" }
);

const PackageListing = ({
  packagelistData,
  errors,
  orderTotal,
  packageDetailsModalData,
  handleRadioChange,
  handleBuyPackage,
  handleRecharge,
  handleSkipButtonClick,
  handleApplyPromotionClick,
  handleExplorePackage,
  handleAdjustAsAdvance,
  explorePackage
}) => {
  const isMobile = useMediaQuery("(max-width:600px)");
  const theme = useTheme();
  const classes = useStyles();
  return (
    <Stack spacing={2}>
      {errors?.voucher && (
        <Typography color="error">{errors?.voucher}</Typography>
      )}
      <RadioGroup
        defaultValue="10000 ts0"
        name="package-options"
        // onChange={handleRadioChange}
      >
        {packagelistData.map((option, index) => {
          const isBuy = option.actions?.includes(PackageActionsTypeEnum.BUY);
          const isRecharge = option.actions?.includes(
            PackageActionsTypeEnum.RECHARGE
          );
          const isApply = option.actions?.includes(
            PackageActionsTypeEnum.APPLY
          );
          const totalSaved = Math.ceil(option?.totalSaved || 0);
          const maxSaved = Math.ceil(option?.maximumPossibleSavings || 0);
          const packageExpired =
            option.packageAs === PackageCartTypeEnum.ExpiredCustomerPackage;
          const walletBalance =
            option.validPackage?.packageCustomer?.balanceAmount || 0;
          const payExtra = Math.ceil(option?.payExtraAmount || 0);
          const payFromCustomerWallet = Math.ceil(
            option?.payingFromCustomerWalletAmount || 0
          );

          const packageCustomerExtraData =
            option.validPackage?.packageCustomer?.packageCustomerExtraData
              ?.edges;
          const packageLeftGarment = packageCustomerExtraData?.length
            ? packageCustomerExtraData?.find(
                (item: { node: { key: string; value: string } }) =>
                  item.node.key === PACKAGE_EXTRA_KEY.GARMENTSLEFT
              )?.node.value
            : null;

          const Adjust = option.actions?.includes(
            PackageActionsTypeEnum.ADJUST
          );

          const isApplicable = option?.applicable;

          const disablePackageApply = !isApplicable;
          // packageExpired || isBuy || packageBenefitsExpire;
          return (
            <Box
              key={index}
              sx={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                alignItems: "flex-start",
                justifyContent: "space-between",
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "12px 16px",
                marginBottom: "1rem",
                gap: isMobile ? 2 : 4,
                position: "relative",
                backgroundColor: disablePackageApply
                  ? "#f5f5f5"
                  : packageDetailsModalData.id === option.validPackage?.id
                  ? "#E77A501A"
                  : "#fff",
                opacity: disablePackageApply ? 0.6 : 1,
                pointerEvents: disablePackageApply ? "none" : "auto"
              }}
            >
              {/* Total Saved Badge */}
              {totalSaved && !isBuy && isApplicable ? (
                <Box
                  sx={{
                    position: "absolute",
                    top: "-0.8rem",
                    left: 8,
                    background: disablePackageApply ? "#FFB3B3" : "#FF5252",
                    color: "#fff",
                    px: 1.5,
                    py: 0.3,
                    borderRadius: "8px",
                    fontWeight: 700,
                    fontSize: "0.65rem",
                    zIndex: 2,
                    boxShadow: "0 2px 8px rgba(255,82,82,0.08)"
                  }}
                >
                  Save ₹{totalSaved}
                </Box>
              ) : null}
              {/* Total Saved Badge  */}
              {(maxSaved > totalSaved || isBuy) && isApplicable ? (
                <Box
                  sx={{
                    position: "absolute",
                    top: "-0.8rem",
                    left: 8,
                    zIndex: 2
                  }}
                >
                  <Box
                    sx={{
                      background: disablePackageApply ? "#A5D6A7" : "#388E3C",
                      color: "#fff",
                      px: 1.5,
                      py: 0.3,
                      borderRadius: "8px",
                      fontWeight: 700,
                      fontSize: "0.65rem",
                      boxShadow: "0 2px 8px rgba(27,94,32,0.08)",
                      display: "inline-block"
                    }}
                  >
                    <Box component="span" sx={{ cursor: "pointer" }}>
                      <Tooltip
                        title="The maximum possible savings after Buy/Recharge"
                        arrow
                      >
                        <span>Max Save ₹{maxSaved}</span>
                      </Tooltip>
                    </Box>
                  </Box>
                </Box>
              ) : null}
              <FormControlLabel
                value={option.validPackage?.id}
                disabled={disablePackageApply || !isApply}
                control={
                  <Radio
                    size="small"
                    checked={
                      packageDetailsModalData.id === option.validPackage?.id
                    }
                    onChange={event => {
                      handleRadioChange(event);
                    }}
                    disabled={disablePackageApply || !isApply}
                    icon={
                      <Box
                        sx={{
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          border: `1px solid #BEBEBE`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "#fff",
                          opacity: isBuy ? 0.5 : 1
                        }}
                      />
                    }
                    checkedIcon={
                      <Box
                        sx={{
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          border: `1px solid ${theme.palette.primary.main}`,
                          backgroundColor: theme.palette.primary.main,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M6 12.5L10 16.5L18 8.5"
                            stroke="#fff"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Box>
                    }
                    sx={{
                      position: "absolute",
                      top: 4,
                      left: 8,
                      color: theme.palette.primary.main,
                      "&.Mui-disabled": {
                        color: "#rgba(0, 0, 0, 0.26)"
                      }
                    }}
                  />
                }
                label={
                  <Box
                    sx={{
                      flex: 2,
                      marginLeft: isMobile ? 0 : "32px",
                      opacity: disablePackageApply ? 0.7 : 1
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      sx={{ marginBottom: 0.5, lineHeight: 1.2 }}
                    >
                      {option.validPackage?.name}
                    </Typography>
                    {option.validPackage?.description ? (
                      <Typography
                        variant="body2"
                        sx={{
                          marginBottom: 0.5,
                          fontWeight: 500,
                          color: "#6B7280",
                          fontSize: "12px"
                        }}
                      >
                        {option.validPackage?.description}
                      </Typography>
                    ) : (
                      <></>
                    )}
                    <Stack
                      direction={"row"}
                      justifyContent={"start"}
                      alignItems={"center"}
                      gap={"0.6rem"}
                    >
                      {option.validPackage?.packageCustomer?.startDate ? (
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: "550",
                            fontSize: "12px"
                          }}
                        >
                          Start Date:{" "}
                          {option.validPackage?.packageCustomer?.startDate
                            ? moment(
                                option.validPackage?.packageCustomer?.startDate
                              ).format("DD MMM YYYY")
                            : ""}
                        </Typography>
                      ) : (
                        <></>
                      )}
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: "12px",
                          textAlign: "center",
                          fontWeight: 600,
                          color: theme.palette.primary.main
                        }}
                      >
                        {option.validPackage?.validity
                          ? `Expiry Date: ${moment().add(option.validPackage.validity, 'days').format("DD MMM YYYY")}`
                          : "Validity: Unlimited"}
                      </Typography>
                    </Stack>
                  </Box>
                }
                sx={{
                  flex: 2,
                  alignItems: "flex-start",
                  marginLeft: 0,
                  width: "100%",
                  ".MuiFormControlLabel-label": { width: "100%" },
                  pointerEvents: disablePackageApply ? "none" : "auto"
                }}
              />
              <Stack
                direction={"column"}
                justifyContent={"start"}
                alignItems={"end"}
                gap={"0.2rem"}
              >
                {packageLeftGarment ? (
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: "500",
                      fontSize: "0.65rem"
                    }}
                  >
                    Garments left:
                    {packageLeftGarment}
                  </Typography>
                ) : (
                  <></>
                )}
                {!isBuy ? (
                  <>
                    {!packageLeftGarment ? (
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: "500",
                          fontSize: "0.65rem"
                        }}
                      >
                        Wallet Balance:
                        {walletBalance}
                      </Typography>
                    ) : (
                      <></>
                    )}
                    {payExtra ? (
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: "500",
                          fontSize: "0.65rem"
                        }}
                      >
                        Pay Extra:
                        {payExtra}
                      </Typography>
                    ) : (
                      <></>
                    )}
                  </>
                ) : (
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: "500",
                      fontSize: "0.65rem"
                    }}
                  >
                    Package Amount:
                    {option.validPackage?.amount}
                  </Typography>
                )}
                {Adjust ? (
                  <ButtonMui
                    className={classes.outlineButton}
                    buttonType="primary"
                    onClick={() => {
                      const packageId = option.validPackage?.id;
                      handleAdjustAsAdvance(packageId);
                    }}
                  >
                    Adjust as Adv
                  </ButtonMui>
                ) : (
                  <></>
                )}
                {payFromCustomerWallet && isApply && !Adjust ? (
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: "500",
                      fontSize: "0.65rem",
                      color: "#FF0000"
                    }}
                  >
                    Customer Wallet:
                    {payFromCustomerWallet}
                  </Typography>
                ) : (
                  <></>
                )}
                {isBuy && (
                  <ButtonMui
                    onClick={() => {
                      const packageId = option.validPackage?.id;
                      handleBuyPackage(packageId);
                    }}
                    disabled={disablePackageApply}
                    className={classes.buttonStyle}
                    buttonType="primary"
                  >
                    Buy
                  </ButtonMui>
                )}
                {isRecharge && (
                  <ButtonMui
                    onClick={() => {
                      const packageId = option.validPackage?.id;
                      handleRecharge(packageId);
                    }}
                    disabled={disablePackageApply}
                    className={classes.buttonStyle}
                    buttonType="primary"
                  >
                    Recharge
                  </ButtonMui>
                )}
              </Stack>
            </Box>
          );
        })}
      </RadioGroup>
      <Box
        sx={{
          position: "sticky",
          bottom: "-1rem",
          left: 0,
          width: "100%",
          background: "#fff",
          paddingBottom: "1rem",
          zIndex: 10,
          boxShadow: "0 -2px 8px rgba(0,0,0,0.04)"
        }}
      >
        {!explorePackage ? (
          <Stack
            direction={"column"}
            spacing={2}
            alignItems="center"
            justifyContent={"center"}
          >
            <ButtonMui
              onClick={handleExplorePackage}
              buttonType="primary"
              sx={{
                fontFamily: globalFonts.poppins,
                fontSize: "0.75rem",
                borderRadius: "12px"
              }}
            >
              Explore More Packages
            </ButtonMui>
          </Stack>
        ) : (
          <></>
        )}
        <Typography
          sx={{
            textAlign: "center",
            mt: 2,
            fontWeight: "600",
            fontSize: "1rem",
            fontFamily: globalFonts.jkarta
          }}
        >
          Any discount or advance will be removed after applying for promotion.
        </Typography>
        <Typography
          sx={{
            textAlign: "center",
            marginTop: "0.6rem !important",
            fontWeight: "400",
            marginBottom: "1rem !important",
            color: "#FF0000",
            fontSize: "0.8rem",
            fontFamily: globalFonts.jkarta
          }}
        >
          Coupon discount will be removed if order is placed using package.
        </Typography>

        <Stack
          direction={isMobile ? "column" : "row"}
          spacing={isMobile ? 2 : 4}
          justifyContent="space-between"
          alignItems="center"
        >
          <ButtonMui
            onClick={handleSkipButtonClick}
            buttonType="primary"
            sx={{
              fontFamily: globalFonts.poppins,
              fontSize: "0.75rem",
              color: "#B0B0B0",
              border: "1px solid #B0B0B0",
              backgroundColor: "white",
              borderRadius: "12px",
              "&:hover": {
                borderColor: "#B0B0B0",
                backgroundColor: "white",
                boxShadow: "none"
              }
            }}
          >
            Skip
          </ButtonMui>
          <ButtonMui
            onClick={handleApplyPromotionClick}
            buttonType="primary"
            sx={{
              fontFamily: globalFonts.poppins,
              fontSize: "0.75rem",
              borderRadius: "12px"
            }}
          >
            Apply Promotions
          </ButtonMui>
        </Stack>
      </Box>
    </Stack>
  );
};

export default PackageListing;
