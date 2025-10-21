import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import SVG from "react-inlinesvg";
import LaundreeLoginPage from "@assets/images/laundreeLoginPage.png";
import logoL from "@assets/images/logoL2Svg.svg";
import { WindowTitle } from "@saleor/components/WindowTitle";

const useStyles = makeStyles(
  theme => ({
    root: {
      display: "grid",
      gridTemplateColumns: "1fr",
      height: "100vh",
      width: "100vw",
      overflow: "hidden",
      [theme.breakpoints.up("md")]: {
        gridTemplateColumns: "0.9fr 1.1fr"
      }
    },
    sidebar: {
      display: "none",
      position: "relative",
      background: theme.palette.background.paper,
      [theme.breakpoints.up("md")]: {
        display: "block"
      }
    },
    leftContent: {
      height: "100%",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "left",
      padding: theme.spacing(3),
      [theme.breakpoints.up("lg")]: {
        padding: theme.spacing(4)
      }
    },
    leftImage: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      filter: "brightness(50%)",
      zIndex: 0
    },
    leftText: {
      position: "relative",
      zIndex: 1,
      color: theme.palette.common.white,
      fontSize: "12px",
      lineHeight: "28px",
      fontWeight: 400,
      fontStyle: "italic",
      maxWidth: "80%",
      [theme.breakpoints.up("md")]: {
        fontSize: "16px",
        lineHeight: "32px",
        maxWidth: "60%"
      },
      [theme.breakpoints.up("lg")]: {
        fontSize: "20px",
        lineHeight: "36px"
      }
    },

    mainPanel: {
      background: theme.palette.background.paper,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: theme.spacing(3),
      height: "100vh",
      [theme.breakpoints.up("sm")]: {
        padding: theme.spacing(6)
      }
    },
    mainPanelContent: {
      margin: "auto",
      width: "90%",
      maxWidth: 428,
      [theme.breakpoints.up("sm")]: {
        width: "80%"
      },
      [theme.breakpoints.up("md")]: {
        width: "75%"
      },
      "@media (min-width: 1440px)": {
        width: "65%"
      }
    },
    formContent: {
      background: theme.palette.background.paper,
      width: "100%",
      height: "auto",
      "@media (max-width:600px)": {
        height: "68%",
        display: "flex",
        justifyContent: "center"
      }
    }
  }),
  {
    name: "Layout"
  }
);

const Layout: React.FC = props => {
  const { children } = props;
  // const title = "Login Page";
  // useEffect(() => {
  //   document.title = title;
  // }, [title]);
  // let metaData: any = [];
  // const logoMeta:string = metaData && getMetaDataValue(metaData, 'logo') && parseJson(getMetaDataValue(metaData, 'logo'));
  // const logoValueMeta = logoMeta || DEFAULT_SHOP_LOGO;
  // const [ logoValue, setLogoValue ] = useState(logoValueMeta);
  // useEffect(()=> {
  //   if(logoMeta){
  //     setLogoValue(logoValueMeta)
  //   }
  // },[logoMeta])
  const classes = useStyles(props);

  return (
    <>
      <WindowTitle title={"Login"} />
      <div className={classes.root}>
        <div className={classes.sidebar}>
          <div className={classes.leftContent}>
            <img
              src={LaundreeLoginPage}
              alt="Laundree"
              className={classes.leftImage}
            />
            <blockquote className={classes.leftText}>
              Lorem ipsum dolor sit amet consectetur. Dui facilisis aliquam
              vulputate gravida eget et semper. Odio sagittis a nisl fringilla
              at lectus amet massa scelerisque. Id ornare consectetur egestas
              interdum.
            </blockquote>
          </div>
        </div>

        <div className={classes.mainPanel}>
          <div className={classes.mainPanelContent}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                textAlign: "left"
              }}
            >
              <SVG src={logoL} />
            </div>
            <div className={classes.formContent}>{children}</div>
          </div>
        </div>
      </div>
    </>
  );
};

Layout.displayName = "Layout";
export default Layout;
