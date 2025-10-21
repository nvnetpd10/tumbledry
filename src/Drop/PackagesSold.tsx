import {
    Box,
    Typography,
    Checkbox,
    Popper,
    FormControl,
    Select,
    MenuItem,
    useTheme,
    DialogTitle,
    IconButton,
    DialogContent,
    DialogActions,
    Button,
    styled,
    Dialog,
    Grid,
  } from "@mui/material";
  import { MapPin, X } from "@phosphor-icons/react"
  import   attendenceIcon  from "@assets/images/attendence.svg"
  import   attendenceTableIcon  from "@assets/images/runner-attendence.svg"
  import  { MapTableIcon}  from "@assets/images/runner-map.svg"
  import runnerIcon from "@assets/images/runner-icon.svg"
  import SVG from "react-inlinesvg";
  import React, { ReactNode, useState } from "react";
  import { Stack } from "@mui/material";
  import { makeStyles } from "@material-ui/core";
  import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
  import { runnerListTableRows } from "./runnerDetailsJson";
  // import SearchBarCreateOrder from "../CreateOrder/SearchBarCreateOrder";
  import MyRunnerTable from "./components/RunnerTable";
import { packageSoldTableRows } from "./packagesSoldJSON";
import InputTextMui from "../components/InputTextMui/InputTextMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
  // import { StoreAction } from "./StoreActions";
  
  export interface runnerListType {
    runner_name: string;
    target: string;  //"Present" | "Absent" | "Half Day";
    achievement: number;
    daily_achievement: number;
    achievement_percentage: number;
    rank: number;
    incentive_earned: string;
  }

  interface incentiveFormData {
    schemeType: string,
    schemeDuration: string,
    incentiveEarned: string
  }
  

  
  const useStyles = makeStyles(
    theme => ({
       selectBox : {
        borderRadius: "8px",
        width: "100%",
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "rgba(220, 223, 228, 1) !important" // Focus border color (on click)
        },
        "& .MuiSelect-select": {
          padding: "10px"
        },
        "& .MuiPaper-root": {
          border: "1px solid rgba(220, 223, 228, 1) !important", // Dropdown border color
          borderRadius: "12px !important", // Dropdown border radius
          overflow: "hidden"
        },
        "& .MuiMenu-paper": {
          border: "1px solid rgba(220, 223, 228, 1)", // Dropdown border color
          borderRadius: "12px" // Dropdown border radius
        }
       },
       inputField : {
          ".MuiOutlinedInput-notchedOutline": {
             
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "#000 !important" // Hover border color
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(220, 223, 228, 1) !important" // Focused border color
          },
       }
     }),
  
  );
  
  const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiDialogContent-root": {
      padding: theme.spacing(2)
    },
    "& .MuiDialogActions-root": {
      padding: theme.spacing(1)
    },
    "& .MuiDialog-paper": {
      [theme.breakpoints.up("md")]: {
        minWidth: "30rem"
      }
    }
  }));
  
  
  const columns = [
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="0px !important"
          >
            {row?.runner_name}
          </Typography>
        </Stack>
      ),
      name: "Runner Name",
      width: "90px",
      align: "center",
      paddingLeft: "5px",
      stylesHead: {
     
        fontSize: "14px !important",
        fontWeight: "600 !important",
        paddingTop: "16px !important",
        paddingBottom: "16px !important",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "16px !important",
        paddingBottom: "16px !important",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    
    {
        formatter: (row: runnerListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
              marginLeft="0px !important"
            >
              {row?.target}
            </Typography>
          </Stack>
        ),
        name: "Target",
        width: "90px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
       
          fontSize: "14px !important",
          fontWeight: "600 !important",
          fontFamily: "'Inter', sans-serif",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
          paddingTop: "16px !important",
          paddingBottom: "16px !important",
          paddingLeft: "0 !important",
          backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
            {row?.achievement}
          </Typography>
        </Stack>
      ),
      name: "Achievement (Packages Sold MTD)",
      width: "90px",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        
        backgroundColor: "rgba(220, 223, 228, 0.2) !important",
        fontSize: "14px !important",
        fontFamily: "'Inter', sans-serif",
        fontWeight: "600 !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
            {row?.daily_achievement}
          </Typography>
        </Stack>
      ),
      name: "Daily Achievements (Packages Sold)",
      width: "180px !important",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
  
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
            {row?.achievement_percentage}
          </Typography>
        </Stack>
      ),
      name: "Achievements %",
      width: "100px",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
       
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
            {row?.rank}
          </Typography>
        </Stack>
      ),
      name: "Rank",
      width: "100px",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
          {row?.incentive_earned}
          </Typography>
        </Stack>
      ),
      name:  "Incentive Earned (MTD)",
     
      width: "120px",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        
        fontSize: "14px !important",
        fontWeight: "600 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important",
        fontFamily: "'Inter', sans-serif"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
 
  ];
  
  const PackagesSold = () => {
    const classes = useStyles();
    const theme = useTheme();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [incentiveFormData, setIncentiveFormData] = useState<incentiveFormData>({
      schemeType: "Packages Sold",
      schemeDuration: "1 June 2024 - 30 June 2024",
      incentiveEarned: ""
    })
    // const [select, setSelect] = React.useState({
    //    schemeType: "Packages Sold",
    //    schemeDuration: "1 June 2024 - 30 June 2024"
    // });



    const handleDialogOpen = () => {
      setIsDialogOpen(true)
    }

    const handleDialogClose = () => {
      setIsDialogOpen(false)
    }

      const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        handleDialogClose();

        // const validationErrors = validate();
    
        // if (Object.keys(validationErrors).length === 0) {
        //   // Proceed with form submission if no errors
        //   console.log(formData);
        //   handleClickOpen();
        // }
      };

    const typeOptions: string[] = ["Packages Sold","Pickups  Actioned" ,"Drop offs Actioned"];
    const durationOptions: string[] = ["1 June 2024 - 30 June 2024","1 July 2024 - 30 July 2024" ,"1 Aug 2024 - 30 Aug 2024"];

    return (
      <Box>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          sx={{ [theme.breakpoints.down("sm")]: { flexDirection: "column" } }}
        >
          <Typography
            sx={{
              fontSize: 20,
              fontWeight: 700,
              textAlign: "start",
              marginBottom: "2rem",
              fontFamily: "Inter"
            }}
            variant="h2"
          >
            Runner Incentive Schemes<br/><span style={{fontSize: "14px",fontWeight: 700,marginTop: "10px"}}>Incentive Schemes Type: Packages sold</span>
          </Typography>
          <ButtonMui
            sx={{
              fontSize: "15.5px",
              marginBottom: "2rem",
             
              fontFamily: "inter",
              [theme.breakpoints.down("sm")]: { maxWidth: "full", padding:"0.8rem" }
            }}
            buttonType="primary"
            onClick={handleDialogOpen}
          >
           Add Incentive Schemes
          </ButtonMui>
        </Stack>
        <MyRunnerTable rows={packageSoldTableRows} columns={columns} />
        <BootstrapDialog
            onClose={handleDialogClose}
            aria-labelledby="customized-dialog-title"
            open={isDialogOpen}
          >
            <form onSubmit={handleSubmit}>
            <DialogTitle
              variant="h5"
              sx={{ m: 0, p: 2, color: "orange", fontWeight: "bold" }}
              id="customized-dialog-title"
            >
              Add Incentive Scheme
            </DialogTitle>
            <IconButton
              aria-label="close"
              onClick={handleDialogClose}
              sx={theme => ({
                position: "absolute",
                right: 8,
                top: 8,
                color: theme.palette.grey[500]
              })}
            >
              <X size={20} />
            </IconButton>
            <DialogContent>
           
            <Grid container spacing={2}>
          {/* Row 1 */}
             <Grid item xs={12} sm={12}>
                         
               <Typography sx={{marginBottom: "0.5rem"}}>Scheme Type</Typography>
               <CustomSelect
                 options={typeOptions}
                 value={incentiveFormData.schemeType}
                 onChange={event => {
                  setIncentiveFormData(prevData => ({
                     ...prevData,
                     schemeType: event.target.value
                   }));
                 }} 
               />           
              </Grid>

              {/* Row 2 */}
             <Grid item xs={12} sm={12}>
                         
                         <Typography sx={{marginBottom: "0.5rem"}}>Scheme Duration</Typography>
                         <CustomSelect
                           options={durationOptions}
                           value={incentiveFormData.schemeDuration}
                           onChange={event => {
                            setIncentiveFormData(prevData => ({
                               ...prevData,
                               schemeDuration: event.target.value
                             }));
                           }} 
                         />           
                        </Grid>

            {/* Row 3 */}

             <Grid item xs={12} sm={12}>
                  <Typography sx={{marginBottom: "0.5rem"}}>Incentive Earned per Item</Typography>
                     <InputTextMui

                       onChange={event => {
                         setIncentiveFormData(prevData => ({
                           ...prevData,
                           incentiveEarned: event.target.value
                         }));
                       }}
                       placeholder=""
                       type="number"
                       variant="outlined"
                       fullWidth
                     />
                     {/* {errors.address && (
                       <Typography color="error">{errors.address}</Typography>
                     )} */}
              </Grid>
            
            </Grid>
            
            </DialogContent>
            <DialogActions>
            <Box
                display={"flex"}
                sx={{
                  width: "100%",
                  justifyContent: "center",
                  my: 1,
                  gap: 1
                }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  disabled={incentiveFormData.incentiveEarned === ""}
                  sx={{
                    height: "40.5px",
                    backgroundColor: "#A8C820",
                    borderRadius: "10px",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "15px",
                    fontWeight: 500,
                    lineHeight: "24px",
                    textAlign: "center",
                    color: "black",
                    cursor: "pointer",
                    textTransform: "capitalize",
                    textWrap: "nowrap",
                    "&:hover": {
                      backgroundColor: "#A8C820"
                    }
                  }}
                //   onClick={handleOTPOpen}
                >
                  Add Scheme
                </Button>
               
              </Box>
              
            </DialogActions>
            </form>
            </BootstrapDialog>
      </Box>
    );
  };
  
  export default PackagesSold;
  