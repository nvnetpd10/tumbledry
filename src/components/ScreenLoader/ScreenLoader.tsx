import { Box, CircularProgress, Modal } from "@mui/material";
import React, { useEffect } from "react";

const ScreenLoader = () => {

  return (
    <Box>
      <Modal
        open={true}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 9999,
        }}
        hideBackdrop={false}
        disableAutoFocus
        disableEnforceFocus
        disableEscapeKeyDown
        aria-labelledby="screen-loader"
      >
        <Box
          sx={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxShadow: 24,
          }}
        >
          <CircularProgress sx={{ color: "#000" }} size={22} />
        </Box>
      </Modal>
    </Box>
  );
};

export default ScreenLoader;
