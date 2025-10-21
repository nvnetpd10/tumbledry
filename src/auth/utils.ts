import { IMessageContext } from "@saleor/components/messages";
import { UseNotifierResult } from "@saleor/hooks/useNotifier";
import { commonMessages } from "@saleor/intl";
import { ApolloError } from "apollo-client";
import { IntlShape } from "react-intl";

import { isJwtError, isTokenExpired } from "./errors";

export enum TOKEN_STORAGE_KEY {
  AUTH = "auth",
  CSRF = "csrf",
  REFRESH = "refresh"
}

export const STORE_KEY = "store";

export const getTokens = () => ({
  auth:
    localStorage.getItem(TOKEN_STORAGE_KEY.AUTH) ||
    sessionStorage.getItem(TOKEN_STORAGE_KEY.AUTH),
  refresh:
    localStorage.getItem(TOKEN_STORAGE_KEY.REFRESH) ||
    sessionStorage.getItem(TOKEN_STORAGE_KEY.REFRESH),
  csrf:
    localStorage.getItem(TOKEN_STORAGE_KEY.CSRF) ||
    sessionStorage.getItem(TOKEN_STORAGE_KEY.CSRF)
});

export const setTokens = (
  auth: string,
  refersh: string,
  csrf: string,
  persist: boolean
) => {
  if (persist) {
    localStorage.setItem(TOKEN_STORAGE_KEY.AUTH, auth);
    localStorage.setItem(TOKEN_STORAGE_KEY.CSRF, csrf);
    localStorage.setItem(TOKEN_STORAGE_KEY.REFRESH, refersh);
  } else {
    sessionStorage.setItem(TOKEN_STORAGE_KEY.AUTH, auth);
    sessionStorage.setItem(TOKEN_STORAGE_KEY.CSRF, csrf);
    sessionStorage.setItem(TOKEN_STORAGE_KEY.REFRESH, refersh);
  }
};

export const setAuthToken = (auth: string, persist: boolean) => {
  if (persist) {
    localStorage.setItem(TOKEN_STORAGE_KEY.AUTH, auth);
  } else {
    sessionStorage.setItem(TOKEN_STORAGE_KEY.AUTH, auth);
  }
};

export const removeTokens = () => {
  localStorage.removeItem(TOKEN_STORAGE_KEY.AUTH);
  sessionStorage.removeItem(TOKEN_STORAGE_KEY.AUTH);
};

export const displayDemoMessage = (
  intl: IntlShape,
  notify: UseNotifierResult
) => {
  notify({
    text: intl.formatMessage(commonMessages.demo)
  });
};

export async function handleQueryAuthError(
  error: ApolloError,
  notify: IMessageContext,
  tokenRefresh: () => Promise<boolean>,
  logout: () => void,
  intl: IntlShape
) {
  if (error.graphQLErrors.some(isJwtError)) {
    if (error.graphQLErrors.every(isTokenExpired)) {
      const success = await tokenRefresh();

      if (!success) {
        logout();
        notify({
          status: "error",
          text: intl.formatMessage(commonMessages.sessionExpired)
        });
      }
    } else {
      logout();
      notify({
        status: "error",
        text: intl.formatMessage(commonMessages.somethingWentWrong)
      });
    }
  } else if (
    !error.graphQLErrors.every(
      err => err.extensions?.exception?.code === "PermissionDenied"
    )
  ) {
    notify({
      status: "error",
      text: intl.formatMessage(commonMessages.somethingWentWrong)
    });
  }
}

export function parseJwt(token: string) {
  try {
    const base64Url = token?.split(".")?.[1];
    const base64 = base64Url?.replace(/-/g, "+")?.replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        ?.split("")
        ?.map(function(c) {
          return "%" + ("00" + c?.charCodeAt(0)?.toString(16))?.slice(-2);
        })
        ?.join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return {};
  }
}

export function base64Decode(value: string): string {
  try {
    return atob(value);
  } catch {
    return value;
  }
}

export const extractDateFromTimeStamp = (value: string | undefined) => {
  if (value) {
    const date = new Date(value).toISOString().split("T")[0];
    return date;
  }
  return value;
};

export const extractTimeFromTimeStamp = (value: string | undefined) => {
  if (value) {
    const time = value.split("T")[1].split(".")[0];
    return time;
  }
  return value;
};

export const convertTo12HourFormat = (time: string) => {
  if (time) {
    const [hour, minute] = time.split(":").map(Number);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minute.toString().padStart(2, "0")} ${ampm}`;
  }
  return time;
};
