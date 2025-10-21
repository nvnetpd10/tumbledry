import {
  Box,
  Button,
  CircularProgress,
  Input,
  Typography,
  Stack
} from "@mui/material";
import { CloudArrowUp, XCircle } from "@phosphor-icons/react";
import { useCreateFileHostingMutation } from "@saleor/content/FileUpload/mutations";
import useNotifier from "@saleor/hooks/useNotifier";
import React, { useEffect, useRef, useState } from "react";
import { useCreateFileHostingMutationMul } from "./mutations";
import ImageWithLoader from "../ImageWithLoader";
import { he } from "date-fns/locale";

interface FileUploadProps {
  onChange: (file: File | null) => void;
  onDelete: (id: string) => void;
  selectedFile: Array<{ url: string; id: string }> | null;
  accept?: string;
  placeholder?: string;
  loading?: boolean;
  ButtonUI?: React.ComponentType<{ onClick: () => void }> | null;
}

const FileUploadCustom: React.FC<FileUploadProps> = ({
  onChange,
  onDelete,
  selectedFile = [],
  accept = ".xlsx",
  ButtonUI = null,
  loading = false,
  placeholder = "Click to Upload File"
}) => {
  const notify = useNotifier();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      onChange(file); // Pass the file to the parent
    }
  };

  const [
    createFileHosting,
    { data, loading: loadingFileHosting }
  ] = useCreateFileHostingMutationMul({
    onCompleted: data => {
      const errors = data.createHostingFileNoAuthMultiple.errors;
      if (errors.length) {
        console.error("Error uploading file:", errors);
      } else {
        const hostingFiles = data.createHostingFileNoAuthMultiple.hostingNoAuth;
        if (hostingFiles.length) {
          onChange(hostingFiles);
        }
      }
    },
    onError: error => {
      console.error("Error uploading file:", error);
      notify({
        status: "error",
        text: "Failed to create image"
      });
    }
  });

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const files = event.target.files;
    if (files && files.length > 0) {
      if (files.length > 5) {
        notify({
          status: "error",
          text: "You can only upload up to 5 files."
        });
        return;
      }
      const fileArray = Array.from(files);
      const fileDataArray = fileArray.map(file => ({
        file,
        name: "file"
      }));
      createFileHosting({
        variables: { input: fileDataArray }
      });
    }
  };

  return (
    <Box sx={{ height: "100%" }}>
      <Box
        display="flex"
        sx={{
          textAlign: "center",
          cursor: "pointer",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "end"
        }}

        // onDragOver={handleDragOver}
        // onDragLeave={handleDragLeave}
        // onDrop={handleDrop}
      >
        {selectedFile?.length === 0 ? (
          <>
            {ButtonUI ? (
              <FileUploadSkeleton loader={loading || loadingFileHosting}>
                <ButtonUI onClick={() => fileInputRef.current?.click()} />
              </FileUploadSkeleton>
            ) : (
              <FileUploadSkeleton loader={loading || loadingFileHosting}>
                <Button
                  endIcon={!selectedFile && <CloudArrowUp size={20} />}
                  onClick={() => fileInputRef.current?.click()}
                  sx={{
                    color: dragActive ? "#A8C820" : "black",
                    height: "100%",
                    textTransform: "none"
                  }}
                  fullWidth
                >
                  <Typography>{placeholder}</Typography>
                </Button>
              </FileUploadSkeleton>
            )}
          </>
        ) : (
          <Stack
            direction={"column"}
            justifyContent={"center"}
            // alignItems={"end"}
            spacing={1}
            sx={{ width: "100%" }}
          >
            {selectedFile?.length < 6 ? (
              <FileUploadSkeleton loader={loading || loadingFileHosting}>
                <Box
                  gap={1}
                  display="flex"
                  alignItems="center"
                  flexDirection={"row"}
                  flexWrap={{ xs: "wrap", md: "nowrap" }}
                  position={"relative"}
                >
                  {selectedFile?.map((file: any) => (
                    <Stack
                      direction={"column"}
                      justifyContent={"center"}
                      alignItems={"center"}
                    >
                      <ImageWithLoader
                        alt={"Uploaded file"}
                        height={100}
                        width={100}
                        src={file.url}
                        onClose={() => {
                          onDelete(file.id); // Clear the file via parent
                          if (fileInputRef.current) {
                            fileInputRef.current.value = ""; // Reset file input
                          }
                        }}
                      />
                    </Stack>
                  ))}
                </Box>
                {ButtonUI ? (
                  <ButtonUI onClick={() => fileInputRef.current?.click()} />
                ) : (
                  <Button
                    endIcon={!selectedFile && <CloudArrowUp size={20} />}
                    onClick={() => fileInputRef.current?.click()}
                    sx={{
                      color: dragActive ? "#A8C820" : "black",
                      height: "100%",
                      textTransform: "none"
                    }}
                    fullWidth
                  >
                    <Typography>{placeholder}</Typography>
                  </Button>
                )}
              </FileUploadSkeleton>
            ) : (
              <FileUploadSkeleton loader={loading || loadingFileHosting}>
                <Box
                  gap={2}
                  display="flex"
                  alignItems="center"
                  flexDirection={"row"}
                  justifyContent={"end"}
                  flexWrap={{ xs: "wrap" }}
                >
                  {selectedFile?.map((file: any) => (
                    <Stack
                      direction={"column"}
                      justifyContent={"center"}
                      alignItems={"center"}
                      spacing={1}
                    >
                      <ImageWithLoader
                        alt={"Uploaded file"}
                        height={50}
                        width={50}
                        src={file.url}
                        onClose={() => {
                          onDelete(file.id); // Clear the file via parent
                          if (fileInputRef.current) {
                            fileInputRef.current.value = ""; // Reset file input
                          }
                        }}
                      />
                    </Stack>
                  ))}
                </Box>
              </FileUploadSkeleton>
            )}
          </Stack>
        )}
        <Input
          inputRef={fileInputRef}
          type="file"
          hidden
          inputProps={{
            accept,
            multiple: true // Allow multiple file selection
          }}
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </Box>
    </Box>
  );
};

const FileUploadSkeleton = ({ children, loader }) => {
  if (loader) {
    return (
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          display: "flex",
          flexDirection: "column"
          // alignItems: "end"
        }}
      >
        {children}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1
          }}
        >
          <CircularProgress size={16} sx={{ color: "#000" }} />
        </Box>
      </Box>
    );
  }
  return <>{children}</>;
};

export default FileUploadCustom;
