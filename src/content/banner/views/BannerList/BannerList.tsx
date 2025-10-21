import { useBannerListQuery } from "../../../queries";
import useListSettings from "@saleor/hooks/useListSettings";
import useNavigator from "@saleor/hooks/useNavigator";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import useShop from "@saleor/hooks/useShop";
import { maybe } from "@saleor/misc";
import { ListViews } from "@saleor/types";
import React from "react";
import createSortHandler from "@saleor/utils/handlers/sortHandler";
// import { getSortQueryVariables } from "./sort";
// import { getSortParams } from "@saleor/utils/sort";
import { bannerAddUrl, bannerDetailUrl, bannerListUrl, BannerListUrlQueryParams } from "../../../url";
import BannerListPage from "../../components/BannerListPage";
import { useHistory } from "react-router";
import { DEFAULT_INITIAL_PAGINATION_DATA } from "../../../../config";
// import BannerListPage from "../../BannerListPage";

interface BannerListProps {
  params: BannerListUrlQueryParams;
}

export const BannerList: React.FC<BannerListProps> = ({ params }) => {
  const paginate = usePaginator();
  const navigate = useNavigator();
  const shop = useShop();
  const { updateListSettings, settings } = useListSettings(
    ListViews.BANNER_LIST
  );
  const paginationState = createPaginationState(settings?.rowNumber, params);
  //   const sort = getSortQueryVariables(params);

  const queryVariables = React.useMemo(
    () => ({
      ...paginationState
    }),
    [params, settings?.rowNumber]
  );

  React.useEffect(
    () =>
      navigate(
        bannerListUrl({
          ...params,
          ...DEFAULT_INITIAL_PAGINATION_DATA
        }),
        true
      ),
    [settings.rowNumber]
  );

  const currencySymbol = maybe(() => shop.defaultCurrency, "INR");
  const history = useHistory();

  const { data, loading } = useBannerListQuery({
    displayLoader: true,
    variables: queryVariables
  });
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.banners.pageInfo),
    paginationState,
    params
  );
  const handleSort = createSortHandler(navigate, bannerListUrl, params);

  return (
    <>
      <BannerListPage
        bannerList={maybe(() =>
          data.banners.edges.map(edge => edge.node)
        )}
        totalCount={maybe(() => data.banners.totalCount)}
        disabled={loading}
        // sort={getSortParams(params)}
        // onSort={handleSort}
        onNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
        pageInfo={pageInfo}
        onAdd={() => navigate(bannerAddUrl)}
        settings={settings}
        onUpdateListSettings={updateListSettings}
        currencySymbol={currencySymbol}
        onRowClick={id => () => navigate(bannerDetailUrl(id))}
      />
    </>
  );
};
export default BannerList;
