/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { RunnerAttendanceAttendance } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: allrunners
// ====================================================

export interface allrunners_runners_attendance_edges_node {
  __typename: "RunnerAttendanceType";
  /**
   * The ID of the object.
   */
  id: string;
  attendance: RunnerAttendanceAttendance;
}

export interface allrunners_runners_attendance_edges {
  __typename: "RunnerAttendanceTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: allrunners_runners_attendance_edges_node | null;
}

export interface allrunners_runners_attendance {
  __typename: "RunnerAttendanceTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (allrunners_runners_attendance_edges | null)[];
}

export interface allrunners_runners_location_edges_node {
  __typename: "RunnerLocationType";
  /**
   * The ID of the object.
   */
  id: string;
  latitude: number;
  longitude: number;
  timestamp: any;
}

export interface allrunners_runners_location_edges {
  __typename: "RunnerLocationTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: allrunners_runners_location_edges_node | null;
}

export interface allrunners_runners_location {
  __typename: "RunnerLocationTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (allrunners_runners_location_edges | null)[];
}

export interface allrunners_runners_address {
  __typename: "Address";
  city: string;
}

export interface allrunners_runners {
  __typename: "RunnerType";
  /**
   * Runner User ID
   */
  userId: string | null;
  /**
   * Runner First Name
   */
  fullName: string | null;
  /**
   * Runner Email
   */
  email: string | null;
  /**
   * List of all runner attendances
   */
  attendance: allrunners_runners_attendance | null;
  /**
   * List of all runner locations
   */
  location: allrunners_runners_location | null;
  /**
   * Pickup MTD Count
   */
  pickupMtd: number | null;
  /**
   * Dropoff MTD Count
   */
  dropoffMtd: number | null;
  /**
   * Runner Address
   */
  address: allrunners_runners_address | null;
  /**
   * Runner Client
   */
  storeCode: string | null;
}

export interface allrunners {
  /**
   * List of all runners for a store
   */
  runners: (allrunners_runners | null)[] | null;
}

export interface allrunnersVariables {
  storeId: string;
  attendanceCount?: number | null;
  locationCount?: number | null;
}
