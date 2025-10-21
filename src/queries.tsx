import makeQuery from "@saleor/hooks/makeQuery";
import { ApolloQueryResult } from "apollo-client";
import { DocumentNode } from "graphql";
import gql from "graphql-tag";
import React from "react";
import { Query, QueryResult } from "react-apollo";
import { useIntl } from "react-intl";

import { handleQueryAuthError } from "./auth";
import useAppState from "./hooks/useAppState";
import useNotifier from "./hooks/useNotifier";
import useUser from "./hooks/useUser";
import { RequireAtLeastOne } from "./misc";
import {
  OrdersDetailList,
  OrdersDetailListVariables
} from "./types/OrdersDetailList";

export interface LoadMore<TData, TVariables> {
  loadMore: (
    mergeFunc: (prev: TData, next: TData) => TData,
    extraVariables: Partial<TVariables>
  ) => Promise<ApolloQueryResult<TData>>;
}

export type TypedQueryResult<TData, TVariables> = QueryResult<
  TData,
  TVariables
> &
  LoadMore<TData, TVariables>;

export interface TypedQueryInnerProps<TData, TVariables> {
  children: (result: TypedQueryResult<TData, TVariables>) => React.ReactNode;
  displayLoader?: boolean;
  skip?: boolean;
  variables?: TVariables;
}

interface QueryProgressProps {
  loading: boolean;
  onLoading: () => void;
  onCompleted: () => void;
}

class QueryProgress extends React.Component<QueryProgressProps, {}> {
  componentDidMount() {
    const { loading, onLoading } = this.props;
    if (loading) {
      onLoading();
    }
  }

  componentDidUpdate(prevProps) {
    const { loading, onLoading, onCompleted } = this.props;
    if (prevProps.loading !== loading) {
      if (loading) {
        onLoading();
      } else {
        onCompleted();
      }
    }
  }

  render() {
    return this.props.children;
  }
}

// For some reason Query returns () => Element instead of () => ReactNode
export function TypedQuery<TData, TVariables>(
  query: DocumentNode
): React.FC<TypedQueryInnerProps<TData, TVariables>> {
  return ({ children, displayLoader, skip, variables }) => {
    const notify = useNotifier();
    const [, dispatchAppState] = useAppState();
    const intl = useIntl();
    const user = useUser();

    return (
      <Query
        fetchPolicy="cache-and-network"
        query={query}
        variables={variables}
        skip={skip}
        context={{ useBatching: true }}
        errorPolicy="all"
        onError={error =>
          handleQueryAuthError(
            error,
            notify,
            user.tokenRefresh,
            user.logout,
            intl
          )
        }
      >
        {(queryData: QueryResult<TData, TVariables>) => {
          const loadMore = (
            mergeFunc: (
              previousResults: TData,
              fetchMoreResult: TData
            ) => TData,
            extraVariables: RequireAtLeastOne<TVariables>
          ) =>
            queryData.fetchMore({
              query,
              updateQuery: (previousResults, { fetchMoreResult }) => {
                if (!fetchMoreResult) {
                  return previousResults;
                }
                return mergeFunc(previousResults, fetchMoreResult);
              },
              variables: { ...variables, ...extraVariables }
            });

          if (displayLoader) {
            return (
              <QueryProgress
                loading={queryData.loading}
                onCompleted={() =>
                  dispatchAppState({
                    payload: {
                      value: false
                    },
                    type: "displayLoader"
                  })
                }
                onLoading={() =>
                  dispatchAppState({
                    payload: {
                      value: true
                    },
                    type: "displayLoader"
                  })
                }
              >
                {children({
                  ...queryData,
                  loadMore
                })}
              </QueryProgress>
            );
          }

          return (
            <>
              {children({
                ...queryData,
                loadMore
              })}
            </>
          );
        }}
      </Query>
    );
  };
}

export const ordersDetailList = gql`
  query OrdersDetailList(
    $sortBy: OrderSortingInput
    $filter: OrderFilterInput
    $created: ReportingPeriod
    $status: OrderStatusFilter
    $before: String
    $after: String
    $first: Int
    $last: Int
  ) {
    orders(
      sortBy: $sortBy
      filter: $filter
      created: $created
      status: $status
      before: $before
      after: $after
      first: $first
      last: $last
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          id
          number
        }
        cursor
      }
      totalCount
    }
  }
`;

export const ClientFeatures = gql`
  query ClientFeatures($first: Int, $filter: ClientFeatureFilterInput) {
    clientFeatures(first: $first, filter: $filter) {
      edges {
        node {
          id
          feature {
            name
          }
        }
      }
    }
  }
`;

export const useOrderDetails = makeQuery<
  OrdersDetailList,
  OrdersDetailListVariables
>(ordersDetailList);

export const StoreList = gql`
  query Stores($first: Int, $after: String, $filter: ClientFilterInput) {
    clients(first: $first, after: $after, filter: $filter) {
      edges {
        node {
          id
          clientCode
          clientName
        }
        cursor
      }
      pageInfo {
        hasNextPage
        endCursor
        startCursor
      }
      totalCount
    }
  }
`;

const menuItemAccessible = gql`
  query MENUITEMACCESSIBLE($Id: ID!) {
    menuItemAccessible(id: $Id) {
      accessGranted
    }
  }
`;

export const useMenuItemAccessibleQuery = makeQuery<any, any>(
  menuItemAccessible,
  false
);

export const useStoreList = makeQuery<any, any>(StoreList);

const ExportFile = gql`
  query ExportFile($id: ID!) {
    exportFile(id: $id) {
      id
      message
      status
      url
      user {
        id
        firstName
        lastName
        email
      }
    }
  }
`;

export const useExportFile = makeQuery<any, any>(ExportFile);
