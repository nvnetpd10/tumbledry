import { useTheme } from "@material-ui/core";
import { Box, Typography, Rating, Paper, Stack, Avatar } from "@mui/material";
import React from "react";
import profileImage from "@assets/images/profileCardImage.png";
import {
  Envelope,
  Phone,
  WhatsappLogo,
  UserCircleMinus,
  WarningCircle
} from "@phosphor-icons/react";
// import { useStoreManagerDetails } from "../../queries";
import useUser from "@saleor/hooks/useUser";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import ButtonMui from "@saleor/components/ButtonMui";
interface ButtonData {
  icon: any;
  title: string;
}

const ProfileCard = () => {
  const theme = useTheme();
  const notify = useNotifier();
  const { store } = useUser();
  const intl = useIntl();
  const tsm = store?.tsm;
  const hasContactInfo = tsm?.phone || tsm?.email;
  // const { data, loading: storeManagerLoading } = useStoreManagerDetails({
  //   variables: {
  //     storeId: store?.id
  //   },

  //   onCompleted: data => {
  //     const errors = data?.storeManagerDetails?.errors;
  //     if (errors?.length > 0) {
  //       notify({
  //         status: "error",
  //         text: intl.formatMessage({
  //           defaultMessage: errors[0].message,
  //           description: "Pickup details error",
  //           id: "pickup_details_errot"
  //         })
  //       });
  //     }
  //   },

  //   onError: error => {
  //     console.error("Error Fetching Store Manager details", error);
  //   }
  // });

  const phoneNumber = tsm?.phone || "9876543210"; // fallback phone

  return (
    <>
      {" "}
      {!tsm ? (
        <Paper
          elevation={0}
          sx={{
            borderRadius: "1rem",
            padding: "1.5rem",
            maxWidth: 480,
            margin: "auto",
            background: "#F9F9F9",
            textAlign: "center"
          }}
        >
          <Stack direction="row" spacing={2} justifyContent="center">
            <Avatar
              sx={{
                width: 60,
                height: 60,
                bgcolor: "#E0E0E0"
              }}
            >
              <UserCircleMinus size={32} weight="regular" color="#9E9E9E" />
            </Avatar>
            <Box textAlign="left">
              <Typography fontWeight={600}>No TSM Assigned</Typography>
              <Typography
                fontSize={"0.75rem"}
                color="text.secondary"
                fontFamily={"Poppins"}
              >
                A Point of Contact hasn't been assigned yet.
              </Typography>
            </Box>
          </Stack>
          <Box mt={2}>
            <Typography
              fontSize={"0.9rem"}
              color="text.secondary"
              fontStyle="italic"
            >
              We’ll update the contact information as soon as it's available.
            </Typography>
          </Box>
        </Paper>
      ) : (
        //   <Paper
        //     sx={{
        //       borderRadius: "0.8rem",
        //       padding: "1rem",
        //       width: "100%",
        //       boxShadow: "none",
        //       backgroundColor: theme.palette.background.grayCard
        //     }}
        //   >
        //     {/* Store Rating Header */}
        //     <Box sx={{ display: "flex", gap: "0.3rem" }}>
        //       <img
        //         src={profileImage}
        //         style={{
        //           width: "3rem",
        //           height: "3rem",
        //           borderRadius: "50%"
        //         }}
        //       />
        //       <Box
        //         sx={{
        //           display: "flex",
        //           flexDirection: "column",
        //           gap: "0.9rem",
        //           marginTop: "-0.2rem"
        //         }}
        //       >
        //         <Typography
        //           sx={{
        //             fontFamily: "Poppins, sans-serif",
        //             fontWeight: 500,
        //             fontSize: "14px",
        //             lineHeight: "130%",
        //             letterSpacing: "0",
        //             color: "#454545"
        //           }}
        //         >
        //           {data?.storeManagerDetails?.firstName
        //             ? data?.storeManagerDetails?.firstName +
        //               " " +
        //               data?.storeManagerDetails?.lastName
        //             : "Anonymous"}
        //         </Typography>
        //         <Typography
        //           sx={{
        //             fontFamily: "Poppins, sans-serif",
        //             fontWeight: 400,
        //             fontStyle: "normal",
        //             fontSize: "10px",
        //             lineHeight: "150%",
        //             letterSpacing: 0,
        //             color: "#454545"
        //           }}
        //         >
        //           Is your POC, feel free to connect between{" "}
        //           <span
        //             style={{
        //               fontFamily: "Poppins, sans-serif",
        //               fontWeight: 700,
        //               fontStyle: "normal",
        //               fontSize: "10px",
        //               lineHeight: "150%",
        //               letterSpacing: 0
        //             }}
        //           >
        //             10 AM to 7 PM
        //           </span>
        //         </Typography>
        //       </Box>
        //     </Box>

        //     <Box
        //       sx={{
        //         display: "flex",
        //         justifyContent: "center",
        //         alignItems: "center",
        //         gap: "0.3rem",
        //         marginTop: "0.3rem",
        //         flexWrap: "wrap"
        //       }}
        //     >
        //       {/* Phone */}
        //       <a
        //         href={`tel:${phoneNumber}`}
        //         style={{ color: "inherit", textDecoration: "none" }}
        //       >
        //         <Box
        //           sx={{
        //             display: "flex",
        //             alignItems: "center",
        //             gap: "0.2rem",
        //             marginTop: "0.5rem",
        //             border: "2px solid #E0E0E0",
        //             borderRadius: "0.5rem",
        //             padding: "0.5rem ",
        //             backgroundColor: "#fff"
        //           }}
        //         >
        //           <Phone size={17} weight="fill" />
        //           <Typography
        //             sx={{
        //               fontFamily: "Poppins, sans-serif",
        //               fontWeight: 400,
        //               fontStyle: "normal",
        //               fontSize: "8px",
        //               lineHeight: "150%",
        //               letterSpacing: 0
        //             }}
        //           >
        //             {phoneNumber}
        //           </Typography>
        //         </Box>
        //       </a>

        //       <Box
        //         sx={{
        //           display: "flex",

        //           alignItems: "center",
        //           gap: "0.2rem",
        //           marginTop: "0.5rem",
        //           border: "2px solid #E0E0E0",
        //           borderRadius: "0.5rem",
        //           padding: "0.5rem ",
        //           backgroundColor: "#fff"
        //         }}
        //       >
        //         <WhatsappLogo size={17} weight="fill" />
        //         <Typography
        //           sx={{
        //             fontFamily: "Poppins, sans-serif",
        //             fontWeight: 400,
        //             fontStyle: "normal",
        //             fontSize: "8px",
        //             lineHeight: "150%",
        //             letterSpacing: 0
        //           }}
        //         >
        //           {"WhatsApp"}
        //         </Typography>
        //       </Box>

        //       {data?.storeManagerDetails?.email && (
        //         <a
        //           href={`mailto:${data?.storeManagerDetails?.email}`}
        //           style={{ color: "inherit", textDecoration: "none" }}
        //         >
        //           <Box
        //             sx={{
        //               display: "flex",
        //               alignItems: "center",
        //               gap: "0.2rem",
        //               marginTop: "0.5rem",
        //               border: "2px solid #E0E0E0",
        //               borderRadius: "0.5rem",
        //               padding: "0.5rem",
        //               backgroundColor: "#fff"
        //             }}
        //           >
        //             <Envelope size={17} weight="fill" />
        //             <Typography
        //               sx={{
        //                 fontFamily: "Poppins, sans-serif",
        //                 fontWeight: 400,
        //                 fontStyle: "normal",
        //                 fontSize: "8px",
        //                 lineHeight: "150%",
        //                 letterSpacing: 0
        //               }}
        //             >
        //               Email
        //             </Typography>
        //           </Box>
        //         </a>
        //       )}
        //       {/* {buttonData.map((button: ButtonData, index: number) => (
        //   <Box
        //     key={index}
        //     sx={{
        //       display: "flex",

        //       alignItems: "center",
        //       gap: "0.2rem",
        //       marginTop: "0.5rem",
        //       border: "2px solid #E0E0E0",
        //       borderRadius: "0.5rem",
        //       padding: "0.5rem 0.2rem 0.5rem 0.2rem",
        //       backgroundColor: "#fff"
        //     }}
        //   >
        //     {button.icon}
        //     <Typography sx={{ fontSize: "0.7rem", fontWeight: 500 }}>
        //       {button.title}
        //     </Typography>
        //   </Box>
        // ))} */}
        //     </Box>
        //   </Paper>
        <Paper
          elevation={0}
          sx={{
            borderRadius: "0.8rem",
            padding: "1rem",
            maxWidth: 480,
            margin: "auto",
            background: "#F9F9F9"
          }}
        >
          <Stack direction="row" spacing={2}>
            <Avatar
              alt={tsm?.avatar?.alt || "Avatar Image"}
              src={`${tsm?.avatar?.url ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"}`} // Placeholder image
              sx={{ width: "3rem", height: "3rem", borderRadius: "50%" }}
            />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "0.9rem",
                marginTop: "-0.2rem"
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 500,
                  fontSize: "14px",
                  lineHeight: "130%",
                  letterSpacing: "0",
                  color: "#454545"
                }}
              >
                {tsm?.firstName
                  ? tsm?.firstName + " " + tsm?.lastName
                  : "Anonymous"}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 400,
                  fontSize: "10px",
                  lineHeight: "150%",
                  letterSpacing: "0",
                  color: "#000000"
                }}
              >
                Is your POC, feel free to connect between{" "}
                <span
                  style={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 700,
                    fontSize: "10px",
                    lineHeight: "150%",
                    letterSpacing: "0"
                  }}
                >
                  10 AM to 7 PM
                </span>
              </Typography>
            </Box>
          </Stack>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.3rem",
              marginTop: "0.3rem",
              flexWrap: "wrap"
            }}
          >
            {/* Phone */}
            <a
              href={`tel:${tsm?.phone}`}
              style={{ color: "inherit", textDecoration: "none" }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.2rem",
                  marginTop: "0.5rem",
                  border: "2px solid #E0E0E0",
                  borderRadius: "0.5rem",
                  padding: "0.5rem ",
                  backgroundColor: "#fff"
                }}
              >
                <Phone size={17} weight="fill" />
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "8px",
                    lineHeight: "150%",
                    letterSpacing: 0
                  }}
                >
                  {phoneNumber}
                </Typography>
              </Box>
            </a>
            {/* // <ButtonMui
              //   buttonType="tertiary"
              //   component="a"
              //   href={`https://wa.me/8299712709`}
              //   fullWidth
              //   target="_blank"
              //   rel="noopener noreferrer"
              //   startIcon={
              //     <WhatsappLogo size={18} weight="fill" color="black" />
              //   }
              //   sx={{
              //     borderColor: "#C1C1C1",
              //     borderRadius: "12px",
              //     fontSize: "0.9rem"
              //   }}
              // >
              //   WhatsApp
              // </ButtonMui> */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "0.2rem",
                marginTop: "0.5rem",
                border: "2px solid #E0E0E0",
                borderRadius: "0.5rem",
                padding: "0.5rem ",
                backgroundColor: "#fff"
              }}
            >
              <WhatsappLogo size={17} weight="fill" />
              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "8px",
                  lineHeight: "150%",
                  letterSpacing: 0
                }}
              >
                {"WhatsApp"}
              </Typography>
            </Box>
            {tsm?.email && (
              // <ButtonMui
              //   buttonType="tertiary"
              //   component="a"
              //   fullWidth
              //   href={`mailto:${tsm?.email}`}
              //   startIcon={<Envelope size={18} weight="fill" />}
              //   sx={{
              //     borderColor: "#C1C1C1",
              //     borderRadius: "12px",
              //     fontSize: "0.9rem"
              //   }}
              // >
              //   Email
              // </ButtonMui>
              <a
                href={`mailto:${tsm?.email}`}
                style={{ color: "inherit", textDecoration: "none" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.2rem",
                    marginTop: "0.5rem",
                    border: "2px solid #E0E0E0",
                    borderRadius: "0.5rem",
                    padding: "0.5rem",
                    backgroundColor: "#fff"
                  }}
                >
                  <Envelope size={17} weight="fill" />
                  <Typography
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: "8px",
                      lineHeight: "150%",
                      letterSpacing: 0
                    }}
                  >
                    Email
                  </Typography>
                </Box>
              </a>
            )}
            {!hasContactInfo && (
              <Box textAlign="center" py={2} px={3} color="text.secondary">
                <WarningCircle size={24} weight="duotone" color="#999" />
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    fontWeight: 400,
                    fontSize: "10px",
                    lineHeight: "150%",
                    letterSpacing: "0",
                    color: "#454545"
                  }}
                >
                  No contact information available at the moment.
                </Typography>
              </Box>
            )}
          </Box>
        </Paper>
      )}
    </>
  );
};

export default ProfileCard;
