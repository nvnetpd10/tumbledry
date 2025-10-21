/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { IntervalSchedulePeriod } from "./../../types/globalTypes";

// ====================================================
// GraphQL fragment: PeriodicTaskDetailsFragment
// ====================================================

export interface PeriodicTaskDetailsFragment_interval {
  __typename: "IntervalScheduleType";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Number of interval periods to wait before running the task again
   */
  every: number;
  /**
   * The type of period between task runs (Example: days)
   */
  period: IntervalSchedulePeriod;
}

export interface PeriodicTaskDetailsFragment_crontab {
  __typename: "CrontabScheduleType";
  /**
   * Cron Minutes to Run. Use "*" for "all". (Example: "0,30")
   */
  minute: string;
  /**
   * Cron Hours to Run. Use "*" for "all". (Example: "8,20")
   */
  hour: string;
  /**
   * Cron Days Of The Week to Run. Use "*" for "all". (Example: "0,5")
   */
  dayOfWeek: string;
  /**
   * Cron Days Of The Month to Run. Use "*" for "all". (Example: "1,15")
   */
  dayOfMonth: string;
  /**
   * Cron Months Of The Year to Run. Use "*" for "all". (Example: "0,6")
   */
  monthOfYear: string;
}

export interface PeriodicTaskDetailsFragment {
  __typename: "PeriodicTaskType";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Short Description For This Task
   */
  name: string;
  /**
   * The Name of the Celery Task that Should be Run.  (Example: "proj.tasks.import_contacts")
   */
  task: string;
  /**
   * Running count of how many times the schedule has triggered the task
   */
  totalRunCount: number;
  /**
   * Set to False to disable the schedule
   */
  enabled: boolean;
  /**
   * JSON encoded keyword arguments (Example: {"argument": "value"})
   */
  kwargs: string;
  /**
   * JSON encoded positional arguments (Example: ["arg1", "arg2"])
   */
  args: string;
  /**
   * Detailed description about the details of this Periodic Task
   */
  description: string;
  /**
   * Interval Schedule to run the task on.  Set only one schedule type, leave the others null.
   */
  interval: PeriodicTaskDetailsFragment_interval | null;
  /**
   * Crontab Schedule to run the task on.  Set only one schedule type, leave the others null.
   */
  crontab: PeriodicTaskDetailsFragment_crontab | null;
  /**
   * Datetime that the schedule last triggered the task to run. Reset to None if enabled is set to False.
   */
  lastRunAt: any | null;
}
