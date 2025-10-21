import React, { useState } from "react";
import {
  Stack,
  Box,
  Typography,
  CircularProgress
} from "@mui/material";
import { makeStyles } from "@mui/styles";
import ButtonMui from "../../components/ButtonMui/ButtonMui";
import useCheckout from "@saleor/hooks/useCheckout";
import { useParams } from "react-router";
import { globalFonts } from "@saleor/theme";
import { useDefectDescriptions } from "../queries";

const useStyles = makeStyles(
  theme => ({
    InputButton: {
      padding: "0.5rem 1rem !important",
      justifyContent: "flex-end !important"
      // position: "absolute !important",
      // right: "1rem !important",
      // bottom: "1rem !important"
    },
    InputTextArea: {
      all: "unset",
      minHeight: 160,
      minWidth: "calc(100% - 2rem)",
      padding: "1rem",
      border: "2px solid rgba(220, 223, 228, 1)",
      borderRadius: "0.8rem",
      backgroundColor: "#fff",
      fontSize: 13,
      "&:focus": {
        outline: "none !important",
        borderColor: "rgba(220, 223, 228, 1)"
      },
      "&:active": {
        outline: "none !important",
        borderColor: "rgba(220, 223, 228, 1)"
      }
    },
    containerBox: {
      border: "2px solid rgba(220, 223, 228, 1)",
      borderRadius: 12,
      padding: "0.8rem",
      backgroundColor: "#F1F1F1",
      marginTop: "1.5rem"
      // padding: "2rem 1rem !important",
    },
    defectDescription: {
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
    defectDescriptionEnabled: {
      backgroundColor: "#E77A50",
      color: "#fff"
    }
  }),
  { name: "TopupDescription" }
);

const TopUpDescription = ({
  productId,
  serviceSlug
}: {
  productId: string;
  serviceSlug: string;
}) => {
  const { data: defectDescriptions, loading: defectDescriptionsLoading } = useDefectDescriptions({
    displayLoader: true,
    variables: {
      first: 50
    }
  });
  const { addExtraData, checkoutLines, addExtraDataLoading } = useCheckout();

  const selectedLine = checkoutLines?.[serviceSlug]?.find(
    item => item?.id === productId
  );

  const initialDescription: string[] = selectedLine?.extraData?.some(
    obj => obj?.key === "defect_description"
  )
    ? selectedLine?.extraData?.filter(
        item => item?.key === "defect_description"
      )?.[0]?.value?.split(", ")
    : [];

  const classes = useStyles();
  const [description, setDescription] = useState<string[]>(initialDescription);

  const handleDefectDescription = (defectDescription: string) => {
    if (description.includes(defectDescription)) {
      setDescription(
        description.filter(item => item !== defectDescription)
      );
    } else {
      setDescription(prev => [...prev, defectDescription]);
    }
  };

  const handleAddDetails = () => {
    addExtraData({
      variables: {
        checkoutLineId: selectedLine?.id,
        input: [
          {
            key: "defect_description",
            value: description.join(", ")
          }
        ]
      }
    });
  };

  return (
    <Box display={"flex"} flexDirection="column" gap={2}>
      <Box className={classes.containerBox}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 16,
            // marginTop: 1,
            marginBottom: 2,
            fontFamily: `${globalFonts.poppins} !important`
          }}
        >
          Defect/Description
        </Typography>
        <Stack
          direction="row"
          sx={{
            flexWrap: "wrap",
            gap: 1,
            justifyContent: "center",
            mt: 2,
            mb: 2
          }}
        >
          {defectDescriptionsLoading ? (
            <CircularProgress
              sx={{ color: "#000000", "& svg": { m: "0 !important" } }}
              size={30}
            />
          ) : (
            defectDescriptions?.defectAndDescriptions?.edges?.map(
              (defectDescription: string) => {
                const defectDescriptionName = defectDescription?.node?.name;
                return (
                  <Box
                    key={defectDescriptionName }
                    className={classes.defectDescription}
                    onClick={() => handleDefectDescription(defectDescriptionName)}
                    className={`${
                      description?.includes(defectDescriptionName ) ? classes.defectDescriptionEnabled : ""
                    } ${classes.defectDescription}`}
                  >
                    {defectDescriptionName}
                  </Box>
                )
              }
            )
          )}
        </Stack>
        {/* <Box sx={{ position: "relative" }}>
          <textarea
            className={classes.InputTextArea}
            placeholder="Enter Here"
            value={description}
            onChange={e => {
              setDescription(e.target.value);
            }}
            onKeyDown={e => {
              if (e.key === "Enter" && description.trim()) {
                handleAddDetails();
              }
            }}
          />
        </Box> */}
      </Box>
      <Box display={"flex"} justifyContent="flex-end">
        <ButtonMui
          disabled={!description.length || addExtraDataLoading}
          className={classes.InputButton}
          buttonType="primary"
          // onClick={() => {
          //   if (!description.trim()) return;
          //   handleAddDetails();
          // }}
          onClick={() => handleAddDetails()}
          sx={{ borderRadius: "0.7rem" }}
        >
          <Typography
            sx={{
              fontSize: "0.9rem",
              fontWeight: 500,
              fontFamily: `${globalFonts.poppins} !important`
            }}
          >
            Save Details
          </Typography>
        </ButtonMui>
      </Box>
    </Box>
  );
};

export default TopUpDescription;