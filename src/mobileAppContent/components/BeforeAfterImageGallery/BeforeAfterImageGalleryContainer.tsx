import { Box, Grid, Stack, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import * as React from "react";
import { usecmsblockquery } from "../../queries";
import BeforeAfterImage from "./components/BeforeAfterImage";
import { usecmsUpdate } from "../../mutation";
import useNotifier from "@saleor/hooks/useNotifier";
import { IntlShape, useIntl } from "react-intl";

const BeforeAfterGalleryContainer = ({
  appSelected,
  appContent,
  setAppContent
}) => {
  const [uploadedBeforeImage, setUploadedBeforeImage] = React.useState(null);
  const [uploadedAfterImage, setUploadedAfterImage] = React.useState(null);
  const [
    beforeImagePreviewParent,
    setBeforeImagePreviewParent
  ] = React.useState<string | null>(null);
  const [afterImagePreviewParent, setAfterImagePreviewParent] = React.useState<
    string | null
  >(null);
  const notify = useNotifier();
  const intl = useIntl();

  const { data, loading, error, refetch } = usecmsblockquery({
    displayLoader: true,
    variables: { last: 100, filter: { group: "before-after1" } }
  });

  React.useEffect(() => {
    if (data?.cmsBlocks?.edges?.length > 0) {
      const cmsBlock = data.cmsBlocks.edges[0].node;
      const beforeAfterImages = cmsBlock.cmsContent.edges
        .map(({ node }) => {
          try {
            const images = JSON.parse(node.value);
            return { beforeImageUrl: images[0], afterImageUrl: images[1] };
          } catch {
            return null;
          }
        })
        .filter(Boolean);

      setAppContent(prev => ({
        ...prev,
        beforeAfterImages
      }));
    }
  }, [data, setAppContent]);

  const [updatecmsBlock, { loading: disableUpdate }] = usecmsUpdate({
    onCompleted: data => {
      const errors = data?.updatecmsBlock?.errors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "Update failed",
            description: "Update failed",
            id: "update_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Updated successfully!",
            description: "Updated successfully!",
            id: "update_successful"
          })
        });
        refetch();
        setUploadedBeforeImage(null);
        setUploadedAfterImage(null);
      }
    }
  });

  const handleUpdate = () => {
    if (uploadedBeforeImage && uploadedAfterImage) {
      updatecmsBlock({
        variables: {
          id: "Q21zQmxvY2tUeXBlOjUw",
          input: {
            group: "before-after1",
            name: "test-test",
            description:
              "Showing before after images on runner app for testimonial",
            isActive: true,
            content: [
              {
                key:
                  data?.cmsBlocks?.edges[0]?.node?.cmsContent?.edges.length + 1,
                value: `["${beforeImagePreviewParent}","${afterImagePreviewParent}"]`,
                type: "LIST"
              }
            ]
          }
        }
      });
    }
  };

  if (loading) return <Typography>Loading...</Typography>;
  if (error) return <Typography>Error loading data</Typography>;

  return (
    <>
      <Stack spacing={3}>
        {/* <Grid container>
          <Grid item md={2} xs={4} sx={{ paddingTop: "0.5px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: 500,
                backgroundColor: "#DDDFE1",
                width: "100%",
                height: "100%",
                textAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              Title
            </Typography>
          </Grid>
          <Grid item md={10} xs={8}>
            <InputTextMui
              sx={{
                "&.MuiOutlinedInput-root": {
                  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                  borderRadius: "0px" // Subtle shadow
                }
              }}
              // value={updatedFormData.title}
              // onChange={handleTitleChange}
              borderRadius={"0px"}
              placeholder="Write the title"
            />
          </Grid>
        </Grid> */}

        <Grid container gap={6}>
          {appContent.beforeAfterImages.map((pair, index) => (
            <Grid item xs={12} sm={5} key={index}>
              <BeforeAfterImage
                setUploadedBeforeImage={setUploadedBeforeImage}
                setUploadedAfterImage={setUploadedAfterImage}
                beforeImage={pair.beforeImageUrl}
                afterImage={pair.afterImageUrl}
                setBeforeImagePreviewParent={setBeforeImagePreviewParent}
                setAfterImagePreviewParent={setAfterImagePreviewParent}
              />
            </Grid>
          ))}
          <Grid item xs={12} sm={5} key={"uploadBeforeAfterImages"}>
            <BeforeAfterImage
              setUploadedBeforeImage={setUploadedBeforeImage}
              setUploadedAfterImage={setUploadedAfterImage}
              beforeImage={null}
              afterImage={null}
              setBeforeImagePreviewParent={setBeforeImagePreviewParent}
              setAfterImagePreviewParent={setAfterImagePreviewParent}
            />
          </Grid>
        </Grid>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <ButtonMui
            onClick={handleUpdate}
            buttonType="primary"
            sx={{ width: "20%", mt: 2 }}
            disabled={
              disableUpdate || !uploadedBeforeImage || !uploadedAfterImage
            }
          >
            Update
          </ButtonMui>
        </Box>
      </Stack>
    </>
  );
};

export default BeforeAfterGalleryContainer;
