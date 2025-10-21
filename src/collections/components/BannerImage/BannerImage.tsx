import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import CardTitle from "@saleor/components/CardTitle";
import ImageTile from "@saleor/components/ImageTile";
import ImageUpload from "@saleor/components/ImageUpload";
import Skeleton from "@saleor/components/Skeleton";
import { commonMessages } from "@saleor/intl";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

const useStyles = makeStyles(
  theme => ({
    root: {
      margin: theme.spacing(2)
    },
    PhotosIcon: {
      height: "64px",
      margin: "0 auto",
      width: "64px"
    },
    PhotosIconContainer: {
      margin: theme.spacing(5, 0),
      textAlign: "center"
    },
    fileField: {
      display: "none"
    },
    image: {
      height: "100%",
      objectFit: "contain",
      userSelect: "none",
      width: "100%"
    },
    imageContainer: {
      background: "#ffffff",
      border: "1px solid #eaeaea",
      borderRadius: theme.spacing(),
      height: 148,
      justifySelf: "start",
      overflow: "hidden",
      padding: theme.spacing(2),
      position: "relative",
      width: 148
    }
  }),
  {
    name: "BannerImage"
  }
);

export interface BannerImageProps {
  image: {
    alt?: string;
    url: string;
  };
  onImageDelete: () => void;
  onImageUpload: (file: File) => void;
  title: React.ReactNode;
}

export const BannerImage: React.FC<BannerImageProps> = props => {
  const { onImageUpload, image, onImageDelete, title } = props;

  const classes = useStyles(props);
  const intl = useIntl();
  const anchor = React.useRef<any>(null);

  const handleImageUploadButtonClick = () => anchor.current.click();

  const uploadDesktopImageHandler = e => {
    const image = e.target.files[0];
    if (!image) {
      return;
    }
    onImageUpload(image);
    e.target.value = "";
  };

  return (
    <Card className={classes.root}>
      <CardTitle
        title={title}
        toolbar={
          <>
            <Button
              variant="text"
              color="primary"
              onClick={handleImageUploadButtonClick}
            >
              <FormattedMessage {...commonMessages.uploadImage} />
            </Button>
            <input
              className={classes.fileField}
              id="fileUpload"
              onChange={uploadDesktopImageHandler}
              type="file"
              ref={anchor}
              accept="image/*"
            />
          </>
        }
      />
      {image === undefined ? (
        <CardContent>
          <div>
            <div className={classes.imageContainer}>
              <Skeleton />
            </div>
          </div>
        </CardContent>
      ) : image === null ? (
        <ImageUpload onImageUpload={files => onImageUpload(files[0])} />
      ) : (
        <CardContent>
          <ImageTile image={image} onImageDelete={onImageDelete} />
        </CardContent>
      )}
    </Card>
  );
};

BannerImage.displayName = "BannerImage";
export default BannerImage;
