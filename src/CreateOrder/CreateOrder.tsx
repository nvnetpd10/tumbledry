import { useCallback, useState } from 'react'
import {
  Box,
  Grid,
  Skeleton,
  Typography,
  ListItem,
  ListItemText,
  CircularProgress
} from '@mui/material'
import { makeStyles } from '@material-ui/core/styles'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import React from 'react'
import { useLocation } from 'react-router'
import useRouter from 'use-react-router'
import { CaretRight, Plus } from '@phosphor-icons/react'
import OrderSummary from './OrderSummary'
import CarpetService from './Services/Carpet/CarpetService'
import CleaningService from './Services/Cleaning/CleaningService'
import CurtainsService from './Services/Curtains/CurtainsService'
import LaundryService from './Services/Laundry/LaundryService'
import ShoesService from './Services/Shoes/ShoesService'
import SteamIronService from './Services/SteamIron/SteamIronService'
import useCheckout from '@saleor/hooks/useCheckout'
import { SERVICESLUG } from './constant'
import {
  orderServices_serviceUnits_edges,
  orderServices_serviceUnits_edges_node_children_edges
} from '@saleor/containers/CheckoutState/types/orderServices'
import ScreenLoader from '@saleor/components/ScreenLoader'
import OrderCart from '@saleor/components/OrderCart'
import SearchBarCreateOrder from '@saleor/CreateOrder/SearchBarCreateOrder'
import { garmentListing } from '@saleor/CreateOrder/queries'
import debounce from 'lodash-es/debounce'
import { useLazyQuery } from 'react-apollo'
import {
  garmentlisting,
  garmentlisting_garments_edges,
  garmentlistingVariables
} from '@saleor/CreateOrder/types/garmentlisting'
import ButtonMui from '@saleor/components/ButtonMui'
import CreateOrderGarmentSearchList from './components/CreateOrderGarmentSearchList'

const defaultButtonStyle = {
  borderRadius: '12px',
  marginLeft: '0px !important',
  padding: '10px 14px',
  width: '8rem',
  fontSize: '12px',
  cursor: 'pointer'
}

const useStyles = makeStyles(
  theme => ({
    selectedTap: {
      ...defaultButtonStyle,
      color: 'white',
      border: 'none',
      backgroundColor: theme.palette.primary.main,
      '@media (max-width:600px)': {
        width: '130px', // Fixed width for mobile screens
        height: '60px' // Fixed height for mobile screens
      }
    },
    unselectedTap: {
      ...defaultButtonStyle,
      color: 'black',
      backgroundColor: 'rgba(247, 250, 255, 1)',
      border: '1px solid rgba(176, 176, 176, 1)',
      '@media (max-width:600px)': {
        width: '130px',
        height: '60px'
      }
    },

    containerGrid: {
      marginTop: `${theme.spacing(2)} !important`
    },

    categoryList: {
      [theme.breakpoints.down('sm')]: {
        order: 1
      }
    },
    productContainer: {
      [theme.breakpoints.down('sm')]: {
        order: 2 // Appear above OrderCart on smaller screens
      }
    },
    cardImage: {
      borderRadius: 8,
      width: 35,
      height: 35,
      [theme.breakpoints.down('sm')]: {
        width: 25,
        height: 25
      }
    },
    orderCart: {
      [theme.breakpoints.down('sm')]: {
        order: 3
      }
    },
    productName: {
      fontWeight: 700,
      fontSize: '14px !important',
      lineHeight: '21px !important',
      textAlign: 'start',
      [theme.breakpoints.down('sm')]: {
        fontSize: '12px'
      }
    },
    productPrice: {
      color: 'rgba(128, 125, 126, 1)',
      fontSize: '14px !important',
      margin: '4px 2px !important',
      [theme.breakpoints.down('sm')]: {
        fontSize: '12px',
        margin: '2px 1px'
      }
    },
    atcButton: {
      fontSize: '10px !important',
      padding: '4px 10px !important',
      cursor: 'pointer',
      borderRadius: '8px',
      backgroundColor: 'rgba(213, 255, 33, 1) !important',
      minWidth: '6rem !important',
      [theme.breakpoints.down('sm')]: {
        fontSize: '9px !important',
        width: '90px !important',
        height: '28px',
        padding: '0'
      }
    },
    orderSummary: {
      [theme.breakpoints.up('md')]: {
        marginTop: 0
      },
      marginTop: `${theme.spacing(2)} !important`
    }
  }),
  { name: 'CreateOrder' }
)

const CreateOrderRender = (service?: string) => {
  switch (service) {
    case SERVICESLUG.CLEANING:
      return <CleaningService />
    case SERVICESLUG.STEMIRON:
      return <SteamIronService />
    case SERVICESLUG.SHOES:
      return <ShoesService />
    case SERVICESLUG.CARPET:
      return <CarpetService />
    case SERVICESLUG.CURTAIN:
      return <CurtainsService />
    default:
      return <LaundryService />
  }
}

const CreateOrder = () => {
  const classes = useStyles()
  const [searchValue, setSearchValue] = useState<string>('')
  const { history } = useRouter()
  const {
    serviceLoading,
    serviceData,
    selectedService,
    setSelectedService,
    checkoutScreenLoading
  } = useCheckout()

  const services = serviceData?.serviceUnits?.edges || []
  const subServices =
    services?.find(item => item?.node?.id === selectedService?.primary)?.node
      ?.children?.edges || []
  const route = useLocation()
  // const handleOnChange = e => {
  //   const updatedSelectedCategory = { ...selectedCategory };
  //   const value = e.target.value;
  //   const findSelectedCategory: any = productData?.find(
  //     item => item.category === selectedCategory.category
  //   );
  //   const filterProducts: any = findSelectedCategory.data.filter(item =>
  //     item.name.toLowerCase().includes(value.toLowerCase())
  //   );
  //   handleCategory({ ...updatedSelectedCategory, data: filterProducts });
  // };

  const handleServices = (item: orderServices_serviceUnits_edges) => {
    const serviceId: string = item?.node?.id
    let slug: string = item?.node?.category?.slug
    const serviceName: string = item?.node?.category?.name
    if (item?.node?.children?.edges?.length) {
      const subServiceId: string = item?.node?.children?.edges[0]?.node?.id
      let subServiceSlug = item?.node?.children?.edges[0]?.node?.category?.slug
      setSelectedService({
        primary: serviceId,
        subService: subServiceId,
        serviceName,
        slug,
        subServiceSlug
      })
      const searchParams = new URLSearchParams(window.location.search)
      searchParams.set('service', serviceId)
      searchParams.set('subService', subServiceId)
      history.replace(`?${searchParams.toString()}`)
    } else {
      setSelectedService({
        primary: serviceId,
        subService: null,
        serviceName,
        slug,
        subServiceSlug: null
      })
      const searchParams = new URLSearchParams(window.location.search)
      searchParams.set('service', serviceId)
      searchParams.delete('subService')
      history.replace(`?${searchParams.toString()}`)
    }
  }
  const handleSubService = (
    item: orderServices_serviceUnits_edges_node_children_edges
  ) => {
    const subServiceId: string = item?.node?.id
    const subServiceSlug: string = item?.node?.category?.slug
    setSelectedService({
      ...selectedService,
      subService: subServiceId,
      subServiceSlug
    })
    history.replace(
      `?service=${selectedService?.primary}&subService=${subServiceId}`
    )
    // handleSetSelectedSubService(item.id);
    // handleSetOrder([]);
    // handleCartSubItems([]);
  }

  const [
    searchGarmentList,
    { data: searchedGarmentList, loading: searchedGarmentLoading }
  ] = useLazyQuery<garmentlisting, garmentlistingVariables>(garmentListing)

  const debouncedSearch = useCallback(
    debounce((searchValue: string) => {
      setSearchValue(searchValue)
      searchGarmentList({
        variables: {
          first: 10,
          filter: {
            ...(searchValue && { search: searchValue })
          }
        }
      })
    }, 500),
    []
  )

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.trim()
    debouncedSearch(value)
  }

  if (serviceLoading) {
    return <CreateOrder.Skeleton />
  }

  return (
    <>
      {checkoutScreenLoading ? <ScreenLoader /> : <></>}
      <Container
        maxWidth='xl'
        sx={{
          alignItems: 'start',
          background: 'white',
          paddingTop: '1rem',
          borderRadius: '24px',
          border: '1px solid #E7E7E7'
        }}
      >
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}
          mb={1}
        >
          {' '}
          {/* {route.pathname === "/create-orders" ? "Create Order" : "Edit Order"} */}
          <Typography sx={{ fontSize: '1rem', fontWeight: 500 }}>
            Order Management
          </Typography>
          <CaretRight color='#737373' weight='fill' />
          <Typography sx={{ fontSize: '1rem', fontWeight: 700 }}>
            Create order
          </Typography>
        </Box>
        <Stack
          direction='row'
          spacing={{ xs: 0, md: 2 }}
          sx={{
            display: {
              xs: 'grid', // Use grid for small screens
              md: 'flex' // Use flex for medium and larger screens
            },
            alignItems: {
              xs: 'start',
              md: 'center'
            },
            flexWrap: {
              md: 'wrap'
            },
            gap: '12px',
            marginTop: '20px',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)' // 2 columns for small screens
            }
          }}
        >
          {services?.map(item => (
            <button
              onClick={() => {
                handleServices(item)
              }}
              className={
                selectedService?.primary === item?.node?.id
                  ? classes.selectedTap
                  : classes.unselectedTap
              }
            >
              {item?.node?.name}
            </button>
          ))}
        </Stack>
        {subServices?.length ? (
          <Stack
            direction='row'
            spacing={{ xs: 0, md: 2 }}
            sx={{
              display: {
                xs: 'grid', // Use grid for small screens
                md: 'flex' // Use flex for medium and larger screens
              },
              alignItems: {
                xs: 'start',
                md: 'center'
              },
              flexWrap: {
                md: 'wrap'
              },
              gap: '10px',
              marginTop: '10px',
              marginBottom: '1rem',
              paddingTop: '12px',
              gridTemplateColumns: {
                xs: 'repeat(2, 1fr)' // 2 columns for small screens
              }
            }}
          >
            {subServices.map(item => (
              <button
                onClick={() => {
                  handleSubService(item)
                }}
                style={{
                  whiteSpace: 'nowrap', // keep text in one line
                  padding: '10px 16px', // add more padding so text has space
                  minWidth: '11rem' // optional: ensures consistent size but flexible
                }}
                className={
                  selectedService?.subService === item?.node?.id
                    ? classes.selectedTap
                    : classes.unselectedTap
                }
              >
                {item?.node?.name}
              </button>
            ))}
          </Stack>
        ) : (
          <></>
        )}

        <Box sx={{ marginTop: '1.5rem' }}>
          <SearchBarCreateOrder
            placeholder='Search by Garments'
            handleOnChange={handleSearch}
            {...(searchValue && {
              ListItem: (
                <CreateOrderGarmentSearchList
                  listData={searchedGarmentList}
                  loading={searchedGarmentLoading}
                />
              )
            })}
          />
        </Box>
        <Grid container spacing={2} sx={{ marginTop: 0 }}>
          <Grid item xs={12} md={6}>
            {CreateOrderRender(selectedService?.slug)}
          </Grid>
          <Grid item xs={12} md={6} sx={{ marginTop: '15px' }}>
            <OrderCart />
          </Grid>
        </Grid>
        <OrderSummary
          selectedService={
            selectedService?.subServiceSlug || selectedService?.slug
          }
        />
      </Container>
    </>
  )
}

CreateOrder.Skeleton = () => {
  return (
    <Box>
      <Stack direction={'row'}>
        <Skeleton variant='rectangular' width={60} height={60} />
        <Skeleton variant='rectangular' width={60} height={60} />
        <Skeleton variant='rectangular' width={60} height={60} />
        <Skeleton variant='rectangular' width={60} height={60} />
        <Skeleton variant='rectangular' width={60} height={60} />
        <Skeleton variant='rectangular' width={60} height={60} />
      </Stack>
    </Box>
  )
}

export default CreateOrder