import { RunnerContext } from "@saleor/containers/RunnerState";
import React, { useContext } from "react";

const useRunner = () => {
  const runnerState = useContext(RunnerContext);
  return runnerState;
};

export default useRunner;
