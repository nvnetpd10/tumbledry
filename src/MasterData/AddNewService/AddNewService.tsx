import { Box, Stack, Typography, Avatar, useTheme, Button } from '@mui/material'
import { CaretRight, Plus } from '@phosphor-icons/react'
import LoginLoading from '@saleor/auth/components/LoginLoading/LoginLoading'
import CustomSelectNew from '@saleor/components/CustomSelect/CustomSelectNew'
import NotFound from '@saleor/NotFound'
import { ServiceTypeFilterEnum } from '@saleor/types/globalTypes'
import { debounce } from 'lodash'
import React, { FC, useState } from 'react'
import { useParams, useHistory } from 'react-router'
import { Pencil, PencilSimple } from '@phosphor-icons/react'
import PrimaryServiceForm from '../components/PrimaryServiceForm'
import SubServiceForm from '../components/SubServiceForm'
import TopUpServiceForm from '../components/TopUpServiceForm'
import { RiPencilFill } from "react-icons/ri";

import {
  useServiceList,
  useServiceListDropdown,
  useStoreList,
  useUnitIds
} from './queries'

interface AddNewServiceProps {
  defaultData?: any
  close?: () => void
  type?: string
  serviceListRefetch?: () => void
}

const AddNewService: FC<AddNewServiceProps> = ({
  defaultData,
  close,
  type = 'add',
  serviceListRefetch
}) => {
  const history = useHistory()
  const theme = useTheme()
  const [formData, setFormData] = useState({})
  const ALL_STORE = 'All Store Selected'
  const [selectedStores, setSelectedStores] = useState([
    { key: ALL_STORE, value: ALL_STORE }
  ])
  const { id: serviceId } = useParams()

  const storeListQueryObject = useStoreList({
    variables: {
      first: 10,
      ...(serviceId ? { serviceId } : {})
    }
  })

  const {
    data,
    loading: storeListLoading,
    refetch: storeListRefetch,
    error
  } = storeListQueryObject

  const stores = React.useMemo(() => {
    const baseList =
      data?.clients?.edges?.map(item => ({
        key: item?.node?.clientCode,
        value: item?.node?.id
      })) || []
    return baseList
  }, [data])

  const UnitList = useUnitIds({
    displayLoader: true,
    variables: {
      first: 50
    }
  })
  const measurementUnits =
    UnitList?.data?.supportedUnits?.edges?.map((item: any) => ({
      key: item?.node?.name,
      value: item?.node?.id
    })) || []

  const {
    data: serviceListData,
    loading: serviceListLoading,
    error: serviceListError
  } = useServiceList({
    displayLoader: true,
    variables: {
      first: 1,
      filter: {
        id: serviceId
      },
      storeFirst: 100
    },
    skip: !serviceId,
    onCompleted: data => {
      if (serviceId) {
        const service = data?.serviceUnits?.edges[0]?.node
        const temp = {}
        if (
          ServiceTypeFilterEnum[service.serviceType] ===
          ServiceTypeFilterEnum.TOP_UP
        ) {
          temp.id = serviceId
          temp.serviceType =
            service.serviceType === ServiceTypeFilterEnum.TOP_UP &&
            ServiceTypeFilterEnum.TOP_UP
          temp.name = service.name
          temp.serviceCharge = parseInt(service.serviceCharge)
          temp.serviceChargeType =
            service.serviceChargeType.toUpperCase() || 'FLAT'
          temp.primaryServices = service.parentServices.map(
            (item: any) => item?.id
          )
        } else if (
          ServiceTypeFilterEnum[service.serviceType] ===
          ServiceTypeFilterEnum.SUB_SERVICE
        ) {
          temp.id = serviceId
          temp.serviceType =
            service.serviceType === ServiceTypeFilterEnum.SUB_SERVICE &&
            ServiceTypeFilterEnum.SUB_SERVICE
          temp.parentServiceIds = service.parentService?.id || ''
          temp.name = service.name
          temp.unitId = service.unit.id
          temp.serviceCode = service.serviceCode
          temp.tat = parseInt(service.tat)
          temp.tatExpress = parseInt(service.tatExpress)
          temp.serviceRate = parseInt(service.serviceCharge)
          temp.thumbnail = service.thumbnail?.url
          setSelectedStores(prev =>
            service?.serviceUnitsClient?.edges?.length > 0
              ? service?.serviceUnitsClient?.edges?.map(item => ({
                  key: item?.node?.store?.clientCode,
                  value: item?.node?.store?.id
                }))
              : prev
          )
        } else if (
          ServiceTypeFilterEnum[service.serviceType] ===
          ServiceTypeFilterEnum.PRIMARY
        ) {
          temp.id = serviceId
          temp.serviceType =
            service.serviceType === ServiceTypeFilterEnum.PRIMARY &&
            ServiceTypeFilterEnum.PRIMARY
          temp.name = service.name
          temp.unitId = service.unit.id
          temp.serviceCode = service.serviceCode
          temp.tat = parseInt(service.tat)
          temp.tatExpress = parseInt(service.tatExpress)
          temp.serviceRate = parseInt(service.serviceCharge)
          temp.thumbnail = service.thumbnail?.url
          setSelectedStores(prev =>
            service?.serviceUnitsClient?.edges?.length > 0
              ? service?.serviceUnitsClient?.edges?.map(item => ({
                  key: item?.node?.store?.clientCode,
                  value: item?.node?.store?.id
                }))
              : prev
          )
        }
        setFormData(temp)
      }
    }
  })

  const ServiceListDropdown = useServiceListDropdown({
    displayLoader: true,
    variables: {
      first: 50,
      filter: {
        serviceType: 'PRIMARY'
      }
    }
  })

  const services =
    ServiceListDropdown?.data?.serviceUnits?.edges?.map((item: any) => ({
      key: item?.node?.name,
      value: item?.node?.id
    })) || []

  const serviceTypeOptions = [
    { key: 'Primary', value: ServiceTypeFilterEnum.PRIMARY },
    { key: 'Top-Up', value: ServiceTypeFilterEnum.TOP_UP },
    { key: 'Sub-Service', value: ServiceTypeFilterEnum.SUB_SERVICE }
  ]
  const serviceTypeInEditMode = serviceTypeOptions?.find(
    item => item?.key === defaultData?.serviceType
  )

  const [serviceType, setServiceType] = useState<string>(
    serviceTypeInEditMode?.value ? serviceTypeInEditMode?.value : 'PRIMARY'
  )

  const debouncedFetch = React.useCallback(
    debounce((searchValue: string) => {
      storeListRefetch({ first: 10, filter: { search: searchValue } })
    }, 300),
    []
  )

  const handleStoreSearchChange = (inputValue: string) => {
    debouncedFetch(inputValue)
  }

  const handleStoreChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const selectedValues = event.target.value as string[]
    const allOptions = event.options
    let finalSelection

    if (!Array.isArray(selectedValues) || selectedValues.length === 0) {
      finalSelection = [{ key: ALL_STORE, value: ALL_STORE }]
    } else if (
      selectedValues.includes(ALL_STORE) &&
      (selectedValues.length === 1 ||
        selectedValues[selectedValues.length - 1] === ALL_STORE)
    ) {
      finalSelection = [{ key: ALL_STORE, value: ALL_STORE }]
    } else {
      const filteredValues = selectedValues.filter(v => v !== ALL_STORE)
      finalSelection =
        allOptions.filter(opt => filteredValues.includes(opt.value)) || []
    }

    setSelectedStores(finalSelection)
  }

  const renderForm = (service: string) => {
    switch (service) {
      case ServiceTypeFilterEnum.TOP_UP:
        return (
          <TopUpServiceForm
            services={services}
            type={type}
            close={close}
            formData={formData}
            serviceListRefetch={serviceListRefetch}
            serviceId={serviceId}
            setFormData={setFormData}
            selectedStores={selectedStores}
            setSelectedStores={setSelectedStores}
            primaryServiceListQueryObject={ServiceListDropdown}
          />
        )
      case ServiceTypeFilterEnum.SUB_SERVICE:
        return (
          <SubServiceForm
            storeList={stores}
            services={services}
            measurementUnits={measurementUnits}
            close={close}
            formData={formData}
            serviceListRefetch={serviceListRefetch}
            setFormData={setFormData}
            serviceId={serviceId}
            selectedStores={selectedStores}
            setSelectedStores={setSelectedStores}
            handleStoreChange={handleStoreChange}
            handleStoreSearchChange={handleStoreSearchChange}
            storeListQueryObject={storeListQueryObject}
          />
        )
      default:
        return (
          <PrimaryServiceForm
            storeList={stores}
            measurementUnits={measurementUnits}
            close={close}
            formData={formData}
            setFormData={setFormData}
            serviceId={serviceId}
            selectedStores={selectedStores}
            setSelectedStores={setSelectedStores}
            handleStoreChange={handleStoreChange}
            handleStoreSearchChange={handleStoreSearchChange}
            storeListQueryObject={storeListQueryObject}
          />
        )
    }
  }

  const Heading = (serviceType: string) => {
    switch (serviceType) {
      case ServiceTypeFilterEnum.SUB_SERVICE:
        return 'Sub-Service'
      case ServiceTypeFilterEnum.TOP_UP:
        return 'Top-Up'
      default:
        return 'Service'
    }
  }

  const handleViewEditWorkflow = () => {
    history.push('/master-data/store-information/workflow')
  }
  const handleAddServiceClick = () => {
    history.push('/master-data/store-information/add-new-service')
  }

  return (
    <>
      {serviceId && serviceListLoading ? (
        <LoginLoading />
      ) : serviceListError ? (
        <NotFound />
      ) : (
        <Box
          sx={{
            backgroundColor: '#fff',
            padding: 0, // Removed all padding
            margin: 0, // Removed all margin
            borderRadius: '1rem',
            width: '100%'
          }}
        >
          {/* Header Section with Buttons - Left Aligned */}
          <Box
            sx={{
              marginBottom: '1.5rem',
              marginLeft: 0, // Force left alignment
              paddingLeft: 0 // Force left alignment
            }}
          >
            <Stack
              direction='row'
              spacing={2}
              sx={{
                display: 'flex',
                justifyContent: 'flex-start', // Force left alignment
                alignItems: 'flex-start', // Force left alignment
                marginLeft: 0,
                paddingLeft: 0
              }}
            >
              <Button
                onClick={handleAddServiceClick}
                sx={{
                  border: '1px solid #E77A50',
                  color: '#E77A50',
                  borderRadius: '10px',
                  padding: '8px 20px',
                  fontSize: '14px',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontFamily: 'Poppins',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  backgroundColor: '#FFECE6',
                  minWidth: '260px', // 👈 same width
                  '&:hover': {
                    backgroundColor: '#FFECE6',
                    border: '1px solid #E77A50'
                  }
                }}
              >
                Add New Services <Plus size={21} weight='bold' />
              </Button>

              <Button
                onClick={handleViewEditWorkflow}
                sx={{
                  border: '1px solid #E77A50',
                  color: '#E77A50',
                  borderRadius: '10px',
                  padding: '8px 20px',
                  fontSize: '14px',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontFamily: 'Poppins',

                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  backgroundColor: '#FFECE6',
                  minWidth: '260px', // 👈 same width
                  '&:hover': {
                    backgroundColor: '#FFECE6',
                    border: '1px solid #E77A50'
                  }
                }}
              >
                <RiPencilFill size={25}  color='#E77A50' />
                View / Edit Service Workflow
              </Button>
            </Stack>
          </Box>

          {/* Form Section - Left Aligned */}
          <Stack
            spacing={3}
            sx={{
              padding: 0, // Remove all padding
              margin: 0, // Remove all margin
              borderRadius: '1rem',
              alignItems: 'flex-start', // Left align all content
              width: '100%'
            }}
          >
            <Stack
              spacing={2}
              sx={{
                width: '100%',
                alignItems: 'flex-start', // Left align all content
                paddingLeft: 0, // Force remove left padding
                marginLeft: 0 // Force remove left margin
              }}
            >
              {/* Service Type Section - Left Aligned */}
              <Box
                sx={{
                  width: '100%',
                  textAlign: 'left', // Force left alignment
                  alignItems: 'flex-start',
                  paddingLeft: 0, // Remove padding
                  marginLeft: 0 // Remove margin
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '16px !important',
                    fontWeight: '400 !important',
                    color: 'rgba(0, 0, 0, 1)',
                    marginBottom: '5px',
                    textAlign: 'left', // Force left alignment
                    paddingLeft: 0, // Remove padding
                    marginLeft: 0 // Remove margin
                  }}
                >
                  Service Type
                </Typography>
                <CustomSelectNew
                  fullWidth
                  options={serviceTypeOptions}
                  value={formData.serviceType || 'PRIMARY'}
                  isRadio
                  handleChange={e => {
                    setFormData(prev => ({
                      ...prev,
                      serviceType: e.target.value
                    }))
                  }}
                  disabled={serviceId}
                  sx={{
                    '& .MuiInputBase-input': {
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '14px !important',
                      fontWeight: '400 !important',
                      color: 'rgba(0, 0, 0, 1) !important'
                    },
                    '& .MuiSelect-select': {
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '14px !important',
                      fontWeight: '400 !important',
                      color: 'rgba(0, 0, 0, 1) !important'
                    }
                  }}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        '& .MuiMenuItem-root': {
                          color: 'rgba(0, 0, 0, 1) !important',
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: '14px',
                          fontWeight: 400
                        }
                      }
                    }
                  }}
                />
              </Box>

              {/* Form Content - Left Aligned */}
              <Box
                sx={{
                  width: '100%',
                  paddingLeft: 0,
                  marginLeft: 0,
                  color: 'rgba(0, 0, 0, 1) !important', // Set font color
                  '& > *': {
                    marginLeft: 0,
                    paddingLeft: 0,
                    alignItems: 'flex-start',
                    color: 'rgba(0, 0, 0, 1)' // Ensure children inherit color
                  }
                }}
              >
                {renderForm(formData.serviceType || 'PRIMARY')}
              </Box>
            </Stack>
          </Stack>
        </Box>
      )}
    </>
  )
}

export default AddNewService
