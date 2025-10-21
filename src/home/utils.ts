import { makeStyles } from '@material-ui/core/styles';
import { startCase } from 'lodash';
import moment from 'moment-timezone';
export const getGrowthRate = (rate: string) => {
    
    const growth = parseInt(rate,10);

    if(!isNaN(growth)){

    const isNegative:boolean =  growth < 0 ? true : false;

    const val = Math.abs(growth) ? Math.abs(growth) : 0;
        return {
            isNegative,
            val
        }
    }
    return null;
}

export const useStyles = makeStyles(
    theme => ({
      cardContent: {
        "&:last-child": {
          padding: theme.spacing(2, 3)
        },
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center"
      },
      cardSpacing: {
        [theme.breakpoints.down("sm")]: {
          // marginBottom: theme.spacing(1)
        },
        width: "auto",
        boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
        margin: "10px",
        "@media (max-width: 1200px)": {
          marginLeft: 0,
          marginRight: 0,
        },
        // marginBottom: theme.spacing(3)
      },
      cardTitle: {
        fontSize: "1rem",
        borderBottom: '1px dashed black',
        fontWeight: 600 as 600,
        // width: "180px",
      },
      percentage: {
        fontSize: 25,
        fontWeight: 600 as 600
      },
      value: {
        textAlign: "right"
      },
      cardRow: {
        display: "flex",
        justifyContent: "space-between",
        width: "100%",
        flexWrap: "wrap"
      },
      cardRupee: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: 28,
        fontWeight: 600 as 600,
        width: "180px"
      },
      cardMoney: {
        alignItems: "center",
        fontSize: 28,
        fontWeight: 600 as 600,
        width: "180px"
      },
      table: {
        marginTop: theme.spacing(1)
      },
      dataHeadingTitle: {
        marginBottom: theme.spacing(2),
        fontSize: 14,
        textDecoration: "underline",
        fontWeight: 500 as 500,
        textDecorationStyle: "dotted"
      },
      cardLinkBtn:{
         marginBottom: theme.spacing(2),
      },
      Iframe:{
        border: "none",
        "& body":{
          backgroundColor: "transparent",
        },
        "&.headless":{
          backgroundColor: "transparent",
        }
      },
      graphWapper:{
        // width: 300,
        // height:300,
        "& .recharts-legend-wrapper":{
            bottom: "-8px !important"
        },
        "& .recharts-default-legend":{
            display: "flex",
            flexDirection: "column"
        }
      },
      positiveGrowth:{
        display: "flex",
        color: '#008060',
        "& svg": {
           fill: '#008060'
              },
      },
      negativeGrowth:{
        display: "flex",
        color: '#d72c0d',
        "& svg": {
            fill: '#d72c0d',
              },
      },
      growthDisplayContainer:{
        fontSize: '1.5rem',
      },
      dataValContainer:{
        fontSize: '1.75rem',
      },
      growthSVG:{
        "& svg": {
        width: 24,
        height: 24,
          },
       
      },
      loader: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "300px",
        width: "300px"
      },
      skeletonLoader:{
        backgroundColor: "#EFF5F8",
        minWidth: "6rem",
        minHeight: 10,
      },
      tableWrapper:{
        width: "100%",
      },
      cardTable:{
        width: "100%",
        "tableLayout":"fixed",
        "@media (max-width: 1200px)": {
         width: "100%"
        },
      },
      cardTableRow:{
        marginBottom: 6,
      },
      cardTableCol:{
       
      },
      cardTableColUTM:{
        "textOverflow": "ellipsis",
        "overflow": "hidden",
        "whiteSpace": "nowrap",
        transition: "1s all ease-in-out",
        "@media (min-width: 1200px)": {
          width:  "13rem",
         },
         cursor: "pointer",
         "&:hover": {
          overflow: "auto",
          whiteSpace: "unset",
          textOverflow: "unset",
          overflowWrap: "break-word",
        },
       
      },
      growthSVGTable:{
        "& svg": {
          width: 14,
          height: 14,
            },
      },
      lineGraphCustomToolTip:{
        backgroundColor: '#fff',
        border: '1px solid #ccc',
        boxShadow: '2px 2px 5px rgba(0,0,0,0.3)',
        padding: '5px',
      },
      toolTipLabel1:{
        color:"#605CDB"
      },
      toolTipLabel2:{
        color:"#82ca9d"
      },
      sessionsCount: {
        color: "#808080"
      },
      tableColTitle:{
        width:"50%"
      },
      tableColPercent:{
        width: "25%",
        verticalAlign: "top",
        textAlign: "center"
      },
      cardTableSpace:{
        width: "100%",
        "tableLayout":"fixed",
        "@media (max-width: 1200px)": {
         width: "100%"
        },
        borderSpacing: "1px 8px"
      },
    }),
    { name: "AnalyticsTrackerCard" }
  );


  export const useStylesReport = makeStyles(
    theme => ({
      cardContent: {
        "&:last-child": {
          padding: theme.spacing(2, 3)
        },
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center"
      },
      cardSpacing: {
        [theme.breakpoints.down("sm")]: {
          marginBottom: theme.spacing(1)
        },
        width: "auto",
        marginBottom: theme.spacing(3)
      },
      cardTitle: {
        fontSize: "1rem",
        fontWeight: 600 as 600,
        // width: "180px",
      },
      percentage: {
        fontSize: 25,
        fontWeight: 600 as 600
      },
      value: {
        textAlign: "right"
      },
      cardRow: {
        display: "flex",
        justifyContent: "space-between",
        width: "100%"
      },
      cardRupee: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: 28,
        fontWeight: 600 as 600,
        width: "180px"
      },
      cardMoney: {
        alignItems: "center",
        fontSize: 28,
        fontWeight: 600 as 600,
        width: "180px"
      },
      table: {
        marginTop: theme.spacing(1)
      },
      dataHeadingTitle: {
        marginBottom: theme.spacing(2),
        fontSize: 14,
        textDecoration: "underline",
        fontWeight: 500 as 500,
        textDecorationStyle: "dotted"
      },
      cardLinkBtn:{
         marginBottom: theme.spacing(2),
      },
      Iframe:{
        border: "none",
        "& body":{
          backgroundColor: "transparent",
        },
        "&.headless":{
          backgroundColor: "transparent",
        }
      },
      graphWapper:{
        width: "100%",
        height:400,
        "& .recharts-legend-wrapper":{
            bottom: "-8px !important"
        },
        "& .recharts-default-legend":{
            display: "flex",
            flexDirection: "column"
        }
      },
      positiveGrowth:{
        color: '#008060',
        "& svg": {
           fill: '#008060'
              },
      },
      negativeGrowth:{
        color: '#d72c0d',
        "& svg": {
            fill: '#d72c0d',
              },
      },
      growthDisplayContainer:{
        fontSize: '1.5rem',
      },
      dataValContainer:{
        fontSize: '1.75rem',
      },
      growthSVG:{
        "& svg": {
        width: 24,
        height: 24,
          },
       
      },
      loader: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        width: "100%"
      },
      skeletonLoader:{
        backgroundColor: "#EFF5F8",
        minWidth: "6rem",
        minHeight: 10,
      },
      tableRow: {
        cursor: "pointer" as "pointer"
      },
      selectedCell:{

      },
      comparisonCell:{
        color: "#8e8989"
      },
      tableGrowthRateContainer:{
        fontSize: "0.9rem",
        marginTop: '0.2rem'
      },
      tableGrowthSvg:{
        "& svg": {
          width: 10,
          height: 10,
            },
      },
      intervalSelectorButton:{
        fontSize: 16,
        padding: 6,
        borderRadius: 4,
        outline: "none",
        backgroundColor: "white",
        margin: "1rem 0em",
        border: "1px solid #EAEAEA",
        boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
        cursor: "pointer",
        opacity: 0.8,
        color:"#8e8989",
        "&:hover": {
          backgroundColor: "#f6f6f7"
        },
      },
      intervalSelectorActiveButton:{
        fontSize: 16,
        padding: 6,
        borderRadius: 4,
        outline: "none",
        backgroundColor: "white",
        margin: "1rem 0em",
        border: "1px solid #EAEAEA",
        boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
        cursor: "pointer",
        "&:hover": {
          backgroundColor: "#f6f6f7"
        },
      }
    }),
    { name: "AnalyticsReportView" }
  );


  export interface IDATEFORMATS {
    Type_1: "YYYY-MM-DD";
    Type_2: "MMM DD, YY";
    Type_3: "MMM DD, YYYY";
  }


  export const  DATE_FORMAT_OPTIONS:IDATEFORMATS = {
    Type_1: "YYYY-MM-DD",
    Type_2: "MMM DD, YY",
    Type_3: "MMM DD, YYYY"
  }


  export type DATEFORMATOPTIONS =  "YYYY-MM-DD" | "MMM DD, YY" | "MMM DD, YYYY";


  export const getFormattedDate = (date: Date | string, format: DATEFORMATOPTIONS) => {

    const dateString = moment(date).format(format);


    return dateString;
  }



  export const getDateRange = (startDate: Date, endDate: Date, format: DATEFORMATOPTIONS):string => {
     let dateString:string;
    switch(format){
      case DATE_FORMAT_OPTIONS?.Type_2:{
        const startDateString = getFormattedDate(startDate, DATE_FORMAT_OPTIONS?.Type_2)
        const endDateString = getFormattedDate(endDate, DATE_FORMAT_OPTIONS?.Type_2)
        
        dateString = `${startDateString} - ${endDateString}`;
      }
    }
    return dateString;
  }


  export const graphData = [
    {
        date: "2 June",
        startDate: 300,
        endDate: 400,
        amount: 300,
    },
    {
      Current_Value: 20,
      Previous_Value: 30
    },
    {
      name: "12 pm",
      Current_Value: 440,
      Previous_Value: 400,
      Y: 400
    },
    {
      Current_Value: 410,
      Previous_Value: 35
    },
    {
      X: "",
      Current_Value: 200,
      Y: 600
    }
  ];



  export const largeScreen = 1200;



  export const setDefaultSelectedDateRange = () => {


    const now =  moment().tz("Asia/Kolkata");
    const startDate = now.clone().subtract(8, "day").startOf("day").format("YYYY-MM-DD");
    const endDate = now.clone().subtract(1, "day").startOf("day").format("YYYY-MM-DD");




    return {
      startDate:new Date(startDate),
      endDate: new Date(endDate),

    }
  }

  export const setDefaultComparisonDateRange = () => {


    const now =  moment().tz("Asia/Kolkata");
    const startDate = now.clone().subtract(15, "day").startOf("day").format("YYYY-MM-DD");
    const endDate = now.clone().subtract(8, "day").startOf("day").format("YYYY-MM-DD");




    return {
      startDate: new Date(startDate),
      endDate: new Date(endDate),

    }
  }




