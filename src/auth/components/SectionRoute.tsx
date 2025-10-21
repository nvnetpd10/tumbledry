import LoginLoading from "@saleor/auth/components/LoginLoading/LoginLoading";
import { useRouteMeta } from "@saleor/contexts/RouteMetaContext";
import React, { useEffect, useState } from "react";
import { Route, RouteProps } from "react-router-dom";

import NotFound from "../../NotFound";

interface SectionRouteProps extends RouteProps {
  menuId?: string;
}

export const SectionRoute: React.FC<SectionRouteProps> = ({
  menuId,
  ...props
}) => {
  const [timeLimitExceeded, setTimeLimitExceeded] = useState(false);
  const { loading } = useRouteMeta();
  useEffect(() => {
    if (loading) {
      return;
    }
    setTimeout(() => {
      setTimeLimitExceeded(true);
    }, 500);
  }, [loading]);
  return loading || !timeLimitExceeded ? (
    <LoginLoading />
  ) : menuId ? (
    <Route {...props} />
  ) : timeLimitExceeded ? (
    <NotFound />
  ) : (
    <></>
  );
};

SectionRoute.displayName = "SectionRoute";
export default SectionRoute;
