import React from 'react'
import { useIntl } from 'react-intl'
import urlJoin from 'url-join'
import { sectionNames } from '@saleor/intl'
import { WindowTitle } from '../components/WindowTitle'
import { Route, Switch } from 'react-router-dom'
import StoresList from './StoresList'
import SubscriptionDetials from './SubscriptionDetails/SubscriptionDetials'

import StoreManagementContainer from './StoreManagementContainer'
import MasterStoreConfig from './StoreCreation/MasterStoreConfig'
import Test from './StoreCreation/Test'

const StoreManagement = () => {
  const intl = useIntl()
  const storeManagement = '/store-management/'

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.storeManagement)} />
      <Switch>
        
        <Route exact path={storeManagement} component={StoresList} />
      
        <Route
          exact
          path={`${storeManagement}subscription-details/`}
          component={SubscriptionDetials}
        />
          <Route
          exact
          path={`${storeManagement}master-store-configuration/`}
          component={MasterStoreConfig}
        />
        <Route path={storeManagement} component={StoreManagementContainer} />
      </Switch>
    </>
  )
}

export default StoreManagement
