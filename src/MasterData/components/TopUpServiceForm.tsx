import {
  Box,
  Grid,
  Stack,
  Typography,
  Checkbox,
  FormControlLabel
} from '@mui/material'
import ButtonMui from '@saleor/components/ButtonMui/ButtonMui'
import CustomSelect from '@saleor/components/CustomSelect/CustomSelect'
import CustomSelectNew from '@saleor/components/CustomSelect/CustomSelectNew'
import InputTextMui from '@saleor/components/InputTextMui/InputTextMui'
import useFormValidate from '@saleor/hooks/useFormValidate'
import useNotifier from '@saleor/hooks/useNotifier'
import React, { FC, useState } from 'react'
import { useHistory } from 'react-router'
import InActivePopUp from './InActivePopUp'

import {
  useCreateTopUpService,
  useUpdateTopUpService
} from '../AddNewService/mutations'
import { storeInfoRoute } from '../constants'

type data =
  | string
  | {
      key: string
      value: string
    }
interface topUpServiceTypes {
  id?: string
  serviceType: string
  name: string
  primaryServices: string[]
  serviceCharge: string
  serviceChargeType: string
}
interface topUpServiceFormTypes {
  services: data[]
  type: string
  close?: () => void
  formData?: topUpServiceTypes
  serviceListRefetch?: () => void
  serviceId?: string
  setFormData: any
  primaryServiceListQueryObject: any
}

const TopUpServiceForm: FC<topUpServiceFormTypes> = ({
  services,
  formData,
  serviceId,
  setFormData,
  primaryServiceListQueryObject
}) => {
  const notify = useNotifier()
  const history = useHistory()
  const [inactivePopupOpen, setInactivePopupOpen] = useState(false)

  const serviceChargesDiscountOptions: data[] = [
    { key: 'Flat', value: 'FLAT' },
    { key: 'Percentage', value: 'PERCENTAGE' }
  ]

  const { errors, validate } = useFormValidate(formData, [
    { key: 'name', title: 'Service Name' },
    {
      key: 'primaryServices',
      title: 'Primary Service'
    },
    {
      key: 'serviceCharge',
      title: 'Service Charges'
    },
    {
      key: 'serviceChargeType',
      title: 'Service Charges Discount'
    }
  ])

  const [createTopUpService, { loading: createTopUpServiceLoading }] =
    useCreateTopUpService({
      onCompleted: (data: any) => {
        if (data?.serviceCreate?.serviceErrors?.length > 0) {
          notify({
            status: 'error',
            text: data.serviceCreate.serviceErrors[0]?.message
          })
        } else {
          notify({
            status: 'success',
            text: 'Top-Up Service Created Successfully'
          })
          setFormData({
            serviceType: 'TOPUP',
            name: '',
            primaryServices: [],
            serviceCharge: '',
            serviceChargeType: 'FLAT'
          })
          history.push(storeInfoRoute)
        }
      }
    })

  const standardTextStyle = {
    fontFamily: 'Poppins, sans-serif',
    fontSize: '16px',
    fontWeight: 400,
    color: 'rgba(0, 0, 0, 1)'
  }
  const [updateTopUpService, { loading: updateTopUpServiceLoading }] =
    useUpdateTopUpService({
      onCompleted: (data: any) => {
        if (data?.serviceCreate?.serviceErrors?.length > 0) {
          notify({
            status: 'error',
            text: data.serviceCreate.serviceErrors[0]?.message
          })
        } else {
          notify({
            status: 'success',
            text: 'Top-Up Service Updated Successfully'
          })
          history.push(storeInfoRoute)
        }
      }
    })

  const handleTopUpService = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object?.keys(validationErrors)?.length === 0) {
      if (serviceId) {
        const { serviceType, clientIds, id, ...topUpData } = formData
        updateTopUpService({
          variables: {
            updateTopUpServiceId: id,
            updateTopUpServiceInput: topUpData
          }
        })
      } else {
        const { serviceType, clientIds, id, ...topUpData } = formData
        createTopUpService({
          variables: {
            topupServiceCreateInput: topUpData
          }
        })
      }
    }
  }

  return (
    <form onSubmit={handleTopUpService}>
      <Stack spacing={2}>
        <Box>
          <Typography
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px !important',
              fontWeight: '400 !important',
              color: 'rgba(0, 0, 0, 1)',
              marginBottom: '5px'
            }}
          >
            Service Name
          </Typography>
          <InputTextMui
            onChange={event => {
              {
                errors.name = ''
                setFormData(prevData => ({
                  ...prevData,
                  name: event.target.value
                }))
              }
            }}
            placeholder='Enter'
            variant='outlined'
            fullWidth
            disabled={serviceId}
            value={formData?.name}
            sx={{
              width: '100%',
              marginRight: 0,
              '& .MuiInputBase-input': {
                fontFamily: 'Poppins, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                '::placeholder': {
                  color: 'rgba(102, 102, 102, 1) !important'
                }
              }
            }}
          />
          {errors?.name ? (
            <Typography color='error'>{errors?.name}</Typography>
          ) : (
            <></>
          )}
        </Box>
        <Box>
          <Typography
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '16px !important',
              fontWeight: '400 !important',
              color: 'rgba(0, 0, 0, 1)',
              marginBottom: '5px'
            }}
          >
            Select Primary Service (Multiple Selection Allowed)
          </Typography>

          <CustomSelectNew
            fullWidth
            isCheckbox
            multiSelect
            options={services}
            queryObject={primaryServiceListQueryObject}
            infiniteScroll
            value={formData?.primaryServices ?? []}
            handleChange={event => {
              const value = event.target.value
              const selectedValues = Array.isArray(value) ? value : [value]
              setFormData(prevData => ({
                ...prevData,
                primaryServices: selectedValues
              }))
            }}
            sx={{
              '& .MuiSelect-select': {
                fontFamily: 'Poppins, sans-serif',
                fontSize: '16px',
                fontWeight: 400
              },
              '& .MuiListItem-root': {
                fontFamily: 'Poppins, sans-serif'
              }
            }}
          />

          {errors?.primaryServices ? (
            <Typography color='error'>{errors?.primaryServices}</Typography>
          ) : (
            <></>
          )}
        </Box>

        <Box>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '16px !important',
                  fontWeight: '400 !important',
                  color: 'rgba(0, 0, 0, 1)',
                  mb: 0.5
                }}
              >
                Service Charges
              </Typography>

              {/* Row container for full width side-by-side inputs */}
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <InputTextMui
                    fullWidth
                    placeholder='Enter'
                    variant='outlined'
                    disabled={serviceId}
                    value={formData?.serviceCharge}
                    onChange={event => {
                      errors.serviceCharge = ''
                      const newValue = event.target.value.replace(/\D/g, '')
                      setFormData(prev => ({
                        ...prev,
                        serviceCharge: newValue
                      }))
                    }}
                    endAdornment={
                      <Typography
                        sx={{
                          fontFamily: 'Poppins',
                          fontWeight: 600,
                          fontSize: 16,
                          color: 'rgba(0, 0, 0, 1)'
                        }}
                      >
                        %
                      </Typography>
                    }
                    sx={{
                      '& .MuiInputBase-input': {
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '16px',
                        fontWeight: 400,
                        '::placeholder': {
                          color: 'rgba(102, 102, 102, 1) !important'
                        }
                      }
                    }}
                  />
                </Grid>

                <Grid item xs={6}>
                  <InputTextMui
                    fullWidth
                    placeholder='Enter'
                    variant='outlined'
                    disabled={serviceId}
                    value={formData?.serviceChargeType}
                    onChange={event => {
                      errors.serviceChargeType = ''
                      const newValue = event.target.value.replace(/\D/g, '')
                      setFormData(prev => ({
                        ...prev,
                        serviceChargeType: newValue
                      }))
                    }}
                    endAdornment={
                      <Typography
                        sx={{
                          fontFamily: 'Poppins',
                          fontWeight: 600, 
                          fontSize: 16,
                          color: 'rgba(0, 0, 0, 1)'
                        }}
                      >
                        Flat
                      </Typography>
                    }
                    sx={{
                      '& .MuiInputBase-input': {
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '16px',
                        fontWeight: 400,
                        '::placeholder': {
                          color: 'rgba(102, 102, 102, 1) !important'
                        }
                      }
                    }}
                  />
                  {/* <CustomSelect
  fullWidth
  options={serviceChargesDiscountOptions}
  value={formData?.serviceChargeType || ''}
  onChange={event => {
    errors.serviceChargeType = ''
    setFormData(prev => ({
      ...prev,
      serviceChargeType: event.target.value
    }))
  }}
/>
{errors?.serviceChargeType && (
  <Typography color="error">{errors.serviceChargeType}</Typography>
)} */}

                </Grid>
              </Grid>

              {errors?.serviceChargeType && (
                <Typography color='error' sx={{ mt: 0.5 }}>
                  {errors.serviceChargeType}
                </Typography>
              )}
            </Grid>
          </Grid>
        </Box>

        {/* ================================================================== */}
        {/* ACTIVE STATUS CHECKBOX - Checkbox to enable/disable service */}

        <Box sx={{ mt: 2, width: '100%' }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={formData?.isActive ?? true}
                onChange={event => {
                  if (!event.target.checked) {
                    // user trying to deactivate → open confirmation popup
                    setInactivePopupOpen(true)
                  } else {
                    // directly activate
                    setFormData(prev => ({ ...prev, isActive: true }))
                  }
                }}
                sx={{
                  color: '#B0B0B0',
                  '&.Mui-checked': {
                    color: 'rgba(231,122,80,1)'
                  }
                }}
              />
            }
            label={<Typography sx={standardTextStyle}>Active</Typography>}
          />
        </Box>
      </Stack>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row-reverse',
          mt: 2,
          mb: 2,
          gap: 2,
          width: '100%'
        }}
      >
        <ButtonMui
          buttonType='primary'
          onClick={handleTopUpService}
          disabled={
            serviceId ? updateTopUpServiceLoading : createTopUpServiceLoading
          }
          sx={{
            width: '5.25rem',
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            fontWeight: 700
          }}
        >
          {serviceId ? 'Update' : 'Save'}
        </ButtonMui>
        <ButtonMui
          buttonType='secondary'
          onClick={() => {
            history.push(storeInfoRoute)
          }}
          disabled={
            serviceId ? updateTopUpServiceLoading : createTopUpServiceLoading
          }
          sx={{
            background: '#fff',
            border: '1px solid rgba(0, 0, 0, 1)',
            borderRadius: '0.7rem',
            color: 'rgba(0, 0, 0, 1)',
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
            fontWeight: 700
          }}
        >
          Cancel
        </ButtonMui>
      </Box>
      <InActivePopUp
        open={inactivePopupOpen}
        onClose={() => setInactivePopupOpen(false)}
        onConfirm={() => {
          setFormData(prev => ({ ...prev, isActive: false })) // deactivate confirmed
          setInactivePopupOpen(false)
        }}
      />
    </form>
  )
}

export default TopUpServiceForm
