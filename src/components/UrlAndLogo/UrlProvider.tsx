import useNotifier from "@saleor/hooks/useNotifier";
import {
  defaultDataIdFromObject,
  InMemoryCache,
  NormalizedCacheObject
} from "apollo-cache-inmemory";
import ApolloClient from "apollo-client";
import { ApolloLink } from "apollo-link";
import { BatchHttpLink } from "apollo-link-batch-http";
import { createUploadLink } from "apollo-upload-client";
import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";

import authLink from "../../auth/link";
interface UrlContext {
  // isDark: boolean;
  // sendThemeToExtension: () => void;
  // toggleTheme: () => void;
  loader: boolean;
  setLoader: React.Dispatch<React.SetStateAction<boolean>>;
  logo: string;
  apiUri: string;
  apolloClient: ApolloClient<NormalizedCacheObject>;
}
export const UrlContext = createContext({} as UrlContext);

interface UrlProviderProps {
  isDefaultDark?: boolean;
}
const UrlProvider: React.FC<UrlProviderProps> = ({ children }) => {
  const [loader, setLoader] = useState(true);
  const [apiUri, setApiUrl] = useState<any>("");
  const notify = useNotifier();
  const [logo, setLogo] = useState("");

  const getUrlAndLogo = async () => {
    const domain = document.domain;
    let clientType =
      domain === "localhost"
        ? process.env.REACT_APP_CLIENT_TYPE
        : domain.split("admin")[0];

    if(domain==="admin.farziengineer.co"){
      clientType="farzione"
    }else if (domain==="stageadmin.farziengineer.co"){
      clientType="farzionestage"
    }
    // const isStage = process?.env?.API_URI
    //   ? process?.env?.API_URI?.includes("stage")
    //   : false;

    // if (!isStage) {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_GET_URI}get_api_url?client=${clientType}`
      );
      const {
        data: { api_url, logo }
      } = res;
      setApiUrl(api_url);
      setLogo(logo);
    } catch (error) {
      // console.log("error", error);
      notify({
        status: "error",
        text: "Failed in getting url!"
      });
    } finally {
      setLoader(false);
    }
    // }
  };
  useEffect(() => {
    const getUrl = localStorage.getItem("fc_clientUrl") || process.env.REACT_APP_GET_URI
    if (getUrl) {
      setApiUrl(getUrl);
      setLoader(false);
    } else {
      getUrlAndLogo();
    }
  }, []);
  const linkOptions = {
    credentials: "include",
    uri: apiUri
  };
  const uploadLink = createUploadLink(linkOptions);
  const batchLink = new BatchHttpLink({
    batchInterval: 100,
    ...linkOptions
  });

  const link = ApolloLink.split(
    operation => operation.getContext().useBatching,
    batchLink,
    uploadLink
  );

  const apolloClient = new ApolloClient({
    cache: new InMemoryCache({
      dataIdFromObject: (obj: any) => {
        // We need to set manually shop's ID, since it is singleton and
        // API does not return its ID
        if (obj.__typename === "Shop") {
          return "shop";
        }
        return defaultDataIdFromObject(obj);
      },
      addTypename: true
    }),
    link: authLink.concat(link)
  });
  return (
    <UrlContext.Provider
      value={{
        loader,
        setLoader,
        apolloClient,
        logo,
        apiUri
      }}
    >
      {children}
    </UrlContext.Provider>
  );
};

export const useUrlContext = () => useContext(UrlContext);
UrlProvider.defaultProps = {
  isDefaultDark: false
};
export default UrlProvider;
