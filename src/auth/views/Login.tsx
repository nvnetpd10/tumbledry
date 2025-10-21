// import { Typography } from "@material-ui/core";
import useNavigator from "@saleor/hooks/useNavigator";
import useUser from "@saleor/hooks/useUser";
import React from "react";
import LoginPage from "../components/LoginPage";
import { passwordResetUrl } from "../urls";

const LoginView: React.FC = () => {
  const navigate = useNavigator();
  const { user } = useUser();

  

  return (
    <>
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <LoginPage
          error={user === null}
          onPasswordRecovery={() => navigate(passwordResetUrl)}
         
        />
      </div>
      <div
        style={{
          bottom: 10,
          position: "absolute",
          right: 10
        }}
      >
      </div>
    </>
  );
};
LoginView.displayName = "LoginView";
export default LoginView;
