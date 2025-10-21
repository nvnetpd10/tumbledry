import { makeStyles } from "@material-ui/core";
import { useTheme } from "@material-ui/core";
import { Box, Stack, Typography } from "@mui/material";
import { parse as parseQs } from "qs";
import React from "react";
const useStyles = makeStyles(
  theme => ({
    selected: {
      border: `1px solid ${theme.palette.primary.main} !important`,
      background: "#FEF7ED !important"
    }
  }),
  { name: "RunnerFlowCards" }
);

const RunnerFlowCards = ({ location, cards, handleChange }) => {
  const qs = parseQs(location.search.substr(1));
  const theme = useTheme();
  const classes = useStyles();
  return (
    <Stack
      direction={"row"}
      alignItems={"center"}
      marginTop={"2rem"}
      gap={"1rem"}
      justifyContent={"space-between"}
      sx={{
        overflowX: "auto",
        paddingBottom: "0.5rem"
      }}
    >
      {cards?.map(item => (
        <Box
          sx={{
            display: "flex",
            gap: 2,
            alignItems: "center",
            border: "1px solid #E5E5E5",
            borderRadius: "10px",
            padding: "1rem",
            minWidth: "14rem",
            height: "5rem",
            backgroundColor: "white",
            cursor: "pointer",
            "&:hover": {
              border: `1px solid ${theme.palette.primary.main} !important`
            }
          }}
          onClick={() => {
            handleChange(item?.slug);
          }}
          className={qs.screen === item?.slug ? classes.selected : ""}
        >
          <Box sx={{ width: "3rem", height: "3rem" }}>{item?.svg}</Box>
          <Box>
            <Typography
              variant="h6"
              fontWeight="bold"
              fontFamily={"Poppins"}
              lineHeight={1.2}
              whiteSpace={"word-break"}
              height={"1.5rem"}
            >
              {item?.value}
            </Typography>
            <Typography variant="subtitle2" color="gray" whiteSpace={"nowrap"}>
              {item?.title}
            </Typography>
          </Box>
        </Box>
      ))}
    </Stack>
  );
};

export default RunnerFlowCards;
