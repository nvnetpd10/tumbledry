// import appleTouchIcon from "@assets/favicons/apple-touch-icon.png";
// import favicon16 from "@assets/favicons/favicon-16x16.png";
// import favicon32 from "@assets/favicons/favicon-32x32.png";
// import safariPinnedTab from "@assets/favicons/safari-pinned-tab.svg";
// import process.env.REACT_APP_FAVICON from "@assets/favicons/lotus-favicon.png";
import React from "react";
import Helmet from "react-helmet";

import { TypedShopInfoQuery } from "./query";
import { ShopInfo_shop } from "./types/ShopInfo";

type ShopContext = ShopInfo_shop;

export const ShopContext = React.createContext<ShopContext>(undefined);

export const ShopProvider: React.FC = ({children}) => (
  <TypedShopInfoQuery>
    {({ data }) => (
      <>
        <Helmet>
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href={process.env.REACT_APP_FAVICON}
          />
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href={process.env.REACT_APP_FAVICON}
          />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href={process.env.REACT_APP_FAVICON}
          />
          <link rel="mask-icon" href={process.env.REACT_APP_FAVICON} />
          <script type="text/javascript">
            {` (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "gioedhm0nc");
          `}
          </script>
          <script
            async
            src="https://js.stripe.com/v3/pricing-table.js"
          ></script>
        </Helmet>
        <ShopContext.Provider value={data ? data.shop : undefined}>
          {children}
        </ShopContext.Provider>
      </>
    )}
  </TypedShopInfoQuery>
);
export const Shop = ShopContext.Consumer;
export default Shop;
