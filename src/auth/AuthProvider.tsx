import { IMessageContext } from "@saleor/components/messages";
import { DEMO_MODE } from "@saleor/config";
import { User } from "@saleor/fragments/types/User";
import useNotifier from "@saleor/hooks/useNotifier";
import { getMutationStatus, setLocalItem } from "@saleor/misc";
import {
  isSupported as isCredentialsManagementAPISupported,
  login as loginWithCredentialsManagementAPI,
  saveCredentials
} from "@saleor/utils/credentialsManagement";
import ApolloClient from "apollo-client";
import React, { useContext, useEffect, useRef, useState } from "react";
import { useApolloClient, useMutation } from "react-apollo";
import { IntlShape, useIntl } from "react-intl";

import { UserContext } from "./";
import {
  RequestOtpMutation,
  tokenAuthMutation,
  tokenAuthMutationWithOtp,
  tokenRefreshMutation,
  tokenVerifyMutation
} from "./mutations";
import { RefreshToken, RefreshTokenVariables } from "./types/RefreshToken";
import {
  TokenAuth,
  TokenAuthOtpVariables,
  TokenAuthVariables,
  TokenAuthWithOtp
} from "./types/TokenAuth";
import { VerifyToken, VerifyTokenVariables } from "./types/VerifyToken";
import {
  displayDemoMessage,
  getTokens,
  removeTokens,
  setAuthToken,
  setTokens,
  STORE_KEY
} from "./utils";

const persistToken = true;

export function useAuthProvider(
  intl: IntlShape,
  notify: IMessageContext,
  apolloClient: ApolloClient<any>
) {
  const [userContext, setUserContext] = useState<undefined | User>(undefined);
  const autologinPromise = useRef<Promise<any>>();
  const refreshPromise = useRef<Promise<boolean>>();

  const logout = () => {
    setUserContext(undefined);
    if (isCredentialsManagementAPISupported) {
      navigator.credentials.preventSilentAccess();
    }

    removeTokens();
    localStorage.removeItem("isCustomerCare");
    localStorage.removeItem(STORE_KEY);
  };

  const [tokenAuth, tokenAuthResult] = useMutation<
    TokenAuth,
    TokenAuthVariables
  >(tokenAuthMutation, {
    client: apolloClient,
    onCompleted: result => {
      const errors = result?.tokenCreate?.errors;
      if (errors?.length > 0) {
        localStorage.removeItem("isCustomerCare");
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "login error",
            id: "login_error"
          })
        });
        logout();
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Login Successful",
            description: "login success",
            id: "login_success"
          })
        });
      }
      const user = result.tokenCreate.user;
      const permissionGroup = user.permissionGroups;
      localStorage.setItem("isCustomerCare", JSON.stringify(permissionGroup));
      // FIXME: Now we set state also when auth fails and returned user is
      // `null`, because the LoginView uses this `null` to display error.
      if (user) {
        setTokens(
          result.tokenCreate.token,
          result.tokenCreate.refreshToken,
          result.tokenCreate.csrfToken,
          persistToken
        );
      }
      setUserContext(user);
    },
    onError: logout
  });

  const [tokenAuthWithOtp, tokenAuthWithOtpResult] = useMutation<
    TokenAuthWithOtp,
    TokenAuthOtpVariables
  >(tokenAuthMutationWithOtp, {
    client: apolloClient,
    onCompleted: result => {
      const errors = result?.createTokenOtpClient?.errors;
      if (errors?.length > 0) {
        localStorage.removeItem("isCustomerCare");
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "login error",
            id: "login_error"
          })
        });
        logout();
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Login Successful",
            description: "login success",
            id: "login_success"
          })
        });
      }

      const user = result?.createTokenOtpClient?.user;
      const permissionGroup = user.permissionGroups;
      localStorage.setItem("isCustomerCare", JSON.stringify(permissionGroup));
      // FIXME: Now we set state also when auth fails and returned user is
      // `null`, because the LoginView uses this `null` to display error.
      if (user) {
        setTokens(
          result.createTokenOtpClient.token,
          result.createTokenOtpClient.refreshToken,
          result.createTokenOtpClient.csrfToken,
          persistToken
        );
      }
      setUserContext(user);
    },
    onError: logout
  });

  const [tokenRefresh] = useMutation<RefreshToken, RefreshTokenVariables>(
    tokenRefreshMutation,
    {
      client: apolloClient,
      onError: logout
    }
  );
  const [tokenVerify, tokenVerifyResult] = useMutation<
    VerifyToken,
    VerifyTokenVariables
  >(tokenVerifyMutation, {
    client: apolloClient,
    onCompleted: result => {
      if (result.tokenVerify === null) {
        logout();
      } else if (result.tokenVerify?.user === null) {
        refreshToken();
      } else {
        const user = result.tokenVerify?.user;
        const permissionGroup = user?.permissionGroups;
        localStorage.setItem("isCustomerCare", JSON.stringify(permissionGroup));
        if (!!user) {
          setUserContext(user);
        }
      }
    },
    onError: logout
  });
  const tokenAuthOpts = {
    ...tokenAuthResult,
    status: getMutationStatus(tokenAuthResult)
  };
  const tokenVerifyOpts = {
    ...tokenVerifyResult,
    status: getMutationStatus(tokenVerifyResult)
  };

  const onLogin = () => {
    if (DEMO_MODE) {
      displayDemoMessage(intl, notify);
    }
  };

  useEffect(() => {
    const token = getTokens().auth;
    if (!!token && !userContext) {
      autologinPromise.current = tokenVerify({ variables: { token } });
    }
    //  else {
    //   autologinPromise.current = loginWithCredentialsManagementAPI(sendOtp);
    // }
  }, []);

  const login = async (email: string, password: string) => {
    const result = await tokenAuth({ variables: { email, password } });

    if (result && !result?.data?.tokenCreate?.errors?.length) {
      if (!!onLogin) {
        onLogin();
      }
      saveCredentials(result?.data?.tokenCreate?.user, password);

      return result?.data?.tokenCreate?.user;
    }

    return null;
  };

  const loginWithOtp = async (email: string, otp: string, password: string) => {
    const result = await tokenAuthWithOtp({ variables: { email, otp } });

    if (result && !result?.data?.createTokenOtpClient?.errors?.length) {
      if (!!onLogin) {
        onLogin();
      }
      saveCredentials(result?.data?.createTokenOtpClient?.user, password);

      return result?.data?.createTokenOtpClient?.user;
    }

    return null;
  };

  const loginByToken = (
    auth: string,
    refresh: string,
    csrf: string,
    user: User
  ) => {
    setUserContext(user);
    setTokens(auth, refresh, csrf, persistToken);
  };

  const sendOtp = async (
    email: string,
    password: string,
    storeCode?: string
  ) => {
    try {
      const otpResult = await requestOtpAdmin({
        variables: { email, password, storeCode }
      });

      if (otpResult?.data?.requestOtpAdmin?.accountErrors?.length > 0) {
        return otpResult?.data?.requestOtpAdmin; // Return null if an error occurs
      }
      return otpResult;
    } catch (error) {
      notify({
        status: "error",
        text: "Something went wrong. Please try again."
      });
      return null;
    }
  };

  const refreshToken = (): Promise<boolean> => {
    if (!!refreshPromise.current) {
      return refreshPromise.current;
    }

    return new Promise(resolve => {
      const csrfToken = getTokens().csrf;
      const refreshToken = getTokens().refresh;

      return tokenRefresh({ variables: { csrfToken, refreshToken } }).then(
        refreshData => {
          const user = refreshData.data.tokenRefresh?.user;
          if (!!refreshData.data.tokenRefresh?.token) {
            setAuthToken(refreshData.data.tokenRefresh.token, persistToken);
            if (!!user) {
              setUserContext(user);
            }
            return resolve(true);
          }

          return resolve(false);
        }
      );
    });
  };

  const [requestOtpAdmin, requestOtpResult] = useMutation<
    {
      requestOtpAdmin: {
        message: string;
        accountErrors: Array<{ field: string; message: string }>;
      };
    },
    { email: string; password: string; storeCode?: string }
  >(RequestOtpMutation, {
    client: apolloClient,
    onCompleted: result => {
      const errors = result?.requestOtpAdmin?.accountErrors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "OTP request error",
            id: "otp_request_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage:
              result?.requestOtpAdmin?.message || "OTP Sent Successfully",
            description: "OTP request success",
            id: "otp_request_success"
          })
        });
      }
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Something went wrong while requesting OTP",
          description: "OTP request error",
          id: "otp_request_error_generic"
        })
      });
    }
  });

  return {
    autologinPromise,
    login,
    loginWithOtp,
    loginByToken,
    sendOtp,
    logout,
    refreshToken,
    tokenAuthOpts,
    tokenVerifyOpts,
    userContext
  };
}

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const apolloClient = useApolloClient();
  const intl = useIntl();
  const notify = useNotifier();
  const [store, setStore] = useState<{
    clientCode: string;
    clientName: string;
    id: string;
  } | null>(null);

  const updateStore = (client: {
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
  }) => {
    const selectedStore = {
      clientCode: client.clientCode,
      clientName: client.clientName,
      id: client.id,
      storeAddress: client?.storeAddress || {},
      tsm: client?.tsm
    };
    setStore(selectedStore);
    setLocalItem(
      STORE_KEY,
      JSON.stringify({
        clientCode: client.clientCode,
        clientName: client.clientName,
        id: client.id
      })
    );
  };

  const {
    login,
    loginByToken,
    loginWithOtp,
    logout,
    tokenAuthOpts,
    refreshToken,
    tokenVerifyOpts,
    userContext,
    sendOtp
  } = useAuthProvider(intl, notify, apolloClient);

  return (
    <UserContext.Provider
      value={{
        login,
        loginWithOtp,
        sendOtp,
        updateStore,
        loginByToken,
        logout,
        tokenAuthLoading: tokenAuthOpts.loading,
        tokenRefresh: refreshToken,
        tokenVerifyLoading: tokenVerifyOpts.loading,
        user: userContext,
        store: (userContext?.client?.id && userContext?.client) || store
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useAuth = () => {
  const user = useContext(UserContext);
  const isAuthenticated = !!user.user;

  return {
    hasToken: !!getTokens(),
    isAuthenticated,
    tokenAuthLoading: user.tokenAuthLoading,
    tokenVerifyLoading: user.tokenVerifyLoading,
    user: user.user
  };
};

export default AuthProvider;
