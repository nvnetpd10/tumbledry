import gql from "graphql-tag";
import { TypedMutation } from "../../mutations";
import makeMutation from "@saleor/hooks/makeMutation";

export const farzionetokenCreate = gql`
mutation farzioneTokenCreate($email: String!, $client: Int){
  farzioneTokenCreate(email: $email, client: $client){
    token
    accountErrors{
      code
      message
      field
    }
  }
}
`;
export const useRequestFarzioneTokenCreate = makeMutation(farzionetokenCreate);

