import { Box, Container, Typography, CircularProgress, Alert, Card, Grid, Stack, Button, LinearProgress } from '@mui/material';
import { Link } from 'react-router';
import { toast } from 'react-toastify';
import useCart from '../../components/hooks/GetCart';
import UseClearCart from '../../components/hooks/UseClearCart';
import CartItems from '../../components/cart/CartItems';
import CartSummary from '../../components/cart/CartSummary';
import { UseAuthStore } from '../../store/UseAuthStore';
import { useTranslation } from 'react-i18next';

export default function Cart() {
    const { t } = useTranslation();

    const token = UseAuthStore((state) => state.Token);
    const { data, isLoading, error } = useCart();
    const { mutate: clearCart, isPending } = UseClearCart();
   
    console.log('Cart data:', data);
    console.log('Cart items:', data?.items);

    if (!token) return (
        <Box sx={{ textAlign: 'center', py: 30 }}>
            <Typography variant="h5">{t('cart.loginRequired')}</Typography>
            <Button component={Link} to="/auth/login">{t('cart.login')}</Button>
        </Box>
    );

    if (isLoading) return <Box sx={{ textAlign: 'center', py: 30 }}><CircularProgress /></Box>;
    if (error) return <Box sx={{ textAlign: 'center', py: 30 }}><Alert severity="error">{error.message}</Alert></Box>;
    if (!data) {
        return <Alert severity="error">Cart data is unavailable</Alert>;
        }
    const cartItems = data?.items ?? [];
    if (cartItems.length === 0) return <Box sx={{ textAlign: 'center', py: 30 }}><Typography variant="h5">{t('cart.empty')}</Typography></Box>;

    const handleClearCart = () => clearCart(undefined, {
        onSuccess: () => toast.success(t('cart.clearSuccess')),
        onError: () => toast.error(t('cart.clearError')),
    });


    return <>
        <Container maxWidth="lg" sx={{ py: 30 }}>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 4 }}>
                <Box>
                    <Typography variant="h1">{t('cart.title')}</Typography>
                    <Typography variant="caption" color="text.secondary">
                        {t('cart.itemsCount', { count: cartItems.length })}
                    </Typography>                </Box>
                <Stack direction="row" spacing={3}>
                    <Button  color="error" variant='contained' onClick={handleClearCart} disabled={isPending}>
                        {isPending ? t('cart.clearing') : t('cart.clearCart')} 
                    </Button>
                </Stack>
            </Stack>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Stack spacing={2}>
                        {cartItems.map((item) => <CartItems key={item.productId} item={item} />)}
                    </Stack>
                    <Button  color="warning" component={Link} variant="contained" to="/"> {t('cart.continueShopping')}</Button>

                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ p: 5 }}>
                        <CartSummary cart={data} />

                    </Card>
                </Grid>
            </Grid>
        </Container>
    </>
}