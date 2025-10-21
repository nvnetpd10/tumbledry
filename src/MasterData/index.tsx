import { WindowTitle } from '@saleor/components/WindowTitle'
import { sectionNames } from '@saleor/intl'
import React, { FC } from 'react'
import { useIntl } from 'react-intl'
import { Route, Switch } from 'react-router-dom'
import urljoin from 'url-join'
import ServiceWorkflow from './AddNewService/ServiceWorkflow'
import NotFound from '../NotFound'
import AddNewService from './AddNewService/AddNewService'
import BillConfiguration from './BillConfigurations/BillConfiguration'
import Brand from './Brand/Brand'
import ChallanConfigurations from './ChallanConfigurations/ChallanConfigurations'
import Colours from './Colours/Colours'
import EmailAndMobileNotificationConfiguration from './EmailAndMobileNotificationConfiguration/EmailAndMobileNotificationConfiguration'
import GarmentReturnCause from './GarmentReturnCause/GarmentReturnCause'
import GarmentsManagement from './GarmentsManagement/GarmentsManagement'
import HolidayManagementContainer from './HolidayManagement/HolidayManagementContainer'
import PriceList from './PriceList/PriceList'
import QrTagConfigurations from './QrTagConfiguration/QrTagConfigurations'
import SetGarmentSequence from './SetGarmentSequence/SetGarmentSequence'
import StoreInformation from './StoreInformation/StoreInfromation'
import AddNewGarment from './GarmentsManagement/AddNewGarment'
import ServiceSequenceContainer from './ServiceSequence/ServiceSequenceContainer'
import Tier from './Tier/Tier'
import Groups from "./Groups/Groups";

const MasterDataSection: FC = () => {
  const intl = useIntl()
  const masterData = '/master-data/'
  const customerPath = (id: string) => urljoin(masterData, id)
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.masterData)} />
      <Switch>
        <Route
          exact
          path={customerPath('/service-sequence')}
          component={ServiceSequenceContainer}
        />
        <Route
          path={customerPath('/store-information/add-new-service')}
          component={AddNewService}
        />
        <Route
          path={customerPath('/store-information/edit-service/:id')}
          component={AddNewService}
        />
        <Route
          exact
          path={customerPath('/store-information/workflow')}
          component={ServiceWorkflow}
        />

        <Route
          path={customerPath('/store-information/')}
          component={StoreInformation}
        />

        <Route path={customerPath('/price-list/')} component={PriceList} />
        <Route path={customerPath('/colours/')} component={Colours} />
        <Route
          path={customerPath('/garment-return-cause/')}
          component={GarmentReturnCause}
        />
        <Route
          path={customerPath('/set-garment-sequence')}
          component={SetGarmentSequence}
        />
        <Route path={customerPath('/brand')} component={Brand} />
        <Route
          exact
          path={customerPath('/garments-management/add-garment')}
          component={AddNewGarment}
        />
        <Route
          path={customerPath('/garments-management/edit-garment/:id')}
          component={AddNewGarment}
        />
        <Route
          path={customerPath('/garments-management')}
          component={GarmentsManagement}
        />
        <Route
          path={customerPath('/holiday-management')}
          component={HolidayManagementContainer}
        />
        <Route
          path={customerPath('/qr-tag-configurations')}
          component={QrTagConfigurations}
        />
        <Route
          path={customerPath('/bill-configuration')}
          component={BillConfiguration}
        />
        <Route
          path={customerPath('challan-configurations')}
          component={ChallanConfigurations}
        />
        <Route
          path={customerPath('email-and-mobile-notification-configuration')}
          component={EmailAndMobileNotificationConfiguration}
        />
        <Route
          path={customerPath('tier')}
          component={Tier}
          />
          <Route
          path={customerPath("/groups")}
          component={Groups}
        />
        <Route component={NotFound} />
      </Switch>
    </>
  )
}

export default MasterDataSection
