import FallbackImage from "@assets/images/fallbackImage.svg";
import { Input } from "@mui/material";
import { Box, Grid, Typography } from "@mui/material";
import React, { useEffect } from "react";
import { usehostingFile } from "../../../mutation";
import useNotifier from "@saleor/hooks/useNotifier";
import { IntlShape, useIntl } from "react-intl";

const BeforeAfterImage = ({
  beforeImage,
  afterImage,
  setUploadedBeforeImage,
  setUploadedAfterImage,
  setBeforeImagePreviewParent,
  setAfterImagePreviewParent
}) => {
  const beforeImageFileInputRef = React.useRef<HTMLInputElement | null>(null);
  const afterImageFileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [beforeImagePreview, setBeforeImagePreview] = React.useState<
    string | null
  >(beforeImage);
  const [afterImagePreview, setAfterImagePreview] = React.useState<
    string | null
  >(afterImage);

  useEffect(() => {
    setBeforeImagePreviewParent(beforeImagePreview);
    setAfterImagePreviewParent(afterImagePreview);
  }, [beforeImagePreview, afterImagePreview]);

  const [uploadingType, setUploadingType] = React.useState<
    "beforeImage" | "afterImage" | null
  >(null);

  const notify = useNotifier();
  const intl = useIntl();

  const [uploadImage] = usehostingFile({
    onCompleted: data => {
      const errors = data?.createHostingFile?.errors;
      const hosting = data?.createHostingFile?.hosting;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "Image upload failed",
            description: "Image upload error",
            id: "image_upload_error"
          })
        });
      } else if (hosting) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Image uploaded successfully!",
            description: "Image upload success",
            id: "image_upload_success"
          })
        });
        if (uploadingType === "beforeImage") {
          setBeforeImagePreview(hosting.imageUrl);
        } else if (uploadingType === "afterImage") {
          setAfterImagePreview(hosting.imageUrl);
        }
      }
      setUploadingType(null);
    },
    onError: () => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Something went wrong while uploading the image",
          description: "Image upload error",
          id: "image_upload_error_generic"
        })
      });
      setUploadingType(null);
    }
  });

  const handleFileChange = (event, type) => {
    const file = event.target.files?.[0] || null;
    if (!file) return;

    setUploadingType(type);

    const localPreviewUrl = URL.createObjectURL(file);
    if (type === "beforeImage") {
      setBeforeImagePreview(localPreviewUrl);
      setUploadedBeforeImage(file);
    } else if (type === "afterImage") {
      setAfterImagePreview(localPreviewUrl);
      setUploadedAfterImage(file);
    }

    uploadImage({ variables: { image: file } });
  };

  return (
    <Grid
      container
      gap={4}
      sx={{
        border: "2px solid #A8C820",
        borderRadius: "1rem",
        justifyContent: "center",
        paddingY: 2
      }}
      position={"relative"}
    >
      {/* Before Image Section */}
      <Grid item xs={5}>
        {beforeImagePreview ? (
          <>
            <Box
              sx={{
                height: "12rem",
                width: "100%",
                overflow: "hidden"
              }}
            >
              <img src={beforeImagePreview} height={"100%"} width={"100%"} />
            </Box>
            <Typography
              variant="subtitle1"
              sx={{
                position: "absolute",
                bottom: -10,
                paddingX: 2,
                paddingY: 0.5,
                backgroundColor: "#909090",
                borderRadius: "1rem",
                color: "white",
                opacity: 0.7
              }}
            >
              Before
            </Typography>
          </>
        ) : (
          <>
            <Box
              sx={{
                height: "12rem",
                width: "100%",
                backgroundColor: "white",
                border: "1px solid gray",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                flexDirection: "column",
                padding: 2,
                cursor: "pointer"
              }}
              onClick={() => beforeImageFileInputRef.current?.click()}
            >
              <img
                src={FallbackImage}
                style={{ height: "40%", width: "40%" }}
              />
              <Typography>Upload Before Image</Typography>
            </Box>
            <Typography
              variant="subtitle1"
              sx={{
                position: "absolute",
                bottom: -10,
                paddingX: 2,
                paddingY: 0.5,
                backgroundColor: "#909090",
                borderRadius: "1rem",
                color: "white",
                opacity: 0.7
              }}
            >
              Before
            </Typography>
            <Input
              inputRef={beforeImageFileInputRef}
              type="file"
              hidden
              inputProps={{
                accept: "image/*"
              }}
              onChange={event => handleFileChange(event, "beforeImage")}
              style={{ display: "none" }}
            />
          </>
        )}
      </Grid>

      {/* After Image Section */}
      <Grid item xs={5}>
        {afterImagePreview ? (
          <>
            <Box
              sx={{
                height: "12rem",
                width: "100%",
                overflow: "hidden"
              }}
            >
              <img src={afterImagePreview} height={"100%"} width={"100%"} />
            </Box>
            <Typography
              variant="subtitle1"
              sx={{
                position: "absolute",
                bottom: -10,
                paddingX: 2,
                paddingY: 0.5,
                backgroundColor: "#909090",
                borderRadius: "1rem",
                color: "white",
                opacity: 0.7
              }}
            >
              After
            </Typography>
          </>
        ) : (
          <>
            <Box
              sx={{
                height: "12rem",
                width: "100%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                flexDirection: "column",
                padding: 2,
                cursor: "pointer",
                border: "1px solid gray"
              }}
              onClick={() => afterImageFileInputRef.current?.click()}
            >
              <img
                src={FallbackImage}
                style={{ height: "40%", width: "40%" }}
              />
              <Typography>Upload After Image</Typography>
            </Box>
            <Typography
              variant="subtitle1"
              sx={{
                position: "absolute",
                bottom: -10,
                paddingX: 2,
                paddingY: 0.5,
                backgroundColor: "#909090",
                borderRadius: "1rem",
                color: "white",
                opacity: 0.7
              }}
            >
              After
            </Typography>
            <Input
              inputRef={afterImageFileInputRef}
              type="file"
              hidden
              inputProps={{
                accept: "image/*"
              }}
              onChange={event => handleFileChange(event, "afterImage")}
              style={{ display: "none" }}
            />
          </>
        )}
      </Grid>
    </Grid>
  );
};

export default BeforeAfterImage;
