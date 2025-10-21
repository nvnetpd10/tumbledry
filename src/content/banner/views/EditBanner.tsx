import {
  Avatar,
  Button,
  Card,
  CardContent,
  Container,
  DialogContentText,
  TextField
} from "@material-ui/core";
import AppHeader from "@saleor/components/AppHeader";
import CardTitle from "@saleor/components/CardTitle";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";
import Form from "@saleor/components/Form";
import PageHeader from "@saleor/components/PageHeader";
import RadioGroupField from "@saleor/components/RadioGroupField";
import useNotifier from "@saleor/hooks/useNotifier";
import { BannerTypes } from "../../../types/globalTypes";
import React, { useState } from "react";
import { useBannersDetailsQuery } from "../../queries";
import { BannerDetailsUrlDialog, BannerDetailsUrlQueryParams, bannerDetailUrl, bannerListUrl } from "../../url";
import {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import { PAGINATE_BY } from "../../../config";
import FormSpacer from "../../../components/FormSpacer";
import useNavigator from "@saleor/hooks/useNavigator";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import ActionDialog from "@saleor/components/ActionDialog";
import { FormattedMessage, useIntl } from "react-intl";
import { useBannerDeleteMutation, useBannerUpdateMutation } from "../mutations";
import { maybe } from "../../../misc";
import SaveButtonBar from "@saleor/components/SaveButtonBar";

export interface EditBannerProps {
  params: BannerDetailsUrlQueryParams;
  id: string;
}

export const EditBanner = (props) => {
  const { params, id } = props
  const notify = useNotifier();
  const navigate = useNavigator();
  const intl = useIntl();
  // const paginate = usePaginator();
  const paginationState = createPaginationState(PAGINATE_BY, params);
  const { data, loading, refetch } = useBannersDetailsQuery({
    displayLoader: true,
    variables: {
      ...paginationState,
      id
    }
  });
  const banner = data?.banners?.edges[0].node
  const [image, setImage] = useState(null);
  const [imageMobile, setImageMobile] = useState(null);
  const validData = formdata => {
    if (
      formdata?.name?.length === 0 ||
      formdata?.text?.length === 0 ||
      formdata?.link?.length === 0 ||
      formdata?.position?.length === 0
    ) {
      return false;
    }
    return true;
  };

  const [openModal, closeModal] = createDialogActionHandlers<
    BannerDetailsUrlDialog,
    BannerDetailsUrlQueryParams
  >(navigate, params => bannerDetailUrl(id, params), params);

  const handleBannerDelete = (data: any) => {
    const errors = data?.bannerDelete?.bannerErrors;
    if (errors?.length === 0) {
      notify({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Banner deleted",
          id: "Banner_Delete_success"
        })
      });
      navigate(bannerListUrl());
    } else {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errors[0]?.message,
          description: "Banner Delete failed",
          id: "Banner_Delete_failed"
        })
      });
    }
  };

  const handleBannerUpdate = (data: any) => {
    const errors = data?.bannerUpdate?.bannerErrors;
    if (errors?.length === 0) {
      notify({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Saved changes",
          id: "Banner_Update_success"
        })
      });
      refetch();
    } else {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errors[0]?.message,
          description: "Banner Update failed",
          id: "Banner_Update_failed"
        })
      });
    }
  };

  const [deleteBanner, deleteResult] = useBannerDeleteMutation({
    onCompleted: handleBannerDelete
  });

  const onBack = () => {
    navigate(bannerListUrl())
  };

  // @ts-ignore

  const [bannerUpdate, bannerUpdateOpts] = useBannerUpdateMutation({
    onCompleted: handleBannerUpdate
  });
  const handleSubmit = formdata => {
    if (validData(formdata)) {
      //   if(!formdata?.position?.match(/^[0-9]*$/)){
      //     notify({
      //       status: "error",
      //       text: "Number is required in position"
      //     });
      //     return;
      //   }
      let bui = {
        isEnabled: formdata?.enabled,
        link: formdata?.link,
        name: formdata?.name,
        position: formdata?.position,
        slug: formdata?.slug,
        text: formdata?.text,
        type: formdata?.bannerType
      };
      if (image) {
        bui = {
          ...bui,
          // @ts-ignore
          image
        };
      }
      if (imageMobile) {
        bui = {
          ...bui,
          // @ts-ignore
          imageMobile
        };
      }
      bannerUpdate({
        variables: {
          id: banner?.id,
          input: bui
        }
      })
    } else {
      notify({
        status: "error",
        text: "All fields are required"
      });
    }
  };

  return (
    <>
      <Form
        initial={{
          enabled: banner?.isEnabled || false,
          link: banner?.link || "",
          name: banner?.name || "",
          position: banner?.position || "",
          slug: banner?.slug || "",
          text: banner?.text || "",
          bannerType: banner?.type?.split("BANNERTYPES_")[1] || BannerTypes.HOME_PAGE
        }}
        onSubmit={handleSubmit}
      >
        {({ change, data, submit, hasChanged }) => {

          return (
            <Container>
              <AppHeader onBack={onBack}>Banners</AppHeader>
              <PageHeader title="Edit banner" />
              <Card>
                <CardTitle title="Fill details" />
                <CardContent>
                  <TextField
                    name="name"
                    variant="outlined"
                    fullWidth
                    label="Name"
                    value={data?.name}
                    onChange={change}
                    disabled={loading}
                  />
                  <TextField
                    name="text"
                    variant="outlined"
                    fullWidth
                    style={{ marginTop: "8px" }}
                    label="Text"
                    value={data?.text}
                    onChange={change}
                  />
                  <TextField
                    name="link"
                    variant="outlined"
                    fullWidth
                    style={{ marginTop: "8px" }}
                    label="Link"
                    value={data?.link}
                    onChange={change}
                  />
                  <TextField
                    name="slug"
                    variant="outlined"
                    fullWidth
                    style={{ marginTop: "8px" }}
                    label="Slug"
                    value={data?.slug}
                    onChange={change}
                  />
                  <TextField
                    name="position"
                    variant="outlined"
                    fullWidth
                    style={{ marginTop: "8px" }}
                    label="Position"
                    inputMode="numeric"
                    value={data?.position}
                    onChange={change}
                  />
                  <FormSpacer />
                  <ControlledCheckbox
                    checked={data?.enabled}
                    name="enabled"
                    label="Enabled"
                    onChange={change}
                  />
                  <FormSpacer />
                  <div
                    style={{
                      border: "1px solid #d5d5d5",
                      borderRadius: "5px",
                      marginTop: "8px",
                      padding: "12px 10px",
                      width: "100%"
                    }}
                  >
                    <Button variant="contained" component="label">
                      Upload Image
                      <input
                        type="file"
                        multiple={false}
                        accept="image/*"
                        value={data?.image}
                        onChange={e => {
                          setImage(e.target.files[0]);
                        }}
                        hidden
                      />
                    </Button>
                    <span style={{ marginLeft: "10px" }}>
                      {image ? (
                        image?.name
                      ) : (
                        <Avatar variant="rounded" src={banner?.imageUrl} />
                      )}
                    </span>
                  </div>
                  <div
                    style={{
                      border: "1px solid #d5d5d5",
                      borderRadius: "5px",
                      marginBottom: "8px",
                      marginTop: "8px",
                      padding: "12px 10px",
                      width: "100%"
                    }}
                  >
                    <Button variant="contained" component="label">
                      Upload Image Mobile
                      <input
                        type="file"
                        accept="image/*"
                        multiple={false}
                        value={data?.imageMobile}
                        onChange={e => {
                          setImageMobile(e.target.files[0]);
                        }}
                        hidden
                      />
                    </Button>
                    <span style={{ marginLeft: "10px" }}>
                      {imageMobile ? (
                        imageMobile?.name
                      ) : (
                        <Avatar variant="rounded" src={banner?.imageMobileUrl} />
                      )}
                    </span>
                  </div>
                  <FormSpacer />
                  <RadioGroupField
                    choices={[
                      {
                        label: "Home page",
                        value: BannerTypes.HOME_PAGE
                      },
                      {
                        label: "Category",
                        value: BannerTypes.CATEGORY
                      },
                      {
                        label: "Collection",
                        value: BannerTypes.COLLECTION
                      },
                      {
                        label: "Sale",
                        value: BannerTypes.SALE
                      },
                      {
                        label: "Product",
                        value: BannerTypes.PRODUCT
                      },
                      {
                        label: "Home Page Secondary banner",
                        value: BannerTypes.HOME_PAGE_SECONDARY
                      }
                    ]}
                    name="bannerType"
                    value={String(data?.bannerType)}
                    onChange={change}
                  />
                </CardContent>
              </Card>
              <SaveButtonBar
                onCancel={onBack}
                onDelete={() => openModal("delete")}
                onSave={submit}
                state={bannerUpdateOpts?.status}
                disabled={loading || !hasChanged}
              />
            </Container>
          );
        }}
      </Form>
      <ActionDialog
        confirmButtonState={deleteResult.status}
        onClose={closeModal}
        onConfirm={() => deleteBanner({ variables: { id } })}
        open={params.action === "delete"}
        title={intl.formatMessage({
          defaultMessage: "Delete banner",
          description: "dialog title",
          id: "delete_banner"
        })}
        variant="delete"
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="Are you sure you want to delete {templateName}?"
            id="warning"
            values={{
              templateName: (
                <strong>{maybe(() => banner.name, "...")}</strong>
              )
            }}
          />
        </DialogContentText>
      </ActionDialog>
    </>
  );
}

export default EditBanner;
