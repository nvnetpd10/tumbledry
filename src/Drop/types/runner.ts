/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { RunnerAttendanceFilterInput, RunnerAttendanceAttendance } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: runner
// ====================================================

export interface runner_runner_attendance_edges_node {
  __typename: "RunnerAttendanceType";
  /**
   * The ID of the object.
   */
  id: string;
  date: any;
  /**
   * MTD Percentage
   */
  MTD: number | null;
  attendance: RunnerAttendanceAttendance;
}

export interface runner_runner_attendance_edges {
  __typename: "RunnerAttendanceTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: runner_runner_attendance_edges_node | null;
}

export interface runner_runner_attendance {
  __typename: "RunnerAttendanceTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (runner_runner_attendance_edges | null)[];
}

export interface runner_runner {
  __typename: "RunnerType";
  /**
   * Error message if any
   */
  errors: string | null;
  /**
   * Runner User ID
   */
  userId: string | null;
  /**
   * Runner First Name
   */
  fullName: string | null;
  /**
   * List of all runner attendances
   */
  attendance: runner_runner_attendance | null;
  /**
   * Runner Joined Date
   */
  joinedAt: any | null;
}

export interface runner {
  /**
   * Look up a runner by store ID and user ID.
   */
  runner: runner_runner | null;
}

export interface runnerVariables {
  first?: number | null;
  storeId: string;
  runnerId: string;
  attendanceFilter?: RunnerAttendanceFilterInput | null;
}
