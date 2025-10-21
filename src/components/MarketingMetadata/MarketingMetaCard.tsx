import { FormChange } from '@saleor/hooks/useForm';
import { MetadataInput } from '@saleor/types/globalTypes';
import React from 'react';
import useStyles from "./styles";
import { FacebookPixelIdContent, GAIdContent, GTMIdContent, SitemapContent } from '@saleor/marketing/views/MarketingIdsPage/MarketingCardsContent';
import { FormattedMessage, useIntl } from 'react-intl';
import Card from '@material-ui/core/Card';
import CardTitle from '../CardTitle';
import IconButton from '@material-ui/core/IconButton';
import ToggleIcon from "@material-ui/icons/ArrowDropDown";
import CardContent from '@material-ui/core/CardContent';
import Skeleton from '../Skeleton';
import Table from '@material-ui/core/Table';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import TableCell from '@material-ui/core/TableCell';
import TableBody from '@material-ui/core/TableBody';
import MetaRow from './MetaRow';
import { getMetaDataValue, isJson, parseJson } from '@saleor/misc';
import { Metadata_metadata } from '@saleor/fragments/types/Metadata';
import MarketingFacebookPluginSection from '@saleor/marketing/components/MarketingFacebookPluginSection/MarketingFacebookPluginSection';
import { MarketingUrlQueryParams } from '@saleor/marketing/urls';
import { Plugin } from '@saleor/plugins/types/Plugin';
import warningExclamation from "@assets/images/warning-exclamation.svg";
export interface FacebookPluginMetaMatchProps{
  data: MetadataInput;
  pluginData: Plugin
}



export interface MarketingMetacardProps {
    data: MetadataInput;
    isPrivate: boolean;
    onChange: FormChange;
    metaIndex:any;
    shopMetaData: Metadata_metadata[];
    loading: boolean;
    params: MarketingUrlQueryParams;
    id: string;
    pluginData: Plugin
    pluginDataLoading: boolean;
  }

  const ShowCardContent = ({marketingKey}) => {

    switch(marketingKey) {
  
      case 'GTM_id':
        return <GTMIdContent/>

      case 'GA_id':
        return <GAIdContent/>

      case 'facebookPixel_id':
        return <FacebookPixelIdContent/>

      case 'sitemap_data':
        return <SitemapContent/>

      default:
        return <></>
    }
  }

export const MARKETING_CARD_HEADING = {
    'GTM_id': "Google Tag Manager ID",
    'GA_id': "Google Analytics ID",
    'facebookPixel_id': "Facebook Pixel ID",
    'sitemap_data': "Custom Sitemap"
  }


export const MAREKTING_KEY_TITLE = {
  'GTM_id': "Google Tag Manager ID",
  'GA_id': "Google Analytics ID",
  'facebookPixel_id': "Facebook Pixel ID",
  'sitemap_data': "Custom Sitemap"
}




const FacebookPluginMetaMatch:React.FC<FacebookPluginMetaMatchProps> = ({pluginData,  data}) => {
  const classes = useStyles({});
 
  const facebookPixelValFromMeta = isJson(data?.value) && parseJson(data?.value)?.id;
  const pluginPlixelVal = pluginData?.plugin?.configuration?.find(config => config.name === "pixel_id");
 const isMatch =  facebookPixelValFromMeta === pluginPlixelVal?.value ? true : false;


  if(!isMatch) {
    return <div className={classes.warningPixelMatchMessage}>
      <img src={warningExclamation} alt='warning-icon' className={classes.warningPixelMatchMessageIcon}/>
      <span>
       Pixel ID in Plugin is not same as Pixel ID For StoreFront, this can be fixed by updating Pixel ID.
        </span></div>
  }


  return <></>
}









const MarketingMetaCard: React.FC<MarketingMetacardProps> = ({
  id,
  params,
  data,
  isPrivate,
  onChange,
  metaIndex,
  shopMetaData,
  loading,
  pluginData,
  pluginDataLoading
}) => {


  const [expanded, setExpanded] = React.useState(true);

      const classes = useStyles({});
    return (<>
      <Card
      data-test="metadataEditor"
      data-test-is-private={isPrivate}
      data-test-expanded={expanded}
      className={classes.cardContainer}
    >
      <CardTitle
        title={MARKETING_CARD_HEADING[data?.key]}
        toolbar={data && (
          <div className={classes.togglable}> 
            <IconButton
              data-test="expand"
              onClick={() => setExpanded(!expanded)}
            >
              <ToggleIcon />
            </IconButton>
          </div>
        )}
      />
      {data === undefined ? (
        <CardContent>
          <Skeleton />
        </CardContent>
      ) : (
        <>
        <CardContent className={classes.content}>
          <ShowCardContent marketingKey={data?.key}/>
          {data?.key === 'facebookPixel_id' && !pluginDataLoading ? <><FacebookPluginMetaMatch pluginData={pluginData}  data={data}/></> : <></>}
        </CardContent>
       {expanded ? <>
        <>
             <Table className={classes.table}>
                <TableHead>
                  <TableRow>
                    <TableCell className={classes.colNameHeader}>
                      {/* <FormattedMessage
                        defaultMessage="Field"
                        description="metadata field name, header"
                      /> */}
                      <></>
                    </TableCell>
                    <TableCell className={classes.colValue}>
                      {/* <FormattedMessage
                        defaultMessage="Value"
                        description="metadata field value, header"
                      /> */}
                      <></>
                    </TableCell>
                    <TableCell className={classes.colActionHeader}>
                      {/* <FormattedMessage
                        defaultMessage="Actions"
                        description="table action"
                      /> */}
                      <></>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading ? <Skeleton/> : <MetaRow
                      field={data}
                      fieldIndex={metaIndex}
                      onChange={onChange}
                      shopMetaData={shopMetaData}
                    />}
                </TableBody>
              </Table>
            
              {data?.key === 'facebookPixel_id' ? 
              <><MarketingFacebookPluginSection params={params} id={id} loading={pluginDataLoading} pluginData={pluginData}/></> : <></>} 
          </>
       </> : <></>}
        
      </>
     
      
      )}
    </Card>
   
    </>)
}

export default MarketingMetaCard;