import { EmailVerificationMutation } from "@saleor/auth/mutations";
import { onboardingPathUrl } from "@saleor/auth/urls";
import useNavigator from "@saleor/hooks/useNavigator";
import React, { useState, useEffect } from "react";
import { useMutation } from "react-apollo";
import { useLocation } from "react-router";

const EmailVerification = () => {
  const [isEmailVerified, setIsEmailVerified] = useState("");
  const [verifyEmail] = useMutation(EmailVerificationMutation);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const email = searchParams.get("email");
  const token = searchParams.get("token");
  const navigate = useNavigator();
  useEffect(() => {
    const verifyEmailFunc = async () => {
      try {
        const { data } = await verifyEmail({ variables: { email, token } });
        if (data?.verifyCustomerEmail?.accountError.length === 0) {
          localStorage.setItem("auth", localStorage.getItem("signupauth"));
          localStorage.removeItem("signupauth");
          setIsEmailVerified("verified");
          setTimeout(() => {
            navigate(`${onboardingPathUrl}`);
            window.location.reload();
          }, 1000);
        } else {
          setIsEmailVerified("failed");
        }
      } catch (error) {
        // console.log("error", error)
      }
    };

    verifyEmailFunc();
  }, []);

  return (
    <div>
      <h3 style={{ marginLeft: "14px" }}>Verifying your Email.</h3>
      {isEmailVerified === "" && (
        <p style={{ marginLeft: "14px" }}>Please Wait...</p>
      )}
      {isEmailVerified === "verified" && (
        <p style={{ marginLeft: "14px" }}>Your email is verified</p>
      )}
      {isEmailVerified === "failed" && (
        <p style={{ marginLeft: "14px" }}>Email Verification failed</p>
      )}
    </div>
  );
};

export default EmailVerification;
