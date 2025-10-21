import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

export const orderBulkStatusUpdate = gql` 
  mutation OrderBulkStatusUpdate($ids: [ID]!, $status: OrderStatusFilter!) {
    orderBulkStatusUpdate(ids: $ids, status: $status){
      count
      orderErrors {
        message
        field
        code
      }
    }
  }`;

export const useOrderBulkStatusUpdate = makeMutation(orderBulkStatusUpdate)

const orderCancel = gql `
  mutation OrderCancel($id: ID!, $reason: String){
    orderCancel(id: $id,reason: $reason){
      order{
        id
        created
        status
      }
      orderErrors{
        message
        code
      }
    }
  }
`;

export const useOrderCancel = makeMutation(orderCancel);

export const orderLineBulkStatusUpdate = gql `
  mutation OrderLineBulkStatusUpdate($ids: [ID]!, $status: OrderLineStatusEnum!, $reason: String){
    orderLineBulkStatusUpdate(ids: $ids, status: $status, reason: $reason){
        count
        orderErrors{
          message
          field
          code
        }
    }
}`;

export const useOrderLineBulkStatusUpdate = makeMutation(orderLineBulkStatusUpdate);
