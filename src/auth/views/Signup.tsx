import { Typography } from "@material-ui/core";
import React from "react";
import SignupPage from "../components/SignupPage";

const SignupView: React.FC = () => {

  return (
    <>
      <SignupPage />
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
            {"Loyalty and Referral Program"}
          </Typography>
        </Typography>
      </div>
    </>
  );
};
SignupView.displayName = "SignupView";
export default SignupView;
