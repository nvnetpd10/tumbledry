import { handleQueryAuthError } from "@saleor/auth";
import { RequireAtLeastOne } from "@saleor/misc";
import { ApolloQueryResult } from "apollo-client";
import { DocumentNode } from "graphql";
import { useEffect } from "react";
import {
  QueryHookOptions,
  QueryResult,
  useQuery as useBaseQuery
} from "react-apollo";
import { useIntl } from "react-intl";

import useAppState from "./useAppState";
import useNotifier from "./useNotifier";
import useUser from "./useUser";

export interface LoadMore<TData, TVariables> {
  loadMore: (
    mergeFunc: (prev: TData, next: TData) => TData,
    extraVariables: Partial<TVariables>
  ) => Promise<ApolloQueryResult<TData>>;
}

export type UseQueryResult<TData, TVariables> = QueryResult<TData, TVariables> &
  LoadMore<TData, TVariables>;
type UseQueryOpts<TVariables> = Partial<{
  displayLoader: boolean;
  skip: boolean;
  variables: TVariables;
  onCompleted?: (data: any) => void;
  onError?: (error: any) => void;
}>;
type UseQueryHook<TData, TVariables> = (
  opts: UseQueryOpts<TVariables>
) => UseQueryResult<TData, TVariables>;

function makeQuery<TData, TVariables>(
  query: DocumentNode,
  useBatching = true
): UseQueryHook<TData, TVariables> {
  function useQuery({
    displayLoader,
    skip,
    variables,
    onCompleted,
    onError: errorCallback
  }: UseQueryOpts<TVariables> & {
    props?: QueryHookOptions<TData, TVariables>;
  }): UseQueryResult<TData, TVariables> {
    const notify = useNotifier();
    const intl = useIntl();
    const [, dispatchAppState] = useAppState();
    const user = useUser();

    const queryData = useBaseQuery(query, {
      context: {
        useBatching
      },
      errorPolicy: "all",
      fetchPolicy: "cache-and-network",
      onError: error => {
        handleQueryAuthError(
          error,
          notify,
          user.tokenRefresh,
          user.logout,
          intl
        );
        if (errorCallback) {
          errorCallback(error);
        }
      },
      skip,
      variables,
      onCompleted
    });

    useEffect(() => {
      if (displayLoader) {
        dispatchAppState({
          payload: {
            value: queryData.loading
          },
          type: "displayLoader"
        });
      }
    }, [queryData.loading]);

    const loadMore = (
      mergeFunc: (previousResults: TData, fetchMoreResult: TData) => TData,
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
      variables: {
        ...variables,
        ...Object.keys(extraVariables ?? {}).reduce((acc, key) => {
        const value = extraVariables?.[key];
        acc[key] =
          typeof value === "object" && !Array.isArray(value)
          ? { ...variables?.[key], ...value }
          : value;
        return acc;
        }, {} as Partial<TVariables>)
      }
      });

    return {
      ...queryData,
      loadMore
    };
  }

  return useQuery;
}

export default makeQuery;
