import React, { useState, useEffect } from "react";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import { Box, IconButton } from "@mui/material";
import { XCircle } from "@phosphor-icons/react";
import FileUpload from "@saleor/components/CustomFileUploadButton/CustomFileUploadButton";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import useCheckout from "@saleor/hooks/useCheckout";
import { IMAGEAUDIOENUM } from "../constant";

const AddImage = ({
  imageDialogOpen,
  setImageDialogOpen,
  selectedFile,
  isAdding,
  uploadFileLoading,
  handleFileChange,
  handleFileDelete
}) => {
  return (
    <>
      <CustomDialogMui
        open={imageDialogOpen}
        handleClose={() => setImageDialogOpen(false)}
        title="Your Images"
        sx={{
          "& .MuiDialogContent-root": {
            borderRadius: "1rem !important",
            padding: "0px",
            maxHeight: "max-content"
          },
          "& .MuiDialog-paper": {
            minWidth: "50%"
          }
        }}
        actions={
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              gap: 2
            }}
          >
            <Box sx={{ flex: 1 }}>
              <FileUpload
                selectedFile={selectedFile}
                accept="image/*"
                loading={uploadFileLoading && isAdding}
                ButtonUI={({ onClick }) => (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "Space-between"
                    }}
                  >
                    <ButtonMui
                      buttonType="secondary"
                      onClick={onClick}
                      sx={{
                        paddingX: 2,
                        // width: "100%",
                        color: "#B0B0B0",
                        borderRadius: "0.9rem",
                        border: "1px solid #B0B0B0",
                        backgroundColor: "white",
                        minWidth: "20%"
                      }}
                    >
                      Add another
                    </ButtonMui>
                    <ButtonMui
                      buttonType="primary"
                      onClick={() => setImageDialogOpen(false)}
                      sx={{
                        paddingX: 2,
                        // width: "100%",
                        color: "white",
                        borderRadius: "0.9rem",
                        minWidth: "20%"
                      }}
                    >
                      Save Images
                    </ButtonMui>
                  </Box>
                )}
                onDelete={handleFileDelete}
                onChange={handleFileChange}
              />
            </Box>
          </Box>
        }
      >
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          {selectedFile
            .map((file, idx) => {
              let src = "";
              if (typeof file === "string" && file) {
                src = file;
              } else if (file instanceof File) {
                try {
                  src = URL.createObjectURL(file);
                } catch {
                  src = "";
                }
              }
              return src ? { src, idx } : null;
            })
            .filter(Boolean)
            .map(({ src, idx }) => (
              <Box
                key={idx}
                sx={{ position: "relative", width: 80, height: 80 }}
              >
                <img
                  src={src}
                  alt={`uploaded-${idx}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: 8,
                    border: "1px solid #eee"
                  }}
                />
                <IconButton
                  size="small"
                  onClick={() => handleFileDelete(idx)}
                  sx={{
                    position: "absolute",
                    top: 2,
                    right: 2,
                    background: "rgba(255,255,255,0.7)"
                  }}
                >
                  <XCircle size={18} color="#E77A50" />
                </IconButton>
              </Box>
            ))}
        </Box>
      </CustomDialogMui>
    </>
  );
};

export default AddImage;
