import { stringify as stringifyQs } from "qs";

export const passwordResetPath = "/reset-password/";
export const passwordResetUrl = passwordResetPath;

export const passwordResetSuccessPath = "/reset-password/success/";
export const passwordResetSuccessUrl = passwordResetSuccessPath;
export const signupPath = "/signup";
export const signupPathUrl = signupPath;
export const verifyEmailPath = "/email-verification";
export const verifyEmailPathUrl = verifyEmailPath;
export const onboardingPath = "/onboarding";
export const onboardingPathUrl = onboardingPath;

export const newPasswordPath = "/new-password/";
export interface NewPasswordUrlQueryParams {
  email: string;
  token: string;
}
export const newPasswordUrl = (params?: NewPasswordUrlQueryParams) =>
  newPasswordPath + "?" + stringifyQs(params);
