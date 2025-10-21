import gql from "graphql-tag";
import { CustomerWallet,CustomerWalletVariables } from "../../customers/types/CustomerWallet";
import makeQuery from "../../hooks/makeQuery";
import {
  StoreCreditWallet,
  StoreCreditWalletVariables
} from "./types/StoreCreditWallet";

const storecreditWallet = gql`
query walletLogs($after: String, $before: String, $first: Int, $last: Int,$filter: WalletlogfilterInput){
  walletLogs(after: $after, before: $before, first: $first, last: $last,filter: $filter){
    totalCount
    edges{
      node{
        id
        amount
        source
        client{
          id
          clientName
        }
        created
        reason
        type
        wallet{
          amount
          user{
            id
            email
            firstName
            lastName
            email
          }
        }
      }
    }
    pageInfo{
      startCursor
      endCursor
      hasNextPage
      hasPreviousPage
    }
  }
}
`
  ;
export const useStoreCreditWallet = makeQuery<StoreCreditWallet, StoreCreditWalletVariables>(storecreditWallet);
