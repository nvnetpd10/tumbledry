/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { RunnerAttendanceInput, RunnerAttendanceAttendance } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: runnerAttendance
// ====================================================

export interface runnerAttendance_runnerCreateAttendance_runnerAttendance_runner {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
}

export interface runnerAttendance_runnerCreateAttendance_runnerAttendance {
  __typename: "RunnerAttendanceType";
  /**
   * The ID of the object.
   */
  id: string;
  runner: runnerAttendance_runnerCreateAttendance_runnerAttendance_runner;
  attendance: RunnerAttendanceAttendance;
  date: any;
}

export interface runnerAttendance_runnerCreateAttendance_runnerErrors {
  __typename: "RunnerError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface runnerAttendance_runnerCreateAttendance {
  __typename: "RunnerAttendanceCreate";
  runnerAttendance: runnerAttendance_runnerCreateAttendance_runnerAttendance | null;
  runnerErrors: runnerAttendance_runnerCreateAttendance_runnerErrors[];
}

export interface runnerAttendance {
  /**
   * Create a Runner Attendance
   */
  runnerCreateAttendance: runnerAttendance_runnerCreateAttendance | null;
}

export interface runnerAttendanceVariables {
  input: RunnerAttendanceInput;
}
