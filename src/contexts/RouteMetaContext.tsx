import { useMenuQuery } from "@saleor/components/AppLayout/queries";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState
} from "react";

import { useAuth } from "../auth/AuthProvider";

interface MenuItem {
  id: string;
  name: string;
  url: string;
  children: MenuItem[];
}

interface RouteMetaContextType {
  routeMeta: Record<string, { id: string; url: string }>;
  loading: boolean;
  data: any;
}

const RouteMetaContext = createContext<RouteMetaContextType | undefined>(
  undefined
);

interface RouteMetaProviderProps {
  children: ReactNode;
}

const RouteMetaProviderInner: React.FC<RouteMetaProviderProps> = ({
  children
}) => {
  const { user } = useAuth();
  const { data, loading, error, refetch } = useMenuQuery({
    variables: {},
    skip: !user,
    onCompleted: data => {
      const routeMetaData: Record<string, { id: string; url: string }> = {};
    
      data?.menuV2.items.forEach((route: MenuItem) => {
        routeMetaData[route.name] = {
          id: route.id,
          url: route.url
        };

        route.children.forEach((child: MenuItem) => {
          routeMetaData[child.name] = {
            id: child.id,
            url: child.url
          };
        });
      });

      setRouteMeta(routeMetaData);
    },
    onError: error => {
      console.error("Error fetching menu data:", error);
    }
  });
  const [routeMeta, setRouteMeta] = useState<
    Record<string, { id: string; url: string }>
  >({});

  // useEffect(() => {
  //   if (loading || error) {
  //     return;
  //   }

  //   const routeMetaData: Record<string, { id: string; url: string }> = {};

  //   data?.menuV2.items.forEach((route: MenuItem) => {
  //     routeMetaData[route.name] = {
  //       id: route.id,
  //       url: route.url
  //     };

  //     route.children.forEach((child: MenuItem) => {
  //       routeMetaData[child.name] = {
  //         id: child.id,
  //         url: child.url
  //       };
  //     });
  //   });

  //   setRouteMeta(routeMetaData);
  // }, [loading]);

  return (
    <RouteMetaContext.Provider value={{ data, loading, routeMeta }}>
      {children}
    </RouteMetaContext.Provider>
  );
};

export const RouteMetaProvider: React.FC<RouteMetaProviderProps> = ({
  children
}) => {
  const { user } = useAuth();
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(prev => prev + 1);
  }, [user]);

  return <RouteMetaProviderInner key={key}>{children}</RouteMetaProviderInner>;
};

export const useRouteMeta = (): RouteMetaContextType => {
  const context = useContext(RouteMetaContext);
  if (!context) {
    throw new Error("useRouteMeta must be used within a RouteMetaProvider");
  }
  return context;
};
