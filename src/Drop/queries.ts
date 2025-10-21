import gql from "graphql-tag";
import makeQuery from "@saleor/hooks/makeQuery";
import {
  holidayDeclaredList_holidayDeclaredList,
  holidayDeclaredListVariables
} from "./types/holidayDeclaredList";
import {
  runnerAttendance_runnerCreateAttendance,
  runnerAttendanceVariables
} from "./types/runnerAttendance";
import {
  runnerAttendances_runnerAttendances,
  runnerAttendancesVariables
} from "./types/runnerAttendances";
import { allrunners_runners, allrunnersVariables } from "./types/allrunners";

const allrunners = gql`
  query allrunners($storeId: ID!, $attendanceCount: Int, $locationCount: Int) {
    runners(storeId: $storeId) {
      errors
      runnerId
      fullName
      phone
      email
      storeCode
      joinedAt
      attendance(last: $attendanceCount) {
        edges {
          node {
            id
            attendance
          }
        }
      }
      location(last: $locationCount) {
        edges {
          node {
            id
            latitude
            longitude
            timestamp
          }
        }
      }

      pickupMtd
      dropoffMtd
      soldPackage {
        monthTillDate
        monthTillDateAmount
      }
      address {
        streetAddress1
        city
        postalCode
        countryArea
        phone
        country {
          code
        }
      }
      storeCode
    }
  }
`;
export const useAllRunners = makeQuery<allrunners_runners, allrunnersVariables>(
  allrunners
);

const runnerAttendances = gql`
  query runnerAttendances($first: Int,$storeId: ID, $filter: RunnerAttendanceFilterInput) {
    runnerAttendances(first: $first,storeId: $storeId, filter: $filter) {
      edges {
        node {
          id
          attendance
          date
          runner {
            firstName
            id
            client {
              clientCode
            }
          }
          MTD
        }
      }
    }
  }
`;
export const useRunnerAttendances = makeQuery<
  runnerAttendances_runnerAttendances,
  runnerAttendancesVariables
>(runnerAttendances);

const runnnerAttendance = gql`
  query runnerAttendance(
    $first: Int
    $storeId: ID!
    $runnerId: ID!
    $attendanceFilter: RunnerAttendanceFilterInput
  ) {
    runner(storeId: $storeId, runnerId: $runnerId) {
      errors
      userId
      fullName
      attendance(first: $first, filter: $attendanceFilter) {
        edges {
          node {
            id
            date
            MTD
            attendance
          }
        }
      }
      joinedAt
    }
  }
`;
export const useRunnerAttendance = makeQuery<
  runnerAttendance_runnerCreateAttendance,
  runnerAttendanceVariables
>(runnnerAttendance);

const holidayDeclaredList = gql`
  query holidayDeclaredList(
    $first: Int
    $client: ID
    $filter: HolidayFilterInput
  ) {
    holidayDeclaredList(first: $first, filter: $filter, client: $client) {
      edges {
        node {
          id
          fromDate
          toDate
          reason
        }
      }
    }
  }
`;
export const useHolidayDeclaredList = makeQuery<
  holidayDeclaredList_holidayDeclaredList,
  holidayDeclaredListVariables
>(holidayDeclaredList);

const storeRunnerMetrics = gql`
  query storeRunnerMetrics($storeId: ID, $dateRange: DateRangeInput) {
    storeRunnerMetrics(storeId: $storeId, dateRange: $dateRange) {
      month
      year
      storeMtd
      dateWiseAttendance {
        date
        presentCount
        halfDayCount
        absentCount
        totalRunnerCount
      }
    }
  }
`;

export const useStoreRunnerMetrics = makeQuery<any, any>(storeRunnerMetrics);
