import { Link, Alert, Box, Button, Checkbox, Chip, CircularProgress, FormControlLabel, MenuItem, Paper, Radio, Rating, Select, Slider, TextField, Typography } from '@mui/material'
import { NavLink, Outlet, useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import useHome from '../../components/hooks/GetHome'
import useShopProducts from '../../components/hooks/GetShopProducts'


const PAGE_SIZE = 9

const SORTS = {
  newest: { ascending: false },
  name: { sortBy: 'name', ascending: true },
  priceLow: { sortBy: 'price', ascending: true },
  priceHigh: { sortBy: 'price', ascending: false },
  topRated: { sortBy: 'rate', ascending: false },
}


export default function ShopLayout() {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()

  const search = searchParams.get('search') || ''
  const categoryId = Number(searchParams.get('categoryId'))
  const minPrice = Number(searchParams.get('minPrice'))
  const maxPrice = Number(searchParams.get('maxPrice'))
  const rating = Number(searchParams.get('rating'))
  const sort = SORTS[searchParams.get('sort')] ? searchParams.get('sort') : 'newest'
  const page = Math.max(Number(searchParams.get('page')) || 1, 1)

  const apiParams = {
    search: search || undefined,
    categoryId: categoryId || undefined,
    minPrice: minPrice || undefined,
    maxPrice: maxPrice || undefined,
    minRate: rating || undefined,
    ...SORTS[sort],
    page,
    limit: PAGE_SIZE,
  }

  const { home, isLoading: homeLoading, error: homeError } = useHome()
  const { data, isLoading: productsLoading, error: productsError } = useShopProducts(apiParams)
  
  const { data: cheapest } = useShopProducts({ sortBy: 'price', ascending: true, page: 1, limit: 1 })
  const { data: priciest } = useShopProducts({ sortBy: 'price', ascending: false, page: 1, limit: 1 })

  if (homeLoading || productsLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', pt: 40 }}><CircularProgress /></Box>
  const error = homeError || productsError
  if (error) return <Alert severity="error" sx={{ mt: 40 }}>{error.message}</Alert>

  const products = data?.data ?? []
  const totalCount = data?.totalCount ?? products.length
  const pageCount = Math.ceil(totalCount / PAGE_SIZE)

  const bounds = [
  Math.floor(cheapest?.data?.[0]?.finalPrice ?? 0),
  Math.ceil(priciest?.data?.[0]?.price ?? 0),
]
  const low = minPrice || bounds[0]
  const high = maxPrice || bounds[1]

  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams)
    next.delete('page')
    Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)))
    setSearchParams(next)
  }

  const resetFilters = () => updateParams({ search: null, categoryId: null, minPrice: null, maxPrice: null, rating: null })
  const filters = [
    search && { key: 'search', label: `"${search}"`, clear: { search: null } },
    categoryId && { key: 'category', label: `${t('shop.category')}: ${home.categories.find((c) => c.id === categoryId)?.name}`, clear: { categoryId: null } },
    (minPrice || maxPrice) && { key: 'price', label: `${t('shop.price')}: $${low} - $${high}`, clear: { minPrice: null, maxPrice: null } },
    rating && { key: 'rating', label: `${t('shop.rating')}: ${rating}★+`, clear: { rating: null } },
  ].filter(Boolean)

  return <>
    <Box sx={{ pt: 35, pb: 10, px: 5 }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
        <Link component={NavLink} to="/" underline="hover" color="text.secondary" variant="caption">{t('nav.home')} /</Link>
        <Typography variant="caption" color="text.secondary">{t('shop.title')}</Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, pb: 5, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h1">
          {t('shop.title')}{' '}
          <Typography component="span" color="text.secondary">({totalCount} {t('shop.items')})</Typography>
        </Typography>
        <Typography variant="body2" color="text.secondary">{t('shop.subtitle')}</Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 3 }}>
        <Typography variant="body2" color="text.secondary">{t('shop.sortBy')}:</Typography>
        <Select size="small" value={sort} onChange={(e) => updateParams({ sort: e.target.value })} sx={{ minWidth: 180, borderRadius: 3 }}>
          {Object.keys(SORTS).map((key) => <MenuItem key={key} value={key}>{t(`shop.${key}`)}</MenuItem>)}
        </Select>
      </Box>

      {filters.length > 0 && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, pt: 4 }}>
          <Typography variant="caption" color="text.secondary">{t('shop.activeFilters')}:</Typography>
          {filters.map((f) => <Chip key={f.key} label={f.label} color="primary" variant="outlined" onDelete={() => updateParams(f.clear)} />)}
          <Button color="error" size="small" onClick={resetFilters}>{t('shop.clearAll')}</Button>
        </Box>
      )}

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '280px minmax(0, 1fr)' }, gap: 6, pt: 4 }}>
        <Paper variant="outlined" sx={{ p: 4, borderRadius: 4, alignSelf: 'start' }}>
          <Typography variant="h3">{t('shop.filters')}</Typography>
          <Button onClick={resetFilters}>{t('shop.reset')}</Button>

          <Typography sx={{ fontWeight: 600, mt: 4 }}>{t('shop.category')}</Typography>
          {home.categories.map((c) => (
            <Box key={c.id}>
              <FormControlLabel
                label={`${c.name} (${c.productsCount})`}
                control={<Checkbox checked={categoryId === c.id} onChange={() => updateParams({ categoryId: categoryId === c.id ? null : c.id })} />} />
            </Box>
          ))}

          <Typography sx={{ fontWeight: 600, mt: 4 }}>{t('shop.priceRange')}</Typography>
          <Slider key={`${low}-${high}`} min={bounds[0]} max={bounds[1]}
            defaultValue={[low, high]} valueLabelDisplay="auto"
            onChangeCommitted={(e, value) => updateParams({ minPrice: value[0], maxPrice: value[1] })} />
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField type="number" size="small" label={t('shop.min')} value={minPrice || ''}
              onChange={(e) => updateParams({ minPrice: e.target.value })} />
            <TextField type="number" size="small" label={t('shop.max')} value={maxPrice || ''}
              onChange={(e) => updateParams({ maxPrice: e.target.value })} />
          </Box>

          <Typography sx={{ fontWeight: 600, mt: 4 }}>{t('shop.customerRating')}</Typography>
          {[4, 3].map((n) => (
            <Box key={n}>
              <FormControlLabel
                label={<Rating value={n} readOnly size="small" />}
                control={<Radio checked={rating === n} onChange={() => updateParams({ rating: n })} />} />
              <Typography variant="caption">{t('shop.above')}</Typography>
            </Box>
          ))}
        </Paper>

        <Outlet context={{
          products,
          categories: home.categories,
          page,
          pageCount,
          onPageChange: (value) => {
            const next = new URLSearchParams(searchParams)
            next.set('page', value)
            setSearchParams(next)
          },
        }} />
      </Box>
    </Box>
  </>
}