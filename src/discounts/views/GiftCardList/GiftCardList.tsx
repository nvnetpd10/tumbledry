import { WindowTitle } from "@saleor/components/WindowTitle";
import useListSettings from "@saleor/hooks/useListSettings";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import { sectionNames } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import { ListViews } from "@saleor/types";
import React from "react";
import { useIntl } from "react-intl";
import useNavigator from "../../../hooks/useNavigator";

import GiftCardListPage from "../../components/GiftCardListPage";
import { useGiftCardListQuery } from "../../queries";
import {
  giftCardAddUrl,
  giftCardListUrl,
  GiftCardListUrlQueryParams,
  GiftCardListUrlSortField,
  giftCardUrl
} from "../../urls";
import { getSortUrlVariables } from "@saleor/utils/sort";
import { getSortQueryVariables } from "./sort";
import { DEFAULT_INITIAL_PAGINATION_DATA } from "../../../config";

interface GiftCardListProps {
  params: GiftCardListUrlQueryParams;
}

export const GiftCardList: React.FC<GiftCardListProps> = ({ params }) => {
  const paginate = usePaginator();
  const navigate = useNavigator();
  const { updateListSettings, settings } = useListSettings(
    ListViews.GIFT_CARD_LIST
  );
  const intl = useIntl();

  const paginationState = createPaginationState(settings?.rowNumber, params);
  const sort = getSortQueryVariables(params);
  const queryVariables = React.useMemo(
    () => ({
      ...paginationState,
      sort
    }),
    [params, settings?.rowNumber]
  );
  const { data, loading } = useGiftCardListQuery({
    displayLoader: true,
    variables: queryVariables
  });

  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.giftCards.pageInfo),
    paginationState,
    params
  );

  const handleSort = (field: GiftCardListUrlSortField) =>
    navigate(
      giftCardListUrl({
        ...params,
        ...getSortUrlVariables(field, params),
        ...DEFAULT_INITIAL_PAGINATION_DATA
      })
    );

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.giftCards)} />
      <GiftCardListPage
        settings={settings}
        giftCards={data ? data?.giftCards?.edges.map(edge => edge.node) : []}
        disabled={loading}
        pageInfo={pageInfo}
        onAdd={() => navigate(giftCardAddUrl)}
        onNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
        onUpdateListSettings={updateListSettings}
        onRowClick={id => () => navigate(giftCardUrl(id))}
        onSort={handleSort}
        sort={{
          asc: params.asc,
          sort: params.sort
        }}
      />
    </>
  );
};
export default GiftCardList;
