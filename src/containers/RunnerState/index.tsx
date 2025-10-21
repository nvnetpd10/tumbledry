import useUser from "@saleor/hooks/useUser";
import React, { createContext } from "react";
import { useRunnerList } from "./queries";

export const RunnerContext = React.createContext(undefined);
export const RunnerProvider: React.FC = ({ children }) => {
  const { store } = useUser();
  const storeId = store?.id;
  const runnerListing = useRunnerList({
    displayLoader: true,
    skip: !storeId,
    variables: {
      storeId: storeId
    }
  });
  const runnerState = { runnerListing };
  return (
    <RunnerContext.Provider value={runnerState}>
      {children}
    </RunnerContext.Provider>
  );
};
