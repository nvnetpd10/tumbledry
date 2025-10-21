import { fragmentUser } from "@saleor/fragments/auth";
import { accountErrorFragment } from "@saleor/fragments/errors";
import gql from "graphql-tag";

import { TypedMutation } from "../mutations";
import {
  RequestPasswordReset,
  RequestPasswordResetVariables
} from "./types/RequestPasswordReset";
import { SetPassword, SetPasswordVariables } from "./types/SetPassword";

export const tokenAuthMutation = gql`
  ${fragmentUser}
  mutation TokenAuth($email: String!, $password: String!) {
    tokenCreate(email: $email, password: $password) {
      errors: accountErrors {
        field
        message
      }
      refreshToken
      csrfToken
      token
      user {
        ...User
      }
    }
  }
`;

export const tokenAuthMutationWithOtp = gql`
  ${fragmentUser}
  mutation TokenAuthWithOtp($email: String!, $otp: String!) {
    createTokenOtpClient(email: $email, otp: $otp) {
      token
      refreshToken
      csrfToken
      user {
        ...User
      }
      errors: accountErrors {
        field
        message
      }
    }
  }
`;

export const tokenVerifyMutation = gql`
  ${fragmentUser}
  mutation VerifyToken($token: String!) {
    tokenVerify(token: $token) {
      payload
      user {
        ...User
      }
    }
  }
`;

export const tokenRefreshMutation = gql`
  ${fragmentUser}
  mutation RefreshToken($csrfToken: String, $refreshToken: String) {
    tokenRefresh(csrfToken: $csrfToken, refreshToken: $refreshToken) {
      token
      user {
        ...User
      }
    }
  }
`;

export const requestPasswordReset = gql`
  ${accountErrorFragment}
  mutation RequestPasswordReset($email: String!, $redirectUrl: String!) {
    requestPasswordReset(email: $email, redirectUrl: $redirectUrl) {
      errors: accountErrors {
        ...AccountErrorFragment
      }
    }
  }
`;
export const RequestPasswordResetMutation = TypedMutation<
  RequestPasswordReset,
  RequestPasswordResetVariables
>(requestPasswordReset);

export const setPassword = gql`
  ${accountErrorFragment}
  ${fragmentUser}
  mutation SetPassword($email: String!, $password: String!, $token: String!) {
    setPassword(email: $email, password: $password, token: $token) {
      errors: accountErrors {
        ...AccountErrorFragment
      }
      csrfToken
      refreshToken
      token
      user {
        ...User
      }
    }
  }
`;
export const SetPasswordMutation = TypedMutation<
  SetPassword,
  SetPasswordVariables
>(setPassword);

export const SignupMutation = gql`
  mutation ClientSignup($input: ClientSignUpInput!) {
    clientSignup(input: $input) {
      client {
        id
        storeUrl
        clientUuid
        clientFeatures
        fullyOnBoarded
      }
      user {
        id
        email
        firstName
        lastName
        externalUserId
        walletBalance
      }
      clientErrors {
        message
      }
    }
  }
`;

export const EmailVerificationMutation = gql`
  mutation VerifyCustomerEmail($email: String!, $token: String!) {
    verifyCustomerEmail(email: $email, token: $token) {
      msg
      accountError {
        message
      }
    }
  }
`;

export const VerifyEmailRequestMutation = gql`
  mutation RequestEmailVerification($email: String!, $redirectUrl: String!) {
    requestEmailVerification(email: $email, redirectUrl: $redirectUrl) {
      msg
      accountErrors {
        message
      }
    }
  }
`;
export const RequestOtpMutation = gql`
  mutation RequestOtpAdmin(
    $email: String!
    $password: String!
    $storeCode: String
  ) {
    requestOtpAdmin(email: $email, password: $password, client: $storeCode) {
      message
      accountErrors {
        field
        message
      }
    }
  }
`;
