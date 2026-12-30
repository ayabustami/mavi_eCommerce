import { Box, Card, CardMedia, Chip, IconButton, Stack, Typography } from '@mui/material'
import { Link, useNavigate } from 'react-router'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import StarIcon from '@mui/icons-material/Star'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'
import { UseAuthStore } from '../../store/UseAuthStore'
import UseAddToCart from '../hooks/UseAddToCart'

export default function ShopProductCard({ product , categories =[]}) {
 
  const { id, image, name, price, rate, discount, finalPrice, reviewsCount,categoryId } = product
  const categoryName = categories.find((category) => category.id === categoryId)?.name
 console.log({ product, categories })
  const { t } = useTranslation()
  const navigate = useNavigate()
  const token = UseAuthStore((state) => state.Token)
  const { mutate: addToCart, isPending } = UseAddToCart()

  const handleAddToCart = () => {
    if (!token) {
      toast.info(t('product.loginFirst'))
      navigate('/auth/login')
      return
    }
    addToCart({productId: id, count: 1},{
      onSuccess: () => toast.success(t('product.addedToCart')),
      onError: (error) => toast.error(error.message || t('product.addedToCartError')),
    })
  }

  return <>
  <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%', borderRadius: 4, border: 1, borderColor: 'divider', boxShadow: 'none', transition: 'all 0.3s ease',
      '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 24px rgba(1, 28, 64, 0.10)' } }}>
    <Box sx={{ position: 'relative' }}>
        <Link to={`/products/${id}`}>
          <CardMedia component="img" image={image} alt={name || 'Product'} sx={{ height: 190, objectFit: 'cover' }} />
        </Link>
        {discount > 0 && (
          <Chip size="small" color="error" label={`-${discount}%`} sx={{ position: 'absolute', top: 8, left: 8, fontWeight: 600, height: 22 }} />
        )}
        <IconButton size="small" aria-label="Add to wishlist"
          sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'background.paper', '&:hover': { bgcolor: 'background.paper' } }}>
          <FavoriteBorderIcon fontSize="small" />
        </IconButton>
      </Box>
    <Box sx={{ p: 3, flex: 1 }}>
        {categoryName && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.7rem' }}>{categoryName}</Typography>
        )}
        <Typography component={Link} to={`/products/${id}`} variant="body2"
          sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: 40, color: 'text.primary', textDecoration: 'none', fontWeight: 600 }}>
          {name}
        </Typography>
        <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5, mt: 0.5 }}>
            <StarIcon sx={{ fontSize: 14,   color: rate > 0 ? 'warning.main' : 'text.disabled' }} />
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                {Number(rate ?? 0).toFixed(1)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
                ({reviewsCount ?? 0})
            </Typography>
        </Stack>
      </Box>
    <Stack direction="row" sx={{ mx: 3, mb: 3, pt: 2, borderTop: 1, borderColor: 'divider', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body1" sx={{ fontWeight: 700 }}>
          ${Number(finalPrice ?? price).toFixed(2)}
          {discount > 0 && (
            <Typography component="span" variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through', ml: 1, fontWeight: 400 }}>
              ${Number(price).toFixed(2)}
            </Typography>
          )}
        </Typography>

        <IconButton size="small" onClick={handleAddToCart} disabled={isPending} aria-label={t('product.addToCart')}
          sx={{ color: "primary.contrastText", borderRadius: 2, bgcolor: "primary.main", '&:hover': {bgcolor:"primary.light"}}}>
          <ShoppingBagOutlinedIcon fontSize="small" />
        </IconButton>
      </Stack>

    
  </Card>

  </>
}