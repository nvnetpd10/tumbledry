/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { RunnerAttendanceFilterInput, RunnerAttendanceAttendance } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: runnerAttendances
// ====================================================

export interface runnerAttendances_runnerAttendances_edges_node_runner_client {
  __typename: "Client";
  clientCode: string | null;
}

export interface runnerAttendances_runnerAttendances_edges_node_runner {
  __typename: "User";
  firstName: string;
  /**
   * The ID of the object.
   */
  id: string;
  client: runnerAttendances_runnerAttendances_edges_node_runner_client | null;
}

export interface runnerAttendances_runnerAttendances_edges_node {
  __typename: "RunnerAttendanceType";
  /**
   * The ID of the object.
   */
  id: string;
  attendance: RunnerAttendanceAttendance;
  date: any;
  runner: runnerAttendances_runnerAttendances_edges_node_runner;
  /**
   * MTD Percentage
   */
  MTD: number | null;
}

export interface runnerAttendances_runnerAttendances_edges {
  __typename: "RunnerAttendanceTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: runnerAttendances_runnerAttendances_edges_node | null;
}

export interface runnerAttendances_runnerAttendances {
  __typename: "RunnerAttendanceTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (runnerAttendances_runnerAttendances_edges | null)[];
}

export interface runnerAttendances {
  /**
   * List of all runner attendances
   */
  runnerAttendances: runnerAttendances_runnerAttendances | null;
}

export interface runnerAttendancesVariables {
  first?: number | null;
  filter?: RunnerAttendanceFilterInput | null;
}
