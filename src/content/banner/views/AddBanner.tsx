import { useMutation } from "@apollo/react-hooks";
import {
  Button,
  Card,
  CardContent,
  Container,
  TextField
} from "@material-ui/core";
import AppHeader from "@saleor/components/AppHeader";
import CardTitle from "@saleor/components/CardTitle";
import ConfirmButton from "@saleor/components/ConfirmButton";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";
import Form from "@saleor/components/Form";
import PageHeader from "@saleor/components/PageHeader";
import RadioGroupField from "@saleor/components/RadioGroupField";
import useNotifier from "@saleor/hooks/useNotifier";
import { BannerTypes } from "@saleor/types/globalTypes";
import gql from "graphql-tag";
import React, { useState } from "react";
import FormSpacer from "../../../components/FormSpacer";
import { bannerListUrl } from "../../url";
import useNavigator from "@saleor/hooks/useNavigator";

export const AddBanner = () => {
  const notify = useNotifier();
  const navigate = useNavigator();
  const [image, setImage] = useState(null);
  const [imageMobile, setImageMobile] = useState(null);
  // const [bannerType, setBannerType] = useState("HOME_PAGE");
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

  const addBanner = gql`
    mutation BannerCreate($input: BannerInput!) {
      bannerCreate(input: $input) {
        banner {
          id
          name
          text
          link
          imageUrl
          imageMobileUrl
        }
        bannerErrors {
          message
        }
      }
    }
  `;

  const onBack = () => {
    navigate(bannerListUrl())
  };

  // @ts-ignore
  const [bannerCreate, { data }] = useMutation(addBanner);
  const handleSubmit = formdata => {
    if (validData(formdata)) {
      if (!formdata?.position?.match(/^[0-9]*$/)) {
        notify({
          status: "error",
          text: "Number is required in position"
        });
        return;
      }
      let bui = {
        isEnabled: formdata?.enabled,
        link: formdata?.link,
        name: formdata?.name,
        position: formdata?.position,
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
      bannerCreate({
        variables: {
          input: bui
        }
      })
        // @ts-ignore
        .then(res => {
          // @ts-ignore
          notify({
            status: "success",
            text: "Banner created successfully"
          });
          history.back();
        })
        // @ts-ignore
        .catch(err => {
          // @ts-ignore
          notify({
            status: "error",
            text: "Something went wrong. Please try again"
          });
        });
    } else {
      notify({
        status: "error",
        text: "All fields are required"
      });
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100%"
      }}
    >
      <Form
        initial={{
          enabled: false,
          link: "",
          name: "",
          position: "",
          text: "",
          bannerType: BannerTypes.HOME_PAGE
        }}
        onSubmit={handleSubmit}
      >
        {({ change, data, submit }) => (
          <Container>
            <AppHeader onBack={onBack}>Banners</AppHeader>
            <PageHeader title="Add banner" />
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
                {/* <input type="file" name="image" aria-label="Image" style={{
                  marginTop: '8px',
                  border: '1px solid #d5d5d5',
                  color: '#3d3d3d',
                  borderRadius: '5px',
                  width: '100%',
                  padding: '23px 12px 10px 12px'
                }}/> */}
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
                    {image ? image?.name : "No image choosen"}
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
                    {imageMobile ? imageMobile?.name : "No image choosen"}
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
                  // label="Banner type"
                  name="bannerType"
                  onChange={change}
                  value={String(data?.bannerType)}
                />
                {/* <TextField
                  name="imageUrlMobile"
                  variant="outlined"
                  fullWidth
                  style={{ marginTop: "8px" }}
                  label="Image URL Mobile"
                  value={data?.imageUrlMobile}
                  onChange={change}
                  hidden
                /> */}
              </CardContent>
            </Card>
            <Card
              style={{
                marginTop: "12px"
              }}
            >
              <CardContent>
                <ConfirmButton onClick={submit} transitionState={"default"}>
                  Save
                </ConfirmButton>
              </CardContent>
            </Card>
          </Container>
        )}
      </Form>
    </div>
  );
}


export default AddBanner;
