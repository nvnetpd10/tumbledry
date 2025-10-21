import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import SearchIcon from "@material-ui/icons/Search";
import useNavigator from "@saleor/hooks/useNavigator";
import AppHeader from "@saleor/components/AppHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import { Container } from "@saleor/components/Container";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";
import Form from "@saleor/components/Form";
import FormSpacer from "@saleor/components/FormSpacer";
import Grid from "@saleor/components/Grid";
import Hr from "@saleor/components/Hr";
import Metadata from "@saleor/components/Metadata/Metadata";
import { MetadataFormData } from "@saleor/components/Metadata/types";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import SeoForm from "@saleor/components/SeoForm";
import VisibilityCard from "@saleor/components/VisibilityCard";
import { ProductErrorFragment } from "@saleor/fragments/types/ProductErrorFragment";
import useDateLocalize from "@saleor/hooks/useDateLocalize";
import { sectionNames } from "@saleor/intl";
import { usePluginDetailQuery } from "@saleor/plugins/queries";
import { generateCollectionUrl } from "@saleor/products/utils/handlers";
import { mapMetadataItemToInput } from "@saleor/utils/maps";
import useMetadataChangeTrigger from "@saleor/utils/metadata/useMetadataChangeTrigger";
import { RawDraftContentState } from "draft-js";
import React, { useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { FormattedMessage } from "react-intl";
import { maybe } from "../../../misc";
import { ListActions, PageListProps, ReorderAction } from "../../../types";
import { CollectionDetails_collection } from "../../types/CollectionDetails";
import CollectionDetails from "../CollectionDetails/CollectionDetails";
import { CollectionImage } from "../CollectionImage/CollectionImage";
import CollectionProducts from "../CollectionProducts/CollectionProducts";
import { collectionUrl } from "../../urls";
import DesktopBannerImage from "../BannerImage";
import MobileBannerImage from "../BannerImage";
import { Card, ClickAwayListener, MenuItem, MenuList, Paper, Tooltip, Typography } from "@material-ui/core";
import CardTitle from "../../../components/CardTitle";
import ControlledSwitch from "../../../components/ControlledSwitch";
import InfoIcon from "@material-ui/icons/Info";
import { useApolloClient } from "react-apollo";
import { collectionDetailsBySlug } from "../../queries";
import Skeleton from "@saleor/components/Skeleton";

const useStyles = makeStyles(
  {
    searchContainer: {
      position: "relative"
    },
    SearchBar: {
      marginRight: "1.5rem",
      position: "relative"
    },
    searchInput: {
      padding: "7px 40px 7px 7px",
      marginTop: "2px",
      outline: "none",
      borderRadius: "5px",
      fontSize: "17px",
      border: "1px solid #3d3d3d5c",
      width: 270
    },
    searchIcon: {
      position: "absolute",
      top: "54%",
      right: "0.5rem",
      transform: "translateY(-50%)"
    },
    paper: {
      maxHeight: 200,
      position: "absolute",
      top: "100%",
      overflow: "auto",
      width: 270,
      zIndex: 2
    },
    btn: {
      marginRight: "10px"
    },
    switch: {
      display: "flex",
      alignItems: "center"
    }
  },
  { name: "CollectionDetailsPage" }
);

export interface CollectionDetailsPageFormData extends MetadataFormData {
  backgroundImageAlt: string;
  description: RawDraftContentState;
  name: string;
  slug: string;
  publicationDate: string;
  seoDescription: string;
  seoTitle: string;
  isFeatured: boolean;
  isPublished: boolean;
  enableBanner: boolean;
}

export interface CollectionDetailsPageProps extends PageListProps, ListActions {
  id: string;
  header: string;
  collection: CollectionDetails_collection;
  errors: ProductErrorFragment[];
  isFeatured: boolean;
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onCollectionRemove: () => void;
  onImageDelete: () => void;
  onImageUpload: (file: File) => void;
  onDesktopImageUpload: (file: File) => void;
  onMobileImageUpload: (file: File) => void;
  onDesktopImageDelete: () => void;
  onMobileImageDelete: () => void;
  onProductUnassign: (id: string, event: React.MouseEvent<any>) => void;
  onSubmit: (data: CollectionDetailsPageFormData) => void;
  collectionReorder: ReorderAction;
  desktopBannerImage: {
    alt?: string;
    url: string;
  };
  mobileBannerImage: {
    alt?: string;
    url: string;
  };
  enableBanner: boolean;
  updateMetadata: any;
  bannerMeta: any;
  refetch: () => void;
}

const CollectionDetailsPage: React.FC<CollectionDetailsPageProps> = ({
  id,
  header,
  collection,
  disabled,
  errors,
  isFeatured,
  saveButtonBarState,
  onBack,
  onCollectionRemove,
  onImageDelete,
  onImageUpload,
  onDesktopImageUpload,
  onMobileImageUpload,
  onDesktopImageDelete,
  onMobileImageDelete,
  onSubmit,
  collectionReorder,
  desktopBannerImage,
  mobileBannerImage,
  enableBanner,
  updateMetadata,
  bannerMeta,
  refetch,
  ...collectionProductsProps
}: CollectionDetailsPageProps) => {
  const intl = useIntl();
  const classes = useStyles();
  const navigate = useNavigator();
  const apolloClient = useApolloClient();
  const [searchList, setSearchList] = useState<
    Array<{
      name: string;
      value: string;
      collectionId: string;
    }>
  >([]);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string | string[] | number>("");
  const localizeDate = useDateLocalize();
  const collectionId = atob(id)?.split(":")[1];
  const { data: pluginData } = usePluginDetailQuery({
    displayLoader: true,
    variables: { id: "plugin.advfeedsitemap" }
  });
  const {
    isMetadataModified,
    isPrivateMetadataModified,
    makeChangeHandler: makeMetadataChangeHandler
  } = useMetadataChangeTrigger();
  const [enable, setEnable] = useState<boolean>(false)

  const handleSubmit = (data: CollectionDetailsPageFormData) => {
    const metadata = isMetadataModified ? data.metadata : undefined;
    const privateMetadata = isPrivateMetadataModified
      ? data.privateMetadata
      : undefined;

    return onSubmit({
      ...data,
      isPublished: data.isPublished || !!data.publicationDate,
      metadata,
      privateMetadata
    });
  };
  let url = header && generateCollectionUrl(id, header);
  const baseUrl = localStorage.getItem("baseUrl");

  const handleSearchQuery = async e => {
    e.preventDefault();
    e.stopPropagation();
    const searchId = Number(searchQuery);
    const x = "Collection:" + searchQuery;
    const getId = btoa(x);
    const slugResponse = await apolloClient.query<any, any>({
      query: collectionDetailsBySlug,
      variables: {
        slug: searchQuery,
        id: ""
      }
    });
    const idResponse =
      !isNaN(searchId) &&
      (await apolloClient.query<any, any>({
        query: collectionDetailsBySlug,
        variables: {
          id: getId,
          slug: ""
        }
      }));
    setOpen(true);
    const slugName = slugResponse?.data?.collection
      ? slugResponse?.data?.collection?.slug
      : "Not Found";
    const idName = idResponse?.data?.collection ? searchQuery : "Not Found";
    console.log("searchList =", searchList)
    setSearchList([
      {
        name: "slug",
        value: slugName,
        collectionId:
          slugResponse?.data?.collection ? slugResponse?.data?.collection?.id : ""
      },
      {
        name: "id",
        value: idName,
        collectionId: idResponse?.data?.collection ? idResponse?.data?.collection?.id : ""
      }
    ]);
    refetch();
  };

  const onItemClick = item => {
    setOpen(false);
    setSearchQuery("");
    navigate(collectionUrl(item?.collectionId), false, true);
  };

  const handleClickAway = () => {
    setOpen(false)
    setSearchQuery("");
  }

  // for disabling id
  const collectionConfig = pluginData?.plugin?.configuration.find(
    item => item.name === "disable_collection_id_in_url"
  );
  if (
    pluginData &&
    collectionConfig.name === "disable_collection_id_in_url" &&
    collectionConfig.value === "true"
  ) {
    const collectionType = pluginData.plugin.configuration.find(
      type => type.name === "collection_base_path"
    ).value;
    const splitUrl = url?.split("/");
    const urlWithNoId =
      splitUrl?.length > 0 && `/${collectionType}/${splitUrl[2]}`;
    url = urlWithNoId;
  }

  const enableBannerHandler = () => {
    setEnable(!enable)
    if (bannerMeta && "enable" in bannerMeta) {
      bannerMeta.enable = !enable;
      updateMetadata({
        variables: {
          id: collection?.id,
          input: [
            {
              key: "collection_page_banners",
              value: JSON.stringify(bannerMeta)
            }
          ],
          keysToDelete: []
        }
      });
      refetch();
    }
  }

  function redirectToCollection() {
    window.open(`${baseUrl}${url}`, "_blank");
  }

  return (
    <Form
      initial={{
        backgroundImageAlt: maybe(() => collection.backgroundImage.alt, ""),
        description: maybe(() => JSON.parse(collection.descriptionJson)),
        isFeatured,
        isPublished: maybe(() => collection.isPublished, false),
        metadata: collection?.metadata?.map(mapMetadataItemToInput),
        name: maybe(() => collection.name, ""),
        privateMetadata: collection?.privateMetadata?.map(
          mapMetadataItemToInput
        ),
        publicationDate: maybe(() => collection.publicationDate, ""),
        seoDescription: maybe(() => collection.seoDescription, ""),
        seoTitle: maybe(() => collection.seoTitle, ""),
        slug: collection?.slug || "",
        enableBanner
      }}
      onSubmit={handleSubmit}
      confirmLeave
    >
      {({ change, data, hasChanged, submit }) => {

        useEffect(() => {
          setEnable(data?.enableBanner)
        }, [data?.enableBanner])

        const changeMetadata = makeMetadataChangeHandler(change);

        return (
          <Container>
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.collections)}
            </AppHeader>
            <PageHeader
              title={header ? `${header} #${collectionId}` : <Skeleton />}
            >
              {url && baseUrl && (
                <Button
                  color="primary"
                  disabled={disabled}
                  variant="contained"
                  onClick={redirectToCollection}
                  className={classes.btn}
                >
                  <FormattedMessage
                    defaultMessage="View collection"
                    description="button"
                  />
                </Button>
              )}

              <ClickAwayListener
                onClickAway={handleClickAway}
                mouseEvent="onClick"
              >
                <div className={classes.searchContainer}>
                  <form
                    className={classes.SearchBar}
                    onSubmit={handleSearchQuery}
                  >
                    <input
                      className={classes.searchInput}
                      placeholder="Search by Collection id, slug"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <SearchIcon className={classes.searchIcon} />
                  </form>
                  {open && (
                    <Paper className={classes.paper}>
                      <MenuList>
                        {searchList?.map((item, id) => {
                          return (
                            <MenuItem onClick={() => onItemClick(item)} key={id}>
                              {`${item.name}:  ${item.value}`}
                            </MenuItem>
                          );
                        })}
                      </MenuList>
                    </Paper>
                  )}
                </div>
              </ClickAwayListener>

            </PageHeader>
            <Grid>
              <div>
                <CollectionDetails
                  collection={collection}
                  data={data}
                  disabled={disabled}
                  errors={errors}
                  onChange={change}
                />
                <CardSpacer />
                <CollectionImage
                  data={data}
                  image={maybe(() => collection.backgroundImage)}
                  onImageDelete={onImageDelete}
                  onImageUpload={onImageUpload}
                  onChange={change}
                />
                <CardSpacer />

                <Card>
                  <CardTitle
                    title={intl.formatMessage({
                      defaultMessage: "Banner Image",
                      description: "switch button",
                      id: "banner_title"
                    })}
                    toolbar={
                      <>
                        <div className={classes.switch}>
                          <ControlledSwitch
                            checked={enable}
                            disabled={disabled ? disabled : !(bannerMeta && "enable" in bannerMeta)}
                            label={intl.formatMessage({
                              defaultMessage: "Enable Banner",
                              description: "switch button",
                              id: "enable/disable"
                            })}
                            name="enableBanner"
                            onChange={enableBannerHandler}
                          />
                          <Tooltip
                            title={
                              <Typography variant="body2">
                                Enable banner
                              </Typography>
                            }
                          >
                            <InfoIcon />
                          </Tooltip>
                        </div>
                      </>
                    }
                  />
                  <DesktopBannerImage
                    image={desktopBannerImage}
                    onImageDelete={onDesktopImageDelete}
                    onImageUpload={onDesktopImageUpload}
                    title={intl.formatMessage({
                      defaultMessage: "Desktop Image",
                      description: "switch button",
                      id: "banner_title"
                    })}
                  />
                  <CardSpacer />
                  <MobileBannerImage
                    image={mobileBannerImage}
                    onImageDelete={onMobileImageDelete}
                    onImageUpload={onMobileImageUpload}
                    title={intl.formatMessage({
                      defaultMessage: "Mobile Image",
                      description: "switch button",
                      id: "banner_title"
                    })}
                  />
                </Card>
                <CardSpacer />
                <Metadata data={data} onChange={changeMetadata} />
                <CardSpacer />
                <CollectionProducts
                  disabled={disabled}
                  collection={collection}
                  collectionReorder={collectionReorder}
                  {...collectionProductsProps}
                />
                <CardSpacer />
                <SeoForm
                  description={data.seoDescription}
                  disabled={disabled}
                  descriptionPlaceholder=""
                  helperText={intl.formatMessage({
                    defaultMessage:
                      "Add search engine title and description to make this collection easier to find"
                  })}
                  errors={errors}
                  slug={data.slug}
                  slugPlaceholder={data.name}
                  title={data.seoTitle}
                  titlePlaceholder={maybe(() => collection.name)}
                  onChange={change}
                />
              </div>
              <div>
                <div>
                  <VisibilityCard
                    data={data}
                    errors={errors}
                    messages={{
                      hiddenLabel: intl.formatMessage({
                        defaultMessage: "Hidden",
                        description: "collection label"
                      }),
                      hiddenSecondLabel: intl.formatMessage(
                        {
                          defaultMessage: "will be visible from {date}",
                          description: "collection"
                        },
                        {
                          date: localizeDate(data.publicationDate, "L")
                        }
                      ),
                      visibleLabel: intl.formatMessage({
                        defaultMessage: "Visible",
                        description: "collection label"
                      })
                    }}
                    onChange={change}
                  >
                    <FormSpacer />
                    <Hr />
                    <ControlledCheckbox
                      name={"isFeatured" as keyof CollectionDetailsPageFormData}
                      label={intl.formatMessage({
                        defaultMessage: "Feature on Homepage",
                        description: "switch button"
                      })}
                      checked={data.isFeatured}
                      onChange={change}
                      disabled={disabled}
                    />
                  </VisibilityCard>
                </div>
              </div>
            </Grid>
            <SaveButtonBar
              state={saveButtonBarState}
              disabled={disabled || !hasChanged}
              onCancel={onBack}
              onDelete={onCollectionRemove}
              onSave={submit}
            />
          </Container>
        );
      }}
    </Form>
  );
};
CollectionDetailsPage.displayName = "CollectionDetailsPage";
export default CollectionDetailsPage;
