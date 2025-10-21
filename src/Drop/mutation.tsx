import gql from "graphql-tag";
import makeMutation from "@saleor/hooks/makeMutation";

const runnerCreate = gql`
  mutation runnerCreate($input: RunnerInput!) {
    runnerCreate(input: $input) {
      runner {
        success
        errors
        runnerId
        fullName
        email
        storeCode
        joinedAt
        phone
      }
      runnerErrors {
        message
        field
      }
    }
  }
`;

const runnerAttendance = gql`
  mutation runnerAttendance($input: RunnerAttendanceInput!) {
    runnerCreateAttendance(input: $input) {
      runnerAttendance {
        id
        runner {
          id
          email
          firstName
        }
        attendance
        date
      }
      runnerErrors {
        message
      }
    }
  }
`;

const runnerUpdate = gql`
  mutation runnerUpdate($id: ID!, $input: RunnerInput!, $otp: String) {
    runnerUpdate(id: $id, input: $input, otp: $otp) {
      runner {
        success
        errors
        runnerId
        fullName
        email
        storeCode
        joinedAt
        phone
      }
      runnerErrors {
        message
        field
      }
    }
  }
`;

const runnerCreateOtpValidation = gql`
  mutation runnercreateOTPvalidation($runnerId: ID!, $otp: String! ){
    runnerCreationOtpValidation(id: $runnerId, otp: $otp){
      runnerErrors {
        message
        field
      }
      runner {
        runnerId
      }
    }
  }
`;

const runnerUpdateOtpRequest = gql`
  mutation RunnerCrudOTPRequest($id: ID!, $clientId: ID) {
    runnerCrudOtpRequest(id: $id, clientId: $clientId) {
      message
      maskedPhone
      runnerErrors {
        message
        code
      }
    }
  }
`;

export const useRunnerCreate = makeMutation<any, any>(runnerCreate);
export const useRunnerAttendance = makeMutation<any, any>(runnerAttendance);
export const useRunnerUpdate = makeMutation<any, any>(runnerUpdate);
export const useRunnerCreateOtpValidation = makeMutation<any, any>(runnerCreateOtpValidation);
export const useRunnerUpdateOtpRequest = makeMutation<any, any>(runnerUpdateOtpRequest);
