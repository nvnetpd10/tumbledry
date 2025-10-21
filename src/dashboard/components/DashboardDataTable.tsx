import React, { FC } from 'react'
import {
  Stack,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box
} from '@mui/material'
import { globalFonts } from '@saleor/theme.ts'

interface DashboardDataTableProps {
  header: string[] | React.ReactNode[]
  tableData: TableRowData[]
  tableVersion?: string
  onCellClick?: (
    value: any,
    rowIndex: number,
    cellIndex: number,
    rowName: string,
    columnHeader: string
  ) => void
}

interface TableRowData {
  name: string
  unit: string
  values: (string | number)[]
}

const DashboardDataTable: FC<DashboardDataTableProps> = ({
  header,
  tableData,
  tableVersion,
  onCellClick
}) => {
  const handleCellClick = (
    value: any,
    rowIndex: number,
    cellIndex: number,
    rowName: string,
    columnHeader: string
  ) => {
    if (onCellClick) {
      onCellClick(value, rowIndex, cellIndex, rowName, columnHeader)
    } else {
      console.log('Cell clicked:', {
        value,
        rowIndex,
        cellIndex,
        rowName,
        columnHeader
      })
    }
  }

  switch (tableVersion) {
    case 'v0':
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            borderRadius: '6px',
            overflowX: 'auto',
            fontFamily: 'Poppins, sans-serif',
            '&::-webkit-scrollbar': { height: 8 },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#E87928',
              borderRadius: 8
            }
          }}
        >
          <Table
            size='small'
            sx={{
              minWidth: 1200,
              tableLayout: 'fixed',
              marginBottom: '10px',
              fontFamily: 'Poppins, sans-serif'
            }}
            aria-label='quality table'
          >
            {/* Table Header */}
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: '#FEF7ED',
                  borderBottom: '2.3px solid #ccced1'
                }}
              >
                {header?.map((headerText, idx) => (
                  <TableCell
                    key={idx}
                    align={idx === 0 ? 'left' : 'center'}
                    sx={{
                      backgroundColor:
                        headerText === 'Unique Customer'
                          ? '#FEF7ED'
                          : 'transparent',
                      fontWeight:
                        headerText === 'Unique Customer' ||
                        idx === header.length - 1
                          ? 700
                          : 500,
                      fontSize: '14px',
                      padding: '1rem',
                      color:
                        headerText === 'Unique Customer'
                          ? '#E87928'
                          : 'rgba(0, 0, 0, 1)',
                      minWidth: idx === 0 ? '220px' : '85px',
                      width: idx === 0 ? '220px' : '85px',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    {idx === 0 ? '' : headerText}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {tableData?.map((row, r) => (
                <TableRow
                  key={r}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'inherit' // 🔥 disables row hover effect
                    }
                  }}
                >
                  {/* First column */}
                  <TableCell
                    component='th'
                    scope='row'
                    sx={{
                      backgroundColor: '#FEF7ED', // ✅ always colored
                      color: 'rgba(0, 0, 0, 1)',
                      fontWeight: 500,
                      fontSize: '13px',
                      width: '150px',
                      fontFamily: 'Poppins, sans-serif !important'
                    }}
                  >
                    <Box
                      sx={{
                        minHeight: '3rem',
                        display: 'flex',
                        alignItems: 'center',
                        fontFamily: 'Poppins, sans-serif'
                      }}
                    >
                      {row.name}
                    </Box>
                  </TableCell>

                  {/* Data cells */}
                  {row?.values?.map((val, c) => {
                    const isHighlight = c === row.values.length - 1
                    const columnLabel = header[c + 1] // shift because first col is row.name

                    // ✅ Unique Customer col OR last col OR first col → fixed background
                    const bgColor =
                      columnLabel === 'Unique Customer' || isHighlight
                        ? '#FEF7ED'
                        : r % 2 === 0
                        ? '#FFFFFF'
                        : '#FEF7ED'

                    return (
                      <TableCell
                        key={c}
                        align='center'
                        sx={{
                          backgroundColor: bgColor,
                          width: `${Math.floor(880 / row.values.length)}px`
                        }}
                      >
                        {typeof val === 'string' || typeof val === 'number' ? (
                          <Typography
                            variant='body2'
                            sx={{
                              textDecoration: 'underline',
                              fontSize: '12px',
                              color:
                                columnLabel === 'Unique Customer'
                                  ? '#E87928'
                                  : typeof val === 'string' &&
                                    val.trim().endsWith('%')
                                  ? 'rgba(35, 193, 91, 1)'
                                  : 'rgba(0, 0, 0, 1)',
                              fontWeight:
                                columnLabel === 'Unique Customer' || isHighlight
                                  ? 700
                                  : 500,
                              fontFamily: 'Poppins, sans-serif !important',
                              cursor: 'pointer'
                            }}
                            onClick={() =>
                              handleCellClick(val, r, c, row.name, columnLabel)
                            }
                          >
                            {val}
                          </Typography>
                        ) : (
                          <Stack
                            direction='row'
                            justifyContent='space-evenly'
                            spacing={2}
                          >
                            {val.count && (
                              <Typography
                                variant='body2'
                                sx={{
                                  textDecoration: 'underline',
                                  color:
                                    columnLabel === 'Unique Customer'
                                      ? '#E87928'
                                      : 'rgba(0, 0, 0, 1)',
                                  fontWeight:
                                    columnLabel === 'Unique Customer' ||
                                    isHighlight
                                      ? 700
                                      : 500,
                                  fontFamily: 'Poppins, sans-serif !important',
                                  cursor: 'pointer',
                                  '&:hover': {
                                    opacity: 0.7 // ✅ only text opacity
                                  }
                                }}
                                onClick={() =>
                                  handleCellClick(
                                    val.count,
                                    r,
                                    c,
                                    row.name,
                                    columnLabel
                                  )
                                }
                              >
                                {val.count}
                              </Typography>
                            )}
                            {val?.percentage && (
                              <Typography
                                variant='body2'
                                sx={{
                                  textDecoration: 'underline',
                                  color:
                                    columnLabel === 'Unique Customer'
                                      ? '#E87928'
                                      : 'rgba(35, 193, 91, 1)',
                                  fontWeight:
                                    columnLabel === 'Unique Customer' ||
                                    isHighlight
                                      ? 700
                                      : 500,
                                  fontFamily: 'Poppins, sans-serif !important',
                                  cursor: 'pointer',
                                  '&:hover': {
                                    opacity: 0.7 // ✅ only text opacity
                                  }
                                }}
                                onClick={() =>
                                  handleCellClick(
                                    val.percentage,
                                    r,
                                    c,
                                    row.name,
                                    columnLabel
                                  )
                                }
                              >
                                {val.percentage}
                              </Typography>
                            )}
                          </Stack>
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )
    case 'v1':
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            borderRadius: '6px',
            overflowX: 'auto',
            fontFamily: 'Poppins, sans-serif',
            '&::-webkit-scrollbar': { height: 8 },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#E87928',
              borderRadius: 8
            }
          }}
        >
          <Table
            size='small'
            sx={{
              minWidth: 1000,
              marginBottom: '10px',
              fontFamily: 'Poppins, sans-serif'
            }}
            aria-label='quality table'
          >
            {/* Table Header */}
            <TableHead>
              <TableRow sx={{ backgroundColor: '#FEF7ED' }}>
                {header?.map((headerText, idx) => {
                  const isFirst = idx === 0
                  const isRepeatPct = headerText === 'Repeat %'
                  const uniqueCustomer = headerText === 'Unique Customers'
                  const isBalance = headerText === 'Balance Base'

                  let color = 'rgba(0, 0, 0, 1)'
                  if (uniqueCustomer) color = '#E77A50'
                  if (isRepeatPct) color = 'rgba(35, 193, 91, 1)'

                  return (
                    <TableCell
                      key={idx}
                      align={isFirst ? 'left' : 'center'}
                      sx={{
                        fontWeight: 600,
                        fontSize: '14px',
                        padding: '1rem',
                        color,
                        fontFamily: 'Poppins, sans-serif'
                      }}
                    >
                      {isFirst ? '' : headerText}
                    </TableCell>
                  )
                })}
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {tableData?.map((row, r) => (
                <TableRow key={r}>
                  {/* first "row header" cell */}
                  <TableCell
                    component='th'
                    scope='row'
                    sx={{
                      backgroundColor: '#FEF7ED',
                      color: 'rgba(0, 0, 0, 1)',
                      fontWeight: 600,
                      fontSize: '14px',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                  >
                    <Box
                      sx={{
                        minHeight: '3rem',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      {row.name}
                    </Box>
                  </TableCell>

                  {/* data cells */}
                  {row.values.map((val, c) => {
                    const lastIndex = row.values.length - 1
                    const secondLast = row.values.length - 2
                    const thirdLast = row.values.length - 3

                    const isHighlight = c === 0 || c >= thirdLast
                    const isFirst = c === 0
                    const isRepeatPct = c === secondLast
                    const isBalance = c === lastIndex

                    const bg = isHighlight ? '#FEF7ED' : '#FFFFFF'
                    let color = 'rgba(0, 0, 0, 1)'
                    if (isFirst) color = '#E77A50'
                    if (isRepeatPct) color = 'rgba(35, 193, 91, 1)'
                    const underline = isBalance

                    const fontWeight = c >= thirdLast ? 600 : 'normal' // ✅ last 3 bold
                    const columnLabel = header[c + 1] // shift because first col is row.name

                    return (
                      <TableCell
                        key={c}
                        align='center'
                        sx={{
                          backgroundColor: bg,
                          textDecoration: underline ? 'underline' : 'none',
                          fontFamily: 'Poppins, sans-serif'
                        }}
                      >
                        {typeof val === 'string' || typeof val === 'number' ? (
                          <Typography
                            variant='body2'
                            sx={{
                              color,
                              fontWeight,
                              textDecoration: 'underline',
                              fontFamily: 'Poppins, sans-serif',
                              fontSize: '12px',
                              cursor: 'pointer',
                              '&:hover': {
                                opacity: 0.7
                              }
                            }}
                            onClick={() =>
                              handleCellClick(val, r, c, row.name, columnLabel)
                            }
                          >
                            {val}
                          </Typography>
                        ) : (
                          <Stack
                            direction='row'
                            justifyContent='space-evenly'
                            spacing={2}
                          >
                            {val.count != null && (
                              <Typography
                                variant='body2'
                                sx={{
                                  color: isFirst
                                    ? '#E77A50'
                                    : 'rgba(0, 0, 0, 1)',
                                  fontWeight,
                                  fontFamily: 'Poppins, sans-serif',
                                  cursor: 'pointer',
                                  '&:hover': {
                                    opacity: 0.7
                                  }
                                }}
                                onClick={() =>
                                  handleCellClick(
                                    val.count,
                                    r,
                                    c,
                                    row.name,
                                    columnLabel
                                  )
                                }
                              >
                                {val.count}
                              </Typography>
                            )}
                            {val.percentage != null && (
                              <Typography
                                variant='body2'
                                sx={{
                                  color: isRepeatPct
                                    ? 'rgba(35, 193, 91, 1)'
                                    : 'rgba(0, 0, 0, 1)',
                                  fontWeight,
                                  fontFamily: 'Poppins, sans-serif',
                                  cursor: 'pointer',
                                  '&:hover': {
                                    opacity: 0.7
                                  }
                                }}
                                onClick={() =>
                                  handleCellClick(
                                    val.percentage,
                                    r,
                                    c,
                                    row.name,
                                    columnLabel
                                  )
                                }
                              >
                                {val.percentage}
                              </Typography>
                            )}
                          </Stack>
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )
    case 'v2':
      return (
        <TableContainer component={Paper}>
          <Table size='small' aria-label='quality table'>
            {/* Table Header */}
            <TableHead>
              <TableRow>
                {header?.map((header, index) => (
                  <TableCell
                    key={index}
                    align={index === 0 ? 'left' : 'center'}
                    sx={{
                      fontWeight: 'bold',
                      backgroundColor: '#f5f5f5',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {tableData?.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  <TableCell
                    component='th'
                    scope='row'
                    sx={{
                      fontWeight: 500,
                      backgroundColor: '#f9f9f9',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                  >
                    <Typography fontSize='0.7rem'>{row.name}</Typography>
                  </TableCell>
                  {row.values.map((value, cellIndex) => {
                    const isSecondLastValue =
                      cellIndex === row.values.length - 2
                    const columnLabel = header[cellIndex + 1]

                    return (
                      <TableCell key={cellIndex} align='center'>
                        {typeof value === 'string' ||
                        typeof value === 'number' ? (
                          <Typography
                            component='span'
                            sx={{
                              fontWeight: isSecondLastValue ? 600 : 'inherit',
                              textDecoration: 'underline',
                              fontFamily: 'Poppins, sans-serif',
                              cursor: 'pointer',
                              '&:hover': {
                                opacity: 0.7
                              }
                            }}
                            onClick={() =>
                              handleCellClick(
                                value,
                                rowIndex,
                                cellIndex,
                                row.name,
                                columnLabel
                              )
                            }
                          >
                            {value}
                          </Typography>
                        ) : (
                          <Stack
                            direction='row'
                            justifyContent='space-evenly'
                            spacing={2}
                          >
                            {value?.count && (
                              <Typography
                                component='span'
                                sx={{
                                  fontWeight: isSecondLastValue
                                    ? 600
                                    : 'inherit',
                                  textDecoration: isSecondLastValue
                                    ? 'underline'
                                    : 'none',
                                  cursor: isSecondLastValue
                                    ? 'pointer'
                                    : 'default',
                                  '&:hover': isSecondLastValue
                                    ? {
                                        opacity: 0.7
                                      }
                                    : {}
                                }}
                                onClick={
                                  isSecondLastValue
                                    ? () =>
                                        handleCellClick(
                                          value.count,
                                          rowIndex,
                                          cellIndex,
                                          row.name,
                                          columnLabel
                                        )
                                    : undefined
                                }
                              >
                                {value.count}
                              </Typography>
                            )}
                            {value?.percentage && (
                              <Typography
                                fontSize='0.575rem'
                                sx={{
                                  fontWeight: isSecondLastValue
                                    ? 600
                                    : 'inherit',
                                  textDecoration: isSecondLastValue
                                    ? 'underline'
                                    : 'none',
                                  cursor: isSecondLastValue
                                    ? 'pointer'
                                    : 'default',
                                  '&:hover': isSecondLastValue
                                    ? {
                                        opacity: 0.7
                                      }
                                    : {}
                                }}
                                onClick={
                                  isSecondLastValue
                                    ? () =>
                                        handleCellClick(
                                          value.percentage,
                                          rowIndex,
                                          cellIndex,
                                          row.name,
                                          columnLabel
                                        )
                                    : undefined
                                }
                              >
                                {value.percentage}
                              </Typography>
                            )}
                          </Stack>
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )
    case 'v3':
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            borderRadius: '6px',
            overflowX: 'auto',
            fontFamily: 'Poppins, sans-serif',
            '&::-webkit-scrollbar': { height: 8 },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: 'rgba(231, 122, 80, 1)',
              borderRadius: 8
            }
          }}
        >
          <Table
            size='small'
            aria-label='dashboard table'
            sx={{ tableLayout: 'fixed', minWidth: 900 }}
          >
            {/* Table Header */}
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: '#FEF7ED',
                  borderBottom: '2.3px solid #ccced1'
                }}
              >
                {header?.map((headerLabel, index) => {
                  const isFirst = index === 0
                  const isUnitColumn = index === 1
                  return (
                    <TableCell
                      key={index}
                      align={isFirst ? 'left' : 'center'}
                      sx={{
                        fontWeight: 500,
                        fontSize: '14px',
                        color: isUnitColumn ? 'rgba(231, 122, 80, 1)' : 'rgba(0, 0, 0, 1)',
                        padding: '0.75rem',
                        width: isFirst ? '150px' : '120px', // 🔥 reduced from 280px → 150px
                        fontFamily: 'Poppins, sans-serif !important'
                      }}
                    >
                      {isFirst ? '' : headerLabel}
                    </TableCell>
                  )
                })}
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {tableData?.map((row, rowIndex) => {
                const isSummaryRow = row.unit === '₹' || row.unit === '%'

                return (
                  <TableRow key={rowIndex}>
                    {/* First Column (Name) */}
                    <TableCell
                      component='th'
                      scope='row'
                      sx={{
                        backgroundColor: '#FEF7ED',
                        fontWeight: isSummaryRow ? 700 : 500,
                        color: 'rgba(0, 0, 0, 1)',
                        fontSize: '12px',
                        width: '150px', // 🔥 reduced from 200px → 150px
                        fontFamily: 'Poppins, sans-serif !important'
                      }}
                    >
                      {row.name}
                    </TableCell>

                    {/* Unit Column */}
                    <TableCell
                      align='center'
                      sx={{
                        backgroundColor: '#FEF7ED',
                        fontWeight: 700,
                        color: 'rgba(231, 122, 80, 1)',
                        fontSize: '12px',
                        width: '80px',
                        fontFamily: 'Poppins, sans-serif !important'
                      }}
                    >
                      {row.unit || '-'}
                    </TableCell>

                    {/* Data cells */}
                    {row?.values?.map((value, cellIndex) => {
                      const columnLabel = header[cellIndex + 2]

                      return (
                        <TableCell
                          key={cellIndex}
                          align='center'
                          sx={{
                            backgroundColor:
                              rowIndex % 2 === 0 ? '#FFFFFF' : '#FEF7ED',
                            padding: '0.5rem',
                            width: '120px',
                            fontFamily: 'Poppins, sans-serif'
                          }}
                        >
                          {typeof value === 'number' ||
                          typeof value === 'string' ? (
                            <Typography
                              sx={{
                                fontSize: '12px',
                                color: String(value).includes('%')
                                  ? 'rgba(35, 193, 91, 1)'
                                  : 'rgba(0, 0, 0, 1)',
                                fontWeight: isSummaryRow ? 700 : 500,
                                fontFamily: 'Poppins, sans-serif !important',
                                cursor: 'default'
                              }}
                            >
                              {value}
                            </Typography>
                          ) : (
                            <Stack spacing={0.2} alignItems='center'>
                              {'count' in value && (
                                <Typography
                                  sx={{
                                    fontWeight: 600,
                                    fontSize: '12px',
                                    color: 'rgba(0, 0, 0, 1)',
                                    fontFamily: 'Poppins, sans-serif',
                                    cursor: 'default'
                                  }}
                                >
                                  ₹{value.count}
                                </Typography>
                              )}
                              {'percentage' in value && (
                                <Typography
                                  sx={{
                                    fontSize: '12px',
                                    color: 'rgba(35, 193, 91, 1)',
                                    cursor: 'default'
                                  }}
                                >
                                  {value.percentage}
                                </Typography>
                              )}
                            </Stack>
                          )}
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

    case 'v4':
      return (
        <TableContainer component={Paper}>
          <Table size='small' aria-label='dashboard table'>
            {/* Table Header */}
            <TableHead>
              <TableRow>
                {header?.map((header, index) => (
                  <TableCell
                    key={index}
                    align={index === 0 ? 'left' : 'center'}
                    sx={{
                      fontWeight: 'bold',
                      backgroundColor: '#f5f5f5',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {tableData?.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  <TableCell
                    component='th'
                    scope='row'
                    sx={{
                      fontWeight: 500,
                      backgroundColor: '#f9f9f9',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                  >
                    <Typography fontSize='0.7rem'>{row.name}</Typography>
                  </TableCell>
                  {row?.values?.map((value, cellIndex) => {
                    const columnLabel = header[cellIndex + 1]

                    return (
                      <TableCell key={cellIndex} align='center'>
                        {typeof value === 'string' ||
                        typeof value === 'number' ? (
                          // Render plain string value
                          <Typography
                            sx={{
                              textDecoration: 'underline',
                              fontWeight: 700,
                              fontSize: 'inherit',
                              fontFamily: 'Poppins, sans-serif',
                              cursor: 'pointer',
                              '&:hover': {
                                opacity: 0.7
                              }
                            }}
                            onClick={() =>
                              handleCellClick(
                                value,
                                rowIndex,
                                cellIndex,
                                row.name,
                                columnLabel
                              )
                            }
                          >
                            {value}
                          </Typography>
                        ) : (
                          // Render count and percentage if value is an object
                          <Stack
                            direction='row'
                            justifyContent='space-evenly'
                            spacing={2}
                          >
                            {value?.count && (
                              <Typography
                                sx={{
                                  textDecoration: 'underline',
                                  fontWeight: 700,
                                  fontSize: 'inherit',
                                  fontFamily: 'Poppins, sans-serif',
                                  cursor: 'pointer',
                                  '&:hover': {
                                    opacity: 0.7
                                  }
                                }}
                                onClick={() =>
                                  handleCellClick(
                                    value.count,
                                    rowIndex,
                                    cellIndex,
                                    row.name,
                                    columnLabel
                                  )
                                }
                              >
                                {value?.count}
                              </Typography>
                            )}
                            {value?.percentage && (
                              <Typography
                                fontSize='0.575rem'
                                sx={{
                                  cursor: 'pointer',
                                  '&:hover': {
                                    opacity: 0.7
                                  }
                                }}
                                onClick={() =>
                                  handleCellClick(
                                    value.percentage,
                                    rowIndex,
                                    cellIndex,
                                    row.name,
                                    columnLabel
                                  )
                                }
                              >
                                {value?.percentage}
                              </Typography>
                            )}
                          </Stack>
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )

    case 'v5':
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            borderRadius: '6px',
            overflowX: 'auto',
            fontFamily: 'Poppins, sans-serif',
            '&::-webkit-scrollbar': { height: 8 },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#E87928',
              borderRadius: 8
            }
          }}
        >
          <Table size='small' aria-label='dashboard table'>
            {/* Table Header */}
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: '#FEF7ED',
                  borderBottom: '2.3px solid #ccced1'
                }}
              >
                {header?.map((columnHeader, index) => {
                  const isLastHeader = index === header.length - 1 // ✅ check last header
                  return (
                    <TableCell
                      key={index}
                      align={index === 0 ? 'left' : 'center'}
                      sx={{
                        fontWeight: isLastHeader ? '700 !important' : 500,
                        fontSize: '14px',
                        padding: '0.75rem',
                        color: 'rgba(0, 0, 0, 1)',
                        fontFamily: 'Poppins, sans-serif !important',
                        minWidth: '9rem', 
                    width: '9rem',
                      }}
                    >
                      {columnHeader}
                    </TableCell>
                  )
                })}
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {tableData?.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {/* First column - row name */}
                  <TableCell
                    component='th'
                    scope='row'
                    sx={{
                      backgroundColor: '#FEF7ED',
                      fontWeight: 500,
                      color: 'rgba(0, 0, 0, 1)',
                      fontSize: '12px',
                      fontFamily: 'Poppins, sans-serif !important',
minWidth: '9rem', 
                    width: '9rem',                    }}
                  >
                    <Box
                      sx={{
                        minHeight: '3rem',
                        display: 'flex',
                        alignItems: 'center',
                        fontFamily: 'Poppins, sans-serif'
                      }}
                    >
                      {row.name}
                    </Box>
                  </TableCell>

                  {/* Data cells */}
                  {row?.values?.map((value, cellIndex) => {
                    const bgColor = rowIndex % 2 === 0 ? '#FFFFFF' : '#FEF7ED'
                    const isLastColumn = cellIndex === row.values.length - 1 // ✅ last col check

                    return (
                      <TableCell
                        key={cellIndex}
                        align='center'
                        sx={{
                          backgroundColor: bgColor,
                          padding: '0.5rem',
                          fontSize: '14px',
                          fontWeight: isLastColumn ? '700 !important' : 500,
                          fontFamily: 'Poppins, sans-serif'
                        }}
                      >
                        {typeof value === 'string' ||
                        typeof value === 'number' ? (
                          <Typography
                            sx={{
                              fontSize: '12px',
                              fontWeight: isLastColumn ? '700 !important' : 500,
                              textDecoration: isLastColumn
                                ? 'none'
                                : 'underline', // ✅ underline only for clickable cells
                              color:
                                typeof value === 'string' &&
                                value.trim().endsWith('%')
                                  ? 'rgba(35, 193, 91, 1)'
                                  : 'rgba(0, 0, 0, 1)',
                              fontFamily: 'Poppins, sans-serif !important',
                              cursor: !isLastColumn ? 'pointer' : 'default' // ✅ pointer only if underlined
                            }}
                            onClick={() => {
                              if (!isLastColumn) {
                                handleCellClick(
                                  value,
                                  rowIndex,
                                  cellIndex,
                                  row.name,
                                  header[cellIndex + 1]
                                )
                              }
                            }}
                          >
                            {value}
                          </Typography>
                        ) : (
                          <Stack spacing={0.2} alignItems='center'>
                            {'count' in value && (
                              <Typography
                                sx={{
                                  fontSize: '12px',
                                  fontWeight: isLastColumn
                                    ? '700 !important'
                                    : 500,
                                  textDecoration: isLastColumn
                                    ? 'none'
                                    : 'underline',
                                  color: 'rgba(0, 0, 0, 1)',
                                  fontFamily: 'Poppins, sans-serif !important',
                                  cursor: !isLastColumn ? 'pointer' : 'default'
                                }}
                                onClick={() => {
                                  if (!isLastColumn) {
                                    handleCellClick(
                                      value.count,
                                      rowIndex,
                                      cellIndex,
                                      row.name,
                                      header[cellIndex + 1]
                                    )
                                  }
                                }}
                              >
                                {value.count}
                              </Typography>
                            )}
                            {'percentage' in value && (
                              <Typography
                                sx={{
                                  fontSize: '12px',
                                  fontWeight: isLastColumn
                                    ? '700 !important'
                                    : 500,
                                  textDecoration: 'none', // ✅ % should never be clickable
                                  color: 'rgba(35, 193, 91, 1)',
                                  fontFamily: 'Poppins, sans-serif !important',
                                  cursor: 'default'
                                }}
                              >
                                {value.percentage}
                              </Typography>
                            )}
                          </Stack>
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )

    default:
      return (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 'none',
            border: '1px solid #0000001A',
            borderRadius: '6px',
            overflowX: 'auto',
            fontFamily: 'Poppins, sans-serif',
            '&::-webkit-scrollbar': { height: 8 },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#D9D9D9',
              borderRadius: 8
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#E87928',
              borderRadius: 8
            }
          }}
        >
          <Table
            size='small'
            aria-label='dashboard table'
            sx={{ minWidth: 1000 }}
          >
            {/* Table Header */}
            <TableHead>
  <TableRow
    sx={{
      backgroundColor: '#FEF7ED',
      borderBottom: '2.3px solid #ccced1'
    }}
  >
    {header?.map((columnHeader, index) => (
      <TableCell
        key={index}
        align={index === 0 ? 'left' : 'center'}
        sx={{
          fontWeight: 500,
          fontSize: '14px',
          padding: '0.75rem',
          color: 'rgba(0, 0, 0, 1)',
          fontFamily: 'Poppins, sans-serif !important',
          ...(index === 0 && {   // ✅ only apply to first column
           minWidth: '29rem', 
                    width: '29rem',
          })
        }}
      >
        {columnHeader}
      </TableCell>
    ))}
  </TableRow>
</TableHead>


            {/* Table Body */}
            <TableBody>
              {tableData?.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {/* First column - row name */}
<TableCell
  component="th"
  scope="row"
  sx={{
    backgroundColor: '#FEF7ED',
    fontWeight: 500,
    color: 'rgba(0, 0, 0, 1)',
    fontSize: '14px',
    fontFamily: 'Poppins, sans-serif !important',
    minWidth: '29rem', 
                    width: '29rem',
  }}
>

                    <Box
                      sx={{
                        minHeight: '3rem',
                        display: 'flex',
                        alignItems: 'center',
                        fontFamily: 'Poppins, sans-serif'
                      }}
                    >
                      {row.name}
                    </Box>
                  </TableCell>

                  {/* Data cells */}
                  {row?.values?.map((value, cellIndex) => {
                    const bgColor = rowIndex % 2 === 0 ? '#FFFFFF' : '#FEF7ED'

                    return (
                      <TableCell
                        key={cellIndex}
                        align='center'
                        sx={{
                          backgroundColor: bgColor,
                          padding: '0.5rem',
                          fontSize: '14px',
                          fontWeight: 500,
                          fontFamily: 'Poppins, sans-serif'
                        }}
                      >
                        {typeof value === 'string' ||
                        typeof value === 'number' ? (
                          <Typography
                            sx={{
                              fontSize: '12px',
                              fontWeight: 500,
                              textDecoration: 'underline', // ✅ underline is your condition
                              color:
                                typeof value === 'string' &&
                                value.trim().endsWith('%')
                                  ? 'rgba(35, 193, 91, 1)'
                                  : 'rgba(0, 0, 0, 1)',
                              fontFamily: 'Poppins, sans-serif !important',
                              cursor:
                                typeof value === 'string' &&
                                value.trim().endsWith('%')
                                  ? 'default'
                                  : 'pointer' // ✅ only clickable if not %
                            }}
                            onClick={() => {
                              if (
                                !(
                                  typeof value === 'string' &&
                                  value.trim().endsWith('%')
                                )
                              ) {
                                handleCellClick(
                                  value,
                                  rowIndex,
                                  cellIndex,
                                  row.name,
                                  header[cellIndex + 1]
                                )
                              }
                            }}
                          >
                            {value}
                          </Typography>
                        ) : (
                          <Stack spacing={0.2} alignItems='center'>
                            {'count' in value && (
                              <Typography
                                sx={{
                                  fontSize: '12px',
                                  fontWeight: 500,
                                  textDecoration: 'underline',
                                  color: 'rgba(0, 0, 0, 1)',
                                  fontFamily: 'Poppins, sans-serif !important',
                                  cursor: 'pointer'
                                }}
                                onClick={() =>
                                  handleCellClick(
                                    value.count,
                                    rowIndex,
                                    cellIndex,
                                    row.name,
                                    header[cellIndex + 1]
                                  )
                                }
                              >
                                {value.count}
                              </Typography>
                            )}
                            {'percentage' in value && (
                              <Typography
                                sx={{
                                  fontSize: '13px',
                                  fontWeight: 500,
                                  textDecoration: 'none', // ❌ no underline
                                  color: 'rgba(35, 193, 91, 1)',
                                  fontFamily: 'Poppins, sans-serif !important',
                                  cursor: 'default'
                                }}
                              >
                                {value.percentage}
                              </Typography>
                            )}
                          </Stack>
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )
  }
}

export default DashboardDataTable
