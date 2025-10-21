import React, { FC } from 'react'
import {
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Skeleton,
  Typography,
  Box
} from '@mui/material'
import toFixedDecimals from '@saleor/utils/toFixedDecimals'
import { globalFonts } from '@saleor/theme.ts'
import moment from 'moment'

interface DashboardDataTableNewProps {
  tableData: any
  bestInClassData?: any
  loading: boolean
  rowDefinitions?: any
  tableType?: any
  tableName?: string
  onCellClick?: (
    value: any,
    rowKey: string,
    colIndex: number,
    rowLabel?: string
  ) => void
}

const DashboardDataTableNew: FC<DashboardDataTableNewProps> = ({
  tableData,
  bestInClassData,
  loading,
  rowDefinitions,
  tableType,
  tableName,
  onCellClick
}) => {
  function formatMonthYear (input) {
    let date

    if (moment(input, 'M/YYYY', true).isValid()) {
      date = moment(input, 'M/YYYY')
    } else if (moment(input).isValid()) {
      date = moment(input)
    }

    if (date && date.isValid()) {
      return date.format("MMM'YY")
    }

    return input
  }

  console.log(tableData)

  const calculateIncrement = (current: number, previous: number): string => {
    if (!previous || previous === 0 || !current) return ''
    const increment = ((current - previous) / previous) * 100
    return increment > 0
      ? `+${Math.round(increment)}%` // Change from toFixed(1)
      : `${Math.round(increment)}%` // Change from toFixed(1)
  }

  // Function to format currency values
  const formatCurrency = (value: number | string) => {
    const numValue = typeof value === 'string' ? parseFloat(value) : value
    if (isNaN(numValue) || numValue === 0) return '0'
    return Math.round(numValue).toLocaleString() // Add Math.round()
  }

  const shouldShowIncrement = (rowKey: any, rowLabel: any): boolean => {
    // Safely convert to string (only if it's a string)
    const keyLower =
      typeof rowKey === 'string' ? rowKey.toLowerCase().replace(/\s+/g, '') : ''
    const labelLower =
      typeof rowLabel === 'string'
        ? rowLabel.toLowerCase().replace(/\s+/g, '')
        : ''

    // Keywords to match
    const incrementKeywords = [
      'newcustomer',
      'existingcustomer',
      'online',
      'offline',
      'curtains',
      'curtain',
      'callcentercomplaints%',
      'orderofpackagecustomer%'
    ]

    return incrementKeywords.some(
      keyword => keyLower.includes(keyword) || labelLower.includes(keyword)
    )
  }

  const calculateRevenueDistributionPercent = (
    rowKey: string,
    colIndex: number,
    amount: number
  ): number | null => {
    if (colIndex >= tableData.length) return null

    const row = tableData[colIndex]
    if (!row) return null

    // For revenue table, calculate percentage based on totalRevenue (Overall)
    const totalRevenue =
      typeof row.totalRevenue === 'object'
        ? row.totalRevenue?.amount
        : row.totalRevenue

    if (!totalRevenue || totalRevenue <= 0) return null

    // Only show percentages for specific revenue fields
    const revenueFieldsToShowPercent = [
      'newCustomerRevenue',
      'existingCustomerRevenue',
      'offlineCustomerRevenue',
      'onlineCustomerRevenue',
      'curtainRevenue'
    ]

    if (revenueFieldsToShowPercent.includes(rowKey)) {
      return (amount / totalRevenue) * 100
    }

    return null
  }

  const calculateCustomerDistributionPercent = (
    rowKey: string,
    colIndex: number,
    amount: number
  ): number | null => {
    if (colIndex >= tableData.length) return null

    const row = tableData[colIndex]
    if (!row) return null

    // For customer table, calculate percentage based on totalCount
    const totalCount =
      typeof row.totalCount === 'object'
        ? row.totalCount?.amount
        : row.totalCount

    if (!totalCount || totalCount <= 0) return null

    // Only show percentages for customer sub-categories
    const customerFieldsToShowPercent = [
      'newCustomerCount',
      'existingCustomerCount'
    ]

    if (customerFieldsToShowPercent.includes(rowKey)) {
      return (amount / totalCount) * 100
    }

    return null
  }

  const isArpuTable = (tableName?: string, rowDefinitions?: any[]): boolean => {
    // Check by table name
    if (
      tableName &&
      typeof tableName === 'string' &&
      tableName.toLowerCase().includes('arpu')
    ) {
      return true
    }

    // Check by row definitions - if any row has ARPU in the label
    if (rowDefinitions && Array.isArray(rowDefinitions)) {
      return rowDefinitions.some(
        row =>
          row &&
          row.label &&
          typeof row.label === 'string' &&
          row.label.toLowerCase().includes('arpu')
      )
    }

    return false
  }

  const calculateDistributionPercent = (
    rowKey: string,
    colIndex: number,
    amount: number
  ): number | null => {
    if (isArpuTable(tableName, rowDefinitions)) {
      return null
    }

    // Revenue fields
    // Revenue fields
    if (rowKey && (rowKey.includes('Revenue') || rowKey.includes('revenue'))) {
      return calculateRevenueDistributionPercent(rowKey, colIndex, amount)
    }

    // Customer fields
    if (
      rowKey &&
      (rowKey.includes('Count') ||
        rowKey.includes('count') ||
        rowKey.includes('Customer'))
    ) {
      return calculateCustomerDistributionPercent(rowKey, colIndex, amount)
    }

    // For other fields, use the existing logic
    const keyLower =
      typeof rowKey === 'string' ? rowKey.toLowerCase().replace(/\s+/g, '') : ''

    const incrementKeywords = [
      'newcustomer',
      'existingcustomer',
      'online',
      'offline',
      'curtains',
      'curtain',
      'callcentercomplaints%',
      'orderofpackagecustomer%'
    ]

    const shouldShow = incrementKeywords.some(keyword =>
      keyLower.includes(keyword)
    )

    if (!shouldShow) return null

    // group rows that should be distributed together
    const siblingRows = rowDefinitions?.filter(r => {
      const rKeyLower =
        typeof r.key === 'string' ? r.key.toLowerCase().replace(/\s+/g, '') : ''
      return incrementKeywords.some(keyword => rKeyLower.includes(keyword))
    })

    if (!siblingRows || siblingRows.length === 0) return null

    const totalForCol = siblingRows.reduce((sum, r) => {
      const val = tableData?.[colIndex]?.[r.key]
      const valAmount = typeof val === 'object' ? val?.amount : val
      return sum + (valAmount || 0)
    }, 0)

    if (totalForCol > 0) {
      return ((amount || 0) / totalForCol) * 100
    }
    return null
  }

  const createRowsWithSpacers = (rowDefinitions: any[]) => {
    const result: any[] = []

    rowDefinitions.forEach((rowDef, index) => {
      result.push(rowDef)

      if (rowDef.label === 'Existing Customer') {
        result.push({
          key: `spacer_after_existing_customer_${index}`,
          isSpacer: true
        })
      }
    })

    return result
  }

  const handleCellClick = (
    value: any,
    rowKey: string,
    colIndex: number,
    rowLabel?: string
  ) => {
    if (onCellClick) {
      onCellClick(value, rowKey, colIndex, rowLabel)
    } else {
      // Default behavior - log to console
      console.log('Clicked cell:', { value, rowKey, colIndex, rowLabel })
    }
  }

  if (loading) {
    return (
      <TableContainer component={Paper}>
        <Table size='small' aria-label='dashboard shimmer table'>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#FEF7ED' }}>
              <TableCell />
              {Array.from({ length: 4 }).map((_, index) => (
                <TableCell key={index} align='center'>
                  <Skeleton width={80} height={20} />
                </TableCell>
              ))}
              <TableCell align='center'>
                <Skeleton width={100} height={20} />
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.from({ length: 5 }).map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                <TableCell sx={{ backgroundColor: '#FEF7ED' }}>
                  <Skeleton width={120} height={20} />
                </TableCell>
                {Array.from({ length: 4 }).map((_, colIndex) => (
                  <TableCell key={colIndex} align='center'>
                    <Skeleton width={50} height={20} />
                  </TableCell>
                ))}
                <TableCell align='center'>
                  <Skeleton width={50} height={20} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    )
  }

  if (!tableData || tableData?.length === 0) {
    return <Typography variant='body1'>No Data Found</Typography>
  }

  // Months header labels
  const months = tableData?.map(item => {
    if (
      item?.revenueMonth?.startsWith('Best in class') ||
      item?.monthYear?.startsWith('Best in class')
    ) {
      return item.revenueMonth || item.monthYear
    }
    return formatMonthYear(item.revenueMonth || item.monthYear)
  })

  const bestInClassColumnName = bestInClassData?.columnName || 'Best In Class'

  // Rows that should be green-highlighted
  const greenHighlightKeys = [
    'digitalConversionPercentage',
    'callCenterComplaintsPercentage',
    'packageCustomerPercentage'
  ]

  const isGreenRow = (rowKey: string) => greenHighlightKeys.includes(rowKey)

  switch (tableType) {
    case 'A': {
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            fontFamily: 'Poppins, sans-serif !important',
            borderRadius: '6px',
            overflowX: 'auto',
            '&::-webkit-scrollbar': { height: 8 },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8,
              padding: '8px 0'
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#E87928',
              borderRadius: 8,
              paddingTop: '8px'
            }
          }}
        >
          <Table
            size='small'
            sx={{
              minWidth: 1500,
              marginBottom: '10px',
              fontFamily: 'Poppins, sans-serif'
            }}
            aria-label='dashboard data table'
          >
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: '#FEF7ED',
                  fontFamily: 'Poppins, sans-serif !important',
                  borderBottom: '2.3px solid #ccced1'
                }}
              >
                {/* empty corner cell */}
                <TableCell
                  sx={{
                    fontWeight: 500,
                    fontSize: '14px',
                    width: '3rem',
                    fontFamily: 'Poppins, sans-serif !important'
                  }}
                >
                  <Box
                    sx={{
                      minHeight: '3rem',
                      display: 'flex',
                      alignItems: 'center',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  />
                </TableCell>

                {/* Unique Customers header */}
                <TableCell
                  align='center'
                  sx={{
                    fontWeight: '700 !important',
                    color: '#E77A50',
                    fontSize: '14px',
                    padding: '1rem',
                    fontFamily: 'Poppins, sans-serif !important'
                  }}
                >
                  Unique Customers
                </TableCell>

                {/* month columns */}
                {tableData?.[0]?.repeatMonthsCount?.map((m, idx) => (
                  <TableCell
                    key={m.monthYear}
                    align='center'
                    sx={{
                      fontWeight: 500,
                      color: 'rgba(0, 0, 0, 1)',
                      fontSize: '14px',
                      padding: '1rem',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    {m.monthYear}
                  </TableCell>
                ))}

                {[
                  'Grand Total',
                  'Repeat %',
                  'Balance Base',
                  'Best In Class'
                ].map(text => (
                  <TableCell
                    key={text}
                    align='center'
                    sx={{
                      fontWeight: 700,
                      color:
                        text === 'Repeat %'
                          ? 'rgba(35, 193, 91, 1)'
                          : 'rgba(0, 0, 0, 1)',
                      fontSize: '14px',
                      padding: '1rem',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    {text}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData?.map((row, index) => {
                const cellValues: {
                  type: 'number' | 'percent' | 'underline' | 'plain'
                  value: React.ReactNode
                  fieldName?: string
                  rawValue?: number
                }[] = [
                  {
                    type: 'plain',
                    value: row.newCustomer,
                    fieldName: 'newCustomer',
                    rawValue: row.newCustomer
                  },
                  ...row.repeatMonthsCount.map((m, idx) => ({
                    type: 'plain',
                    value: m.repeatCount ?? '',
                    fieldName: `repeatMonth_${idx}`,
                    rawValue: m.repeatCount
                  })),
                  {
                    type: 'plain',
                    value: row.grandTotal,
                    fieldName: 'grandTotal',
                    rawValue: row.grandTotal
                  },
                  {
                    type: 'percent',
                    value: `${Math.round(row.repeatPercentage)}%`, // Remove toFixedDecimals
                    fieldName: 'repeatPercentage',
                    rawValue: row.repeatPercentage
                  },
                  {
                    type: 'underline',
                    value: row.balanceBase,
                    fieldName: 'balanceBase',
                    rawValue: row.balanceBase
                  },
                  {
                    type: 'percent',
                    value: `${Math.round(row.bicPercentage)}%`, // Remove toFixedDecimals
                    fieldName: 'bicPercentage',
                    rawValue: row.bicPercentage
                  }
                ]

                return (
                  <TableRow
                    key={row.revenueMonth}
                    sx={{
                      backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#FEF7ED',
                      marginBottom:
                        formatMonthYear(row.revenueMonth) ===
                        'Existing Customer'
                          ? '16px'
                          : '0'
                    }}
                  >
                    <TableCell
                      component='th'
                      scope='row'
                      sx={{
                        backgroundColor: '#FEF7ED',
                        color: 'rgba(0, 0, 0, 1)',
                        fontWeight: 500,
                        fontSize: '14px',
                        fontFamily: 'Poppins, sans-serif !important'
                      }}
                    >
                      <Box
                        sx={{
                          minHeight: '3rem',
                          display: 'flex',
                          alignItems: 'center',
                          fontFamily: 'Poppins, sans-serif !important'
                        }}
                      >
                        {formatMonthYear(row.revenueMonth)}
                      </Box>
                    </TableCell>

                    {cellValues.map((cell, colIndex) => {
                      const isLastColumn = cell.fieldName === 'bicPercentage' // Best In Class
                      const isGrandTotal = cell.fieldName === 'grandTotal'
                      const isBalanceBase = cell.fieldName === 'balanceBase' // 👈 NEW
                      const isHighlight =
                        colIndex === 0 || colIndex >= cellValues.length - 4 // first column or special columns

                      const bg = isHighlight
                        ? '#FEF7ED'
                        : index % 2 === 0
                        ? '#FFFFFF'
                        : '#FEF7ED'

                      let textColor = 'rgba(0, 0, 0, 1)' // default black
                      if (colIndex === 0)
                        textColor = '#E77A50' // first column orange
                      else if (cell.type === 'percent' && !isLastColumn)
                        textColor = 'rgba(35, 193, 91, 1)' // green for percent except BIC

                      // 👇 fontWeight applies to Grand Total, Balance Base & Best In Class
                      const fontWeight =
                        isLastColumn ||
                        isGrandTotal ||
                        isBalanceBase ||
                        cell.fieldName === 'repeatPercentage' ||
                        colIndex === 0
                          ? 700
                          : 500

                      // Remove % sign from Best In Class
                      const displayValue = isLastColumn
                        ? Math.round(row.bicPercentage) // Remove toFixedDecimals
                        : cell.value
                      return (
                        <TableCell
                          key={colIndex}
                          align='center'
                          sx={{ backgroundColor: bg }}
                        >
                          <Typography
                            variant='body2'
                            sx={{
                              color: textColor,
                              fontSize: colIndex === 0 ? '14px' : '12px',
                              fontWeight,
                              fontFamily: 'Poppins, sans-serif !important',
                              textDecoration:
                                cell.fieldName === 'repeatPercentage'
                                  ? 'none'
                                  : 'underline',
                              cursor:
                                cell.fieldName !== 'repeatPercentage'
                                  ? 'pointer'
                                  : 'default'
                              // ❌ removed hover effect completely
                            }}
                            onClick={() =>
                              cell.fieldName !== 'repeatPercentage' &&
                              handleCellClick(
                                cell.rawValue,
                                cell.fieldName || '',
                                colIndex,
                                formatMonthYear(row.revenueMonth)
                              )
                            }
                          >
                            {displayValue}
                          </Typography>
                        </TableCell>
                      )
                    })}
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )
    }

    case 'B': {
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            borderRadius: '6px',
            overflowX: 'auto',
            fontFamily: 'Poppins, sans-serif !important',
            '&::-webkit-scrollbar': { height: 8 },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8,
              padding: '8px 0'
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#E87928',
              borderRadius: 8,
              paddingTop: '8px'
            }
          }}
        >
          <Table size='small' sx={{ minWidth: 1000, marginBottom: '10px' }}>
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: '#FEF7ED',
                  fontFamily: 'Poppins, sans-serif !important',
                  borderBottom: '2.3px solid #ccced1'
                }}
              >
                {/* Empty first column */}
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    fontSize: '14px',
                    minWidth: '29rem', 
                    width: '29rem',
                    fontFamily: 'Poppins, sans-serif'
                  }}
                >
                  <Box sx={{ minHeight: '3rem' }} />
                </TableCell>

                {/* Month Columns */}
                {tableData?.map((item, index) => {
                  const label = item?.revenueMonth || item?.monthYear
                  return (
                    <TableCell
                      key={index}
                      align='center'
                      sx={{
                        fontWeight: 500,
                        color: 'rgba(0, 0, 0, 1)',
                        fontSize: '14px',
                        fontFamily: 'poppins',
                        padding: '1rem'
                      }}
                    >
                      {label}
                    </TableCell>
                  )
                })}

                {/* Best in Class Header */}
                {bestInClassData && (
                  <TableCell
                    align='center'
                    sx={{
                      fontWeight: 700,
                      color: 'rgba(0, 0, 0, 1)',
                      fontSize: '14px',
                      padding: '1rem',
                      backgroundColor: '#FEF7ED',
                      minWidth: '100px',
                      fontFamily: `'Poppins', sans-serif !important`,
                      textDecoration: 'none'
                    }}
                  >
                    {bestInClassColumnName}
                  </TableCell>
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {rowDefinitions?.map((rowDef, rowIndex) => (
                <TableRow
                  key={rowDef.key}
                  sx={{
                    backgroundColor: rowIndex % 2 === 0 ? '#FFFFFF' : '#FEF7ED',
                    '&:hover': {
                      backgroundColor:
                        rowIndex % 2 === 0 ? '#FFFFFF' : '#FEF7ED' // 🔥 keep same color, no hover effect
                    }
                  }}
                >
                  {/* Row label */}
                  <TableCell
                    component='th'
                    scope='row'
                    sx={{
                      backgroundColor: '#FEF7ED',
                      color: 'rgba(0, 0, 0, 1)',
                      fontWeight: 500,
                      fontSize: '14px',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    {rowDef.label}
                  </TableCell>

                  {/* Monthly Data */}
                  {tableData?.map((item, colIndex) => {
                    const cellData = item[rowDef.key]
                    const amount =
                      typeof cellData === 'object' ? cellData.amount : cellData

                    return (
                      <TableCell key={colIndex} align='center'>
                        <Typography
                          variant='body2'
                          sx={{
                            color: 'rgba(0, 0, 0, 1)',
                            fontWeight: 500,
                            fontFamily: 'Poppins, sans-serif !important',
                            textDecoration: 'underline', // ✅ underline stays
                            fontSize: '12px',
                            cursor: 'pointer'
                            // ❌ removed hover background effect
                          }}
                          onClick={() =>
                            handleCellClick(
                              amount,
                              rowDef.key,
                              colIndex,
                              rowDef.label
                            )
                          }
                        >
                          {formatCurrency(amount) ?? '-'}
                        </Typography>
                      </TableCell>
                    )
                  })}

                  {/* Best in Class Column */}
                  {bestInClassData && (
                    <TableCell
                      align='center'
                      sx={{
                        backgroundColor: '#FEF7ED !important',
                        fontWeight: 700, // ✅ bold
                        fontFamily: 'Poppins, sans-serif !important',
                        color: 'rgba(0, 0, 0, 1)',
                        fontSize: '14px',
                        padding: '1rem',
                        textDecoration: 'none' // no underline
                      }}
                    >
                      {formatCurrency(bestInClassData?.[rowDef.key]) ?? '-'}
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )
    }

    case 'C': {
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            borderRadius: '6px',
            overflowX: 'auto',
            fontFamily: 'Poppins, sans-serif !important',
            '&::-webkit-scrollbar': {
              height: 8
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8,
              padding: '8px 0'
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#E87928',
              borderRadius: 8,
              paddingTop: '8px'
            }
          }}
        >
          <Table
            size='small'
            sx={{
              minWidth: 1200,
              marginBottom: '10px',
              fontFamily: 'Poppins, sans-serif !important'
            }}
            aria-label='styled data table'
          >
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: '#FEF7ED',
                  borderBottom: '2.3px solid #ccced1'
                }}
              >
                {/* Empty first column */}
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    fontSize: '14px',
                    width: '3rem',
                    fontFamily: 'Poppins, sans-serif !important'
                  }}
                >
                  <Box
                    sx={{
                      minHeight: '3rem',
                      display: 'flex',
                      alignItems: 'center',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  />
                </TableCell>

                {/* Month Columns */}
                {tableData?.map((item, index) => {
                  let label

                  if (item?.revenueMonth?.startsWith('Best in class')) {
                    label = item.revenueMonth
                  } else {
                    label = formatMonthYear(
                      item?.revenueMonth || item?.monthYear
                    )
                  }

                  return (
                    <TableCell
                      key={index}
                      align='center'
                      sx={{
                        fontWeight: label
                          ?.toString()
                          .toLowerCase()
                          .includes('best')
                          ? 700
                          : 500,
                        color: 'rgba(0, 0, 0, 1)',
                        fontFamily: 'Poppins',
                        fontSize: '14px',
                        padding: '1rem'
                      }}
                    >
                      {label}
                    </TableCell>
                  )
                })}

                {/* Best in Class Column Header */}
              </TableRow>
            </TableHead>

            {/* TABLE BODY */}
            <TableBody>
              {rowDefinitions?.map((rowDef, rowIndex) => (
                <TableRow
                  key={rowDef.key}
                  sx={{
                    backgroundColor: rowIndex % 2 === 0 ? '#FFFFFF' : '#FEF7ED',
                    '& td, & th': {
                      borderBottom:
                        (rowDef.key === 'existingCustomerRevenue' &&
                          rowDefinitions[rowIndex + 1]?.key ===
                            'offlineCustomerRevenue') ||
                        (rowDef.key === 'onlineCustomerRevenue' &&
                          !!rowDefinitions[rowIndex + 1])
                          ? '32px solid white'
                          : '1px solid rgba(224, 224, 224, 1)'
                    }
                  }}
                >
                  {/* Row Label */}
                  <TableCell
                    component='th'
                    scope='row'
                    sx={{
                      backgroundColor: '#FEF7ED',
                      color: rowIndex === 0 ? '#E77A50' : 'rgba(0, 0, 0, 1)',
                      fontWeight: 600,
                      fontSize: '14px',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    <Box
                      sx={{
                        minHeight: '3rem',
                        display: 'flex',
                        alignItems: 'center',
                        fontFamily: 'Poppins, sans-serif !important'
                      }}
                    >
                      {rowDef.label}
                    </Box>
                  </TableCell>

                  {/* Monthly Data Cells */}
                  {tableData?.map((item, colIndex) => {
                    const cellData = item[rowDef.key]
                    const amount =
                      typeof cellData === 'object' ? cellData.amount : cellData

                    const distributionPercent = calculateDistributionPercent(
                      rowDef.key,
                      colIndex,
                      amount
                    )

                    const highlightLastCol =
                      !bestInClassData && colIndex === tableData.length - 1

                    return (
                      <TableCell
                        key={colIndex}
                        align='center'
                        sx={{
                          backgroundColor: highlightLastCol
                            ? '#FEF7ED'
                            : undefined
                        }}
                      >
                        <Stack spacing={0.3}>
                         <Typography
  variant='body2'
  sx={{
    color: rowIndex === 0 ? '#E77A50' : 'rgba(0, 0, 0, 1)',
    fontWeight: highlightLastCol || rowIndex === 0 ? 700 : 500,
    fontFamily: 'Poppins, sans-serif !important',
    fontSize: '12px',
    textDecoration: rowIndex === 0 ? 'none' : 'underline',
    cursor: rowIndex === 0 ? 'default' : 'pointer'
  }}
  {...(rowIndex !== 0 && {
    onClick: () =>
      handleCellClick(amount, rowDef.key, colIndex, rowDef.label) 
  })}
>
  {formatCurrency(amount) ?? '-'}
</Typography>


                          {distributionPercent != null &&
                            !isNaN(distributionPercent) &&
                            isFinite(distributionPercent)}
                        </Stack>
                      </TableCell>
                    )
                  })}

                  {/* Best in class cell */}
                  {bestInClassData && (
                    <TableCell
                      align='center'
                      sx={{
                        backgroundColor: '#FEF7ED !important',
                        fontWeight: 700,
                        color: rowIndex === 0 ? '#E77A50' : 'rgba(0, 0, 0, 1)',
                        fontSize: '14px',
                        padding: '1rem',
                        fontFamily: 'Poppins, sans-serif !important'
                      }}
                    >
                      <Typography
                        sx={{
                          // textDecoration: 'underline', // Best in class also underlined
                          cursor: 'pointer',
                          '&:hover': {
                            backgroundColor: 'rgba(0, 0, 0, 0.1)',
                            borderRadius: '4px'
                          }
                        }}
                        onClick={() =>
                          handleCellClick(
                            bestInClassData?.[rowDef?.key],
                            `bestInClass_${rowDef.key}`,
                            tableData.length,
                            rowDef.label
                          )
                        }
                      >
                        {formatCurrency(bestInClassData?.[rowDef?.key]) ?? '-'}
                      </Typography>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )
    }

    case 'custom': {
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            borderRadius: '6px',
            overflowX: 'auto',
            fontFamily: 'Poppins, sans-serif !important',
            '&::-webkit-scrollbar': { height: 8 },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8,
              padding: '8px 0'
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#E87928',
              borderRadius: 8,
              paddingTop: '8px'
            }
          }}
        >
          <Table size='small' sx={{ minWidth: 1570, marginBottom: '10px' }}>
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: '#FEF7ED',
                  borderBottom: '2.3px solid #ccced1'
                }}
              >
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    fontSize: '14px',
                    minWidth: '500px', 
                    width: '500px',
                    backgroundColor: '#FEF7ED',
                    fontFamily: 'Poppins, sans-serif !important'
                  }}
                >
                  <Box sx={{ minHeight: '3rem' }} />
                </TableCell>
                {months?.map((item, index) => (
                  <TableCell
                    key={index}
                    align='center'
                    sx={{
                      fontWeight: item
                        ?.toString()
                        .toLowerCase()
                        .includes('best')
                        ? 700
                        : 500,
                      color: 'rgba(0, 0, 0, 1)',
                      fontFamily: 'Poppins',
                      fontSize: '14px',
                      padding: '1rem'
                    }}
                  >
                    {item}
                  </TableCell>
                ))}

                {bestInClassData && (
                  <TableCell
                    align='center'
                    sx={{
                      fontWeight: '700 !important',
                      color: 'rgba(0, 0, 0, 1)',
                      fontSize: '14px',
                      padding: '1rem',
                      backgroundColor: '#FEF7ED',
                      minWidth: '100px',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    {bestInClassColumnName}
                  </TableCell>
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {rowDefinitions?.map((rowDef, rowIndex) => (
                <TableRow
                  key={rowDef.key}
                  sx={{
                    backgroundColor: rowIndex % 2 === 0 ? '#FFFFFF' : '#FEF7ED',
                    marginBottom:
                      rowDef.label === 'Existing Customer' ? '16px' : '0'
                  }}
                >
                  {/* Row label */}
                  <TableCell
                    component='th'
                    scope='row'
                    sx={{
                      backgroundColor: '#FEF7ED',
                      color: 'rgba(0, 0, 0, 1)',
                      fontWeight: 500,
                      fontSize: '14px',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    {rowDef.label}
                  </TableCell>

                  {/* Monthly Data */}
                  {tableData?.map((item, colIndex) => {
                    const cellData = item[rowDef.key]
                    const amount =
                      typeof cellData === 'object' ? cellData.amount : cellData
                    const percent =
                      typeof cellData === 'object' ? cellData.percent : null

                    // Increment calc
                    const showIncrement = shouldShowIncrement(
                      rowDef.key,
                      rowDef.label
                    )
                    const previousValue =
                      showIncrement && colIndex > 0
                        ? tableData[colIndex - 1]?.[rowDef.key]
                        : null
                    const previousAmount =
                      typeof previousValue === 'object'
                        ? previousValue?.amount
                        : previousValue
                    const increment =
                      showIncrement && previousAmount
                        ? calculateIncrement(amount, previousAmount)
                        : ''

                    const distributionPercent = calculateDistributionPercent(
                      rowDef.key,
                      colIndex,
                      amount
                    )

                    return (
                      <TableCell
                        key={colIndex}
                        align='center'
                        sx={{
                          fontWeight: 500,
                          fontFamily: 'Poppins, sans-serif !important'
                        }}
                      >
                        <Stack spacing={0.3}>
                          <Typography
                            variant='body2'
                            sx={{
                              color: isGreenRow(rowDef.key)
                                ? 'rgba(35, 193, 91, 1)'
                                : 'rgba(0, 0, 0, 1)',
                              fontWeight:
                                colIndex === tableData.length - 1 ? 700 : 500,
                              fontFamily: `${globalFonts.poppins} !important`,
                              fontSize: '12px',
                              textDecoration: !isGreenRow(rowDef.key)
                                ? 'underline'
                                : 'none',
                              cursor: !isGreenRow(rowDef.key)
                                ? 'pointer'
                                : 'default'
                              // ✅ no hover styles here
                            }}
                            onClick={() =>
                              !isGreenRow(rowDef.key) &&
                              handleCellClick(
                                amount,
                                rowDef.key,
                                colIndex,
                                rowDef.label
                              )
                            }
                          >
                            {isGreenRow(rowDef.key)
                              ? amount && amount !== 0
                                ? `${Math.round(parseFloat(amount))}%`
                                : '-'
                              : amount || amount === 0
                              ? `${Math.round(parseFloat(amount))}`
                              : '-'}
                          </Typography>

                          {distributionPercent != null &&
                            !isNaN(distributionPercent) &&
                            isFinite(distributionPercent) && (
                              <Typography
                                variant='caption'
                                sx={{
                                  color: 'rgba(35, 193, 91, 1)',
                                  fontWeight: 500
                                }}
                              >
                                {Math.round(distributionPercent)}%
                              </Typography>
                            )}
                        </Stack>
                      </TableCell>
                    )
                  })}

                  {bestInClassData && (
                    <TableCell
                      align='center'
                      sx={{
                        backgroundColor: '#FEF7ED !important',
                        fontWeight: '700 !important',
                        color: 'rgba(0, 0, 0, 1)',
                        fontSize: '14px',
                        padding: '1rem',
                        textDecoration: 'none',
                        fontFamily: 'Poppins, sans-serif !important'
                      }}
                    >
                      {formatCurrency(bestInClassData?.[rowDef.key]) ?? '-'}
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )
    }

    default: {
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            borderRadius: '6px',
            overflowX: 'auto',
            fontFamily: 'Poppins, sans-serif !important',
            '&::-webkit-scrollbar': {
              height: 8
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8,
              padding: '8px 0'
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#E87928',
              borderRadius: 8,
              paddingTop: '8px'
            }
          }}
        >
          <Table
            size='small'
            sx={{
              minWidth: 1000,
              marginBottom: '10px',
              fontFamily: 'Poppins, sans-serif !important'
            }}
            aria-label='styled data table'
          >
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: '#FEF7ED',
                  borderBottom: '2.3px solid #ccced1'
                }}
              >
                {/* Empty first column */}
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    fontSize: '14px',
                    width: '3rem',
                    fontFamily: 'Poppins, sans-serif !important'
                  }}
                >
                  <Box
                    sx={{
                      minHeight: '3rem',
                      display: 'flex',
                      alignItems: 'center',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  />
                </TableCell>

                {/* Month Columns */}
                {tableData?.map((item, index) => {
                  let label

                  if (item?.revenueMonth?.startsWith('Best in class')) {
                    // Extract only the month-year part
                    label = item.revenueMonth
                  } else {
                    label = formatMonthYear(
                      item?.revenueMonth || item?.monthYear
                    )
                  }
                  return (
                    <TableCell
                      key={index}
                      align='center'
                      sx={{
                        fontWeight: 500,
                        color: 'rgba(0, 0, 0, 1)',
                        fontFamily: 'poppins',
                        fontSize: '14px',
                        padding: '1rem'
                      }}
                    >
                      {label}
                    </TableCell>
                  )
                })}

                {/* Best in Class Column Header */}
                {bestInClassData && (
                  <TableCell
                    align='center'
                    sx={{
                      fontWeight: 700,
                      color: 'rgba(0, 0, 0, 1)',
                      fontSize: '14px',
                      padding: '1rem',
                      backgroundColor: '#FEF7ED',
                      minWidth: '135px',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    {bestInClassColumnName}
                  </TableCell>
                )}
              </TableRow>
            </TableHead>

            {/* TABLE BODY */}
            <TableBody>
              {rowDefinitions?.map((rowDef, rowIndex) => (
                <TableRow
                  key={rowDef.key}
                  sx={{
                    backgroundColor: rowIndex % 2 === 0 ? '#FFFFFF' : '#FEF7ED',
                    '& td, & th': {
                      borderBottom:
                        // Condition 1: After Existing Customer if next is Offline
                        (rowDef.key === 'existingCustomerRevenue' &&
                          rowDefinitions[rowIndex + 1]?.key ===
                            'offlineCustomerRevenue') ||
                        // Condition 2: After Online if anything comes next
                        (rowDef.key === 'onlineCustomerRevenue' &&
                          !!rowDefinitions[rowIndex + 1])
                          ? '32px solid white'
                          : '1px solid rgba(224, 224, 224, 1)'
                    }
                  }}
                >
                  <TableCell
                    component='th'
                    scope='row'
                    sx={{
                      backgroundColor: '#FEF7ED',
                      color: rowIndex === 0 ? '#E77A50' : 'rgba(0, 0, 0, 1)',
                      fontWeight: rowIndex === 0 ? 700 : 600, // ✅ only first row bold
                      fontSize: '14px',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    <Box
                      sx={{
                        minHeight: '3rem',
                        display: 'flex',
                        alignItems: 'center',
                        fontFamily: 'Poppins, sans-serif !important'
                      }}
                    >
                      {rowDef.label}
                    </Box>
                  </TableCell>

                  {/* Monthly Data Cells */}
                  {tableData?.map((item, colIndex) => {
                    const cellData = item[rowDef.key]
                    const amount =
                      typeof cellData === 'object' ? cellData.amount : cellData
                    const percent =
                      typeof cellData === 'object' ? cellData.percent : null

                    // Calculate increment only for specific rows
                    const showIncrement = shouldShowIncrement(
                      rowDef.key,
                      rowDef.label
                    )
                    const previousValue =
                      showIncrement && colIndex > 0
                        ? tableData[colIndex - 1]?.[rowDef.key]
                        : null
                    const previousAmount =
                      typeof previousValue === 'object'
                        ? previousValue?.amount
                        : previousValue
                    const increment =
                      showIncrement && previousAmount
                        ? calculateIncrement(amount, previousAmount)
                        : ''

                    const distributionPercent = calculateDistributionPercent(
                      rowDef.key,
                      colIndex,
                      amount
                    )

                    // Highlight if NO bestInClassData and it's the last column
                    const highlightLastCol =
                      !bestInClassData && colIndex === tableData.length - 1

                    return (
                      <TableCell
                        key={colIndex}
                        align='center'
                        sx={{
                          backgroundColor: highlightLastCol
                            ? '#FEF7ED'
                            : undefined
                        }}
                      >
                        <Stack spacing={0.3}>
                          <Typography
                            variant='body2'
                            sx={{
                              color: isGreenRow(rowDef.key)
                                ? 'rgba(35, 193, 91, 1)'
                                : rowIndex === 0
                                ? '#E77A50'
                                : 'rgba(0, 0, 0, 1)',
                              fontWeight:
                                highlightLastCol || rowIndex === 0 ? 700 : 500,
                              fontFamily: 'Poppins, sans-serif !important',
                              fontSize: '12px'
                            }}
                          >
                            {formatCurrency(amount) ?? '-'}
                          </Typography>

                          {distributionPercent != null &&
                            !isNaN(distributionPercent) &&
                            isFinite(distributionPercent) && (
                              <Typography
                                variant='caption'
                                sx={{
                                  color: 'rgba(35, 193, 91, 1)',
                                  fontWeight: 400,
                                  fontFamily: 'Poppins, sans-serif !important'
                                }}
                              >
                                {distributionPercent.toFixed(0)}%
                              </Typography>
                            )}
                        </Stack>
                      </TableCell>
                    )
                  })}

                  {/* Best in class cell */}
                  {bestInClassData && (
                    <TableCell
                      align='center'
                      sx={{
                        backgroundColor: '#FEF7ED !important',
                        fontWeight: 700,
                        color: rowIndex === 0 ? '#E77A50' : 'rgba(0, 0, 0, 1)', // ✅ first row only
                        fontSize: '14px',
                        padding: '1rem',
                      minWidth: '135px',

                        fontFamily: 'Poppins, sans-serif !important'
                      }}
                    >
                      {formatCurrency(bestInClassData?.[rowDef?.key]) ?? '-'}
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )
    }
  }
}

export default DashboardDataTableNew
