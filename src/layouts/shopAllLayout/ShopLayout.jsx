import { Link,Alert, Box, Button, Checkbox, Chip, CircularProgress, FormControlLabel, MenuItem, Paper, Radio, Rating, Select, Slider, TextField, Typography } from '@mui/material'
import {  NavLink, Outlet, useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import useHome from '../../components/hooks/GetHome'

const PAGE_SIZE = 9

const SORTS = {
  newest: (a, b) => b.id - a.id,
  name: (a, b) => a.name.localeCompare(b.name),
  priceLow: (a, b) => a.finalPrice - b.finalPrice,
  priceHigh: (a, b) => b.finalPrice - a.finalPrice,
  topRated: (a, b) => b.rate - a.rate,
}

export default function ShopLayout() {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const { home, isLoading, error } = useHome()

  if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', pt: 40 }}><CircularProgress /></Box>
  if (error) return <Alert severity="error" sx={{ mt: 40 }}>{error.message}</Alert>

  const categoryIds = (searchParams.get('categoryId') || '').split(',').map(Number).filter(Boolean)
  const minPrice = Number(searchParams.get('minPrice'))
  const maxPrice = Number(searchParams.get('maxPrice'))
  const rating = Number(searchParams.get('rating'))
  const sort = SORTS[searchParams.get('sort')] ? searchParams.get('sort') : 'newest'

  const allProducts = home.categorySections.flatMap((s) => s.products)
  const prices = allProducts.map((p) => p.finalPrice)
  const bounds = prices.length ? [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))] : [0, 0]

  const products = allProducts
    .filter((p) => !categoryIds.length || categoryIds.includes(p.categoryId))
    .filter((p) => p.finalPrice >= minPrice && (!maxPrice || p.finalPrice <= maxPrice) && p.rate >= rating)
    .sort(SORTS[sort])
  const pageCount = Math.ceil(products.length / PAGE_SIZE)
  const page = Math.min(Math.max(Number(searchParams.get('page')) || 1, 1), pageCount || 1)
  const pageProducts = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const updateParams = (changes) => {
  const next = new URLSearchParams(searchParams)
  next.delete('page')
  Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)))
  setSearchParams(next)
  }

  const resetFilters = () => updateParams({ categoryId: null, minPrice: null, maxPrice: null, rating: null })

  const filters = [
    ...categoryIds.map((id) => ({
      key: `category-${id}`,
      label: `${t('shop.category')}: ${home.categories.find((c) => c.id === id)?.name}`,
      clear: { categoryId: categoryIds.filter((c) => c !== id).join(',') },
    })),
    (minPrice || maxPrice) && { key: 'price', label: `${t('shop.price')}: $${minPrice || bounds[0]} - $${maxPrice || bounds[1]}`, clear: { minPrice: null, maxPrice: null } },
    rating && { key: 'rating', label: `${t('shop.rating')}: ${rating}★+`, clear: { rating: null } },
    ].filter(Boolean)

    const low = Number(minPrice || bounds[0])
    const high = Number(maxPrice || bounds[1])

    const handleCategory = (id) => {
      let newIds
      if (categoryIds.includes(id)) {
        newIds = categoryIds.filter((c) => c !== id)
      } else {
        newIds = [...categoryIds, id]
      }
      updateParams({ categoryId: newIds.join(',') })
      }
    

  return <>
    <Box sx={{ pt: 35, pb: 10, px: 5 }}>
       <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
            <Link component={NavLink} to="/" underline="hover" color="text.secondary" variant="caption"> {t('nav.home')} /</Link>
            <Typography variant="caption" color="text.secondary"> {t('shop.title')}  </Typography>
          </Box>
        <Box>
          <Box sx={{ display: 'flex', flexDirection:'column',flexWrap: 'wrap', gap: 4, pb:5, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h1">
            {t('shop.title')}{' '}
            <Typography component="span" color="text.secondary">({products.length} {t('shop.items')})</Typography>
          </Typography>
          <Typography variant="body2" color="text.secondary">{t('shop.subtitle')}</Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 ,pt:3 }}>
          <Typography variant="body2" color="text.secondary">{t('shop.sortBy')}:</Typography>
          <Select size="small" value={sort} onChange={(e) => updateParams({ sort: e.target.value })} sx={{ minWidth: 180, borderRadius: 3 }}>
            {Object.keys(SORTS).map((key) => <MenuItem key={key} value={key}>{t(`shop.${key}`)}</MenuItem>)}
          </Select>
        </Box>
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
                label={`${c.name} (${c.productsCount})`} control={<Checkbox checked={categoryIds.includes(c.id)} onChange={() => handleCategory(c.id)} />}/>
            </Box>
          ))}

          <Typography sx={{ fontWeight: 600, mt: 4 }}>{t('shop.priceRange')}</Typography>
          <Slider key={`${low}-${high}`} min={bounds[0]} max={bounds[1]}
            defaultValue={[low, high]} valueLabelDisplay="auto"
            onChangeCommitted={(e, value) => updateParams({ minPrice: value[0], maxPrice: value[1] })}/>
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
                control={<Radio checked={rating === n} onChange={() => updateParams({ rating: n })} />}/>
              <Typography variant="caption">
                {t('shop.above')} ({products.filter((p) => p.rate >= n).length})
              </Typography>
            </Box>
          ))}
        </Paper>
        <Outlet context={{products: pageProducts, categories: home.categories ,page ,pageCount,
                          onPageChange: (value) => updateParams({ page: value }) }} />
      </Box>
    </Box>
  </>
}