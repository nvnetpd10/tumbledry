/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: PeriodicTaskFragment
// ====================================================

export interface PeriodicTaskFragment {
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
}
