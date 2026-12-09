import { Alert, Box, Button, CircularProgress, Container, Link, Stack, Typography ,Grid } from '@mui/material'
import { useTranslation } from 'react-i18next'
import useCategories from '../../components/hooks/GetCategories'
import CategoryItem from '../../components/categories/CategoryItem'
import { NavLink } from 'react-router'
 
export default function AllCategories() {
  const { t } = useTranslation()
  const { categories, isLoading, error } = useCategories()
 
  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">Error loading categories</Alert>;

  return <>
    <Box sx={{ bgcolor: 'background.default', pt: 35, pb: 10, minHeight: '100vh' }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 3 }}>
          <Link component={NavLink} to="/" underline="hover" color="text.secondary" variant="caption">{t('nav.home')}</Link>
          <Typography variant="caption" color="primary">  -{'> '} {t('nav.categories')}</Typography>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between', alignItems: { sm: 'flex-end' }, gap: 3, pb: 4, mb: 6, borderBottom: 1, borderColor: 'divider' }}>
          <Box>
            <Typography variant="h1">{t('categories.allTitle')}</Typography>
            <Typography variant="body2" color="text.secondary">{t('categories.subtitle')}</Typography>
          </Box>
        </Stack>

       <Grid sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)',lg: 'repeat(4, 1fr)'},gap: 6}}>
        {categories.map((category) => (
          <CategoryItem
            key={category._id}
            Category={category}
          />
        ))}
      </Grid>

        <Box sx={{
          mt: 12, p: { xs: 6, md: 8 }, borderRadius: 4, border: 1, borderColor: 'divider',
          bgcolor: 'background.box',display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'center' }, gap: 4,
        }}>
          <Box sx={{ maxWidth: 560 }}>
            <Typography variant="caption" color="primary" sx={{ fontWeight: 600 }} >{t('categories.pointStandard')}</Typography>
            <Typography variant="h2" sx={{ my: 1 }}>{t('categories.customTitle')}</Typography>
            <Typography variant="body2" color="text.secondary">{t('categories.customText')}</Typography>
          </Box>
          <Button variant="contained" size="large">{t('categories.exploreStudios')}</Button>
        </Box>
      </Container>
    </Box>
  </>
}