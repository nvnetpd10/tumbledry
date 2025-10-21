import { User } from "@saleor/fragments/types/User";
import React from "react";
import { Route, Switch } from "react-router-dom";

import Layout from "./components/Layout";
import {
  newPasswordPath,
  passwordResetPath,
  passwordResetSuccessPath,
  signupPathUrl,
  verifyEmailPathUrl
} from "./urls";
import EmailVerificationView from "./views/EmailVerification";
import LoginView from "./views/Login";
import NewPassword from "./views/NewPassword";
import ResetPassword from "./views/ResetPassword";
import ResetPasswordSuccess from "./views/ResetPasswordSuccess";
import SignupView from "./views/Signup";

interface UserContext {
  login: (username: string, password: string) => void;
  loginWithOtp: (email: string, otp: string, password: string) => void;
  sendOtp: (username: string, password: string, storeCode?: string) => void;
  loginByToken: (
    auth: string,
    refresh: string,
    csrf: string,
    user: User
  ) => void;
  logout: () => void;
  tokenAuthLoading: boolean;
  tokenRefresh: () => Promise<boolean>;
  tokenVerifyLoading: boolean;
  user?: User;
  store?: {
    clientCode: string;
    clientName: string;
    id: string;
    storeAddress?: {
      city: string;
      postalCode: string;
      countryArea: string;
    };
  };
  updateStore?: (client: {
    clientCode: string;
    clientName: string;
    id: string;
    storeAddress?: {
      city: string;
      postalCode: string;
      countryArea: string;
    };
    tsm?: {
      id: string;
      firstName: string;
      lastName: string;
      phone: string;
      email: string;
      avatar: {
        url: string;
        alt: string;
      };
    };
  }) => void;
}

export const UserContext = React.createContext<UserContext>({
  login: undefined,
  sendOtp: undefined,
  loginByToken: undefined,
  logout: undefined,
  tokenAuthLoading: false,
  tokenRefresh: undefined,
  tokenVerifyLoading: false,
  loginWithOtp: undefined,
  store: undefined,
  updateStore: undefined
});

const AuthRouter: React.FC = () => (
  <Layout>
    <Switch>
      <Route path={passwordResetSuccessPath} component={ResetPasswordSuccess} />
      <Route path={passwordResetPath} component={ResetPassword} />
      <Route path={newPasswordPath} component={NewPassword} />
      <Route path={signupPathUrl} component={SignupView} />
      <Route path={verifyEmailPathUrl} component={EmailVerificationView} />
      <Route component={LoginView} />
    </Switch>
  </Layout>
);

AuthRouter.displayName = "AuthRouter";
export default AuthRouter;

export * from "./utils";
