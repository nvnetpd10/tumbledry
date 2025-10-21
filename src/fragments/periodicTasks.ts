import gql from "graphql-tag";
export const periodicTaskFragment = gql`
  fragment PeriodicTaskFragment on PeriodicTaskType {
    id
    name
    task
    totalRunCount
  }
`;

export const periodicTaskDetailsFragment = gql`
  ${periodicTaskFragment}
  fragment PeriodicTaskDetailsFragment on PeriodicTaskType {
    ...PeriodicTaskFragment
    enabled
    kwargs
    args
    description
    interval {
      id
      every
      period
    }
    crontab {
      minute
      hour
      dayOfWeek
      dayOfMonth
      monthOfYear
    }
    lastRunAt
  }
`;
