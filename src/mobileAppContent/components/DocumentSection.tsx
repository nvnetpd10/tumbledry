import { Box, Grid, Stack, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui";
import InputTextMui from "@saleor/components/InputTextMui";
import JoEditor from "@saleor/components/JoEditor/JoEditor";
import useFormValidate from "@saleor/hooks/useFormValidate.ts";
import { debounce } from "lodash";
import * as React from "react";

const normalizeHtmlStructure = (html: string) => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  return doc.body.innerHTML.trim();
};
const DocumentSection = ({ appSelected, appContent, setAppContent }) => {
  const [selectedMenuIndex, setSelectedMenuIndex] = React.useState<number>(0);
  const [updatedFormData, setUpdatedFormData] = React.useState({
    title: "",
    content: ""
  });
  const [joeditorInitialized, setJoEditorInitialized] = React.useState<boolean>(
    false
  );
  const [isEdited, setIsEdited] = React.useState<boolean>(false);
  const { errors, validate } = useFormValidate(updatedFormData, [
    { key: "title", title: "Title" },
    { key: "content", title: "Content" }
  ]);
  React.useEffect(() => {
    setSelectedMenuIndex(0);
    setIsEdited(false);
  }, [appSelected]);

  React.useEffect(() => {
    if (appContent?.menus?.[selectedMenuIndex]) {
      setJoEditorInitialized(false);
      setUpdatedFormData({
        title: appContent.menus[selectedMenuIndex].title,
        content: appContent.menus[selectedMenuIndex].content
      });
      setIsEdited(false);
    }
  }, [selectedMenuIndex, appContent]);
  const handleUpdate = () => {
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      if (appContent) {
        const newAppContent = { ...appContent };
        newAppContent.menus[selectedMenuIndex] = {
          ...newAppContent.menus[selectedMenuIndex],
          title: updatedFormData.title.trim(),
          content: updatedFormData.content.trim()
        };
        setAppContent(newAppContent);
        setIsEdited(false);
      }
    }
  };

  const checkIfEdited = React.useCallback(
    (newFormData: { title: string; content: string }) => {
      if (!appContent) {
        return false;
      }

      const normalizedNewContent = normalizeHtmlStructure(
        newFormData.content || ""
      );
      const normalizedOldContent = normalizeHtmlStructure(
        appContent.menus[selectedMenuIndex]?.content || ""
      );

      return (
        newFormData.title !== appContent.menus[selectedMenuIndex]?.title ||
        normalizedNewContent !== normalizedOldContent
      );
    },
    [appContent, selectedMenuIndex]
  );

  const handleContentChange = debounce((newContent: string) => {
    const newFormData = { ...updatedFormData, content: newContent };

    if (checkIfEdited(newFormData)) {
      setIsEdited(true);
    } else {
      setIsEdited(false);
    }
    if (joeditorInitialized) {
      setUpdatedFormData(newFormData);
    } else {
      setJoEditorInitialized(true);
    }
  }, 1000);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    const newFormData = { ...updatedFormData, title: newTitle };
    setUpdatedFormData(newFormData);
    setIsEdited(checkIfEdited(newFormData));
  };

  if (!appContent) {
    return null;
  }
  return (
    <Stack spacing={3}>
      <Box
        sx={{
          display: "flex",
          gap: { md: 10, xs: 4 },
          overflowX: "auto",
          scrollbarWidth: "none"
        }}
      >
        {appContent.menus.map((menu, index) => (
          <Typography
            key={index}
            sx={{
              fontWeight: "bold",
              cursor: "pointer",
              textDecoration:
                index === selectedMenuIndex ? "underline" : "none",
              whiteSpace: "nowrap"
            }}
            onClick={() => setSelectedMenuIndex(index)}
          >
            {menu.title}
          </Typography>
        ))}
      </Box>
      <Stack spacing={2}>
        <Box>
          <Grid container>
            <Grid item md={2} xs={4} sx={{ paddingTop: "0.5px" }}>
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 500,
                  backgroundColor: "#A8C820",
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
                value={updatedFormData.title}
                onChange={handleTitleChange}
                borderRadius={"0px"}
                placeholder="Write the title"
              />
            </Grid>
          </Grid>
          <Grid container>
            <Grid item md={2} xs={4}>
              {/* skipping first column */}
            </Grid>
            <Grid item md={10} xs={8}>
              {errors.title && (
                <Typography color="error">{errors.title}</Typography>
              )}
            </Grid>
          </Grid>
        </Box>
        <Box>
          <JoEditor
            placeholder="Start typing..."
            height="30rem"
            value={updatedFormData.content || ""}
            onChange={handleContentChange}
          />
          {errors.content && (
            <Typography color="error">{errors.content}</Typography>
          )}
        </Box>
        <Box>
          <ButtonMui
            buttonType={!isEdited ? "secondary" : "primary"}
            sx={{ mx: "auto", display: "block", paddingX: 10 }}
            onClick={handleUpdate}
            disabled={!isEdited}
          >
            Update
          </ButtonMui>
        </Box>
      </Stack>
    </Stack>
  );
};

export default DocumentSection;
