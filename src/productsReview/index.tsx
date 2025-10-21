import { sectionNames } from "@saleor/intl";
import { asSortParams } from "@saleor/utils/sort";
import { getArrayQueryParam } from "@saleor/utils/urls";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import {
  // productAddPath,
  productListPath,
  reviewsUpdatePath,
  ProductListUrlQueryParams,
  ProductReviewsListUrlSortField,
  // productPath,
  ProductUrlQueryParams,
  reviewAddPath
} from "./urls";

import ProductListComponent from "./views/ProductList";
import ReviewUpdateComponent from "./views/ReviewUpdate";
import ReviewCreatePage from "./views/ReviewCreate";

// const [reviewDetail, setReviewDetail] = useState<any>(null)
// const openReviewDetailPage = product => {
//   setReviewDetail(product);
//   // setReviewModal(true);
// };
const ProductList: React.FC<RouteComponentProps<any>> = ({ location }) =>
// openReviewDetailPage
{
  const qs = parseQs(location?.search?.substr(1));
  const params: ProductListUrlQueryParams = asSortParams(
    { ...qs },
    ProductReviewsListUrlSortField,
    ProductReviewsListUrlSortField.creationDate
  );

  return (
    <ProductListComponent
      params={params}
      refetch={function (): Promise<any> {
        throw new Error("Function not implemented.");
      }}
    />
  );
};

const ReviewCreate: React.FC<RouteComponentProps<{}>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: ProductUrlQueryParams = qs;
  return <ReviewCreatePage params={params} />;
};

const ReviewUpdate: React.FC<RouteComponentProps<any>> = ({ match }) => {
  const qs = parseQs(location.search.substr(1));
  const params: ProductUrlQueryParams = qs;

  return (
    <ReviewUpdateComponent
      id={decodeURIComponent(match.params.id)}
      params={{
        ...params,
        ids: getArrayQueryParam(qs.ids)
      }}
    />
  );
};

const ProductReview = () => {
  const intl = useIntl();

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.productReview)} />
      <Switch>
        <Route exact path={productListPath} component={ProductList} />
        <Route exact path={reviewAddPath} component={ReviewCreate} />
        <Route exact path={reviewsUpdatePath(":id")} component={ReviewUpdate} />
      </Switch>
    </>
  );
};

export default ProductReview;
