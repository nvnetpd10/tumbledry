import { Typography } from "@material-ui/core";
import React from "react";
import EmailVerification from "../components/EmailVerification";

const EmailVerificationView: React.FC = () => {

  return (
    <>
      <EmailVerification />
      <div
        style={{
          bottom: 10,
          position: "absolute",
          right: 10
        }}
      >
        <Typography
          style={{
            fontSize: 20,
            fontWeight: "bold",
            textAlign: "right"
          }}
        >
          {"Retainley"}
          <Typography variant="body1">
            {"- Loyalty and referral Program"}
          </Typography>
        </Typography>
      </div>
    </>
  );
};
EmailVerificationView.displayName = "EmailVerificationView";
export default EmailVerificationView;
