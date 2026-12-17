import { Typography, Divider, Stack, TextField, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link ,useLocation} from 'react-router';

export default function CartSummary({ cart }) {
    const {t} =useTranslation();
    console.log(cart)
    const { subTotal, totalDiscount, cartTotal } = cart;
    const location = useLocation();
    const isCheckoutPage = location.pathname === "/checkout";


    return <>
        <Typography variant="h3" sx={{ mb: 3 }}>{t('cart.orderSummary')}</Typography>
        <Divider />
        <Stack direction="row" sx={{ justifyContent: 'space-between', py: 2 }}>
            <Typography variant="body2" color="text.secondary">{t('cart.subtotal')}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>{`$${subTotal.toFixed(2)}`}</Typography>
        </Stack>
        <Stack direction="row" sx={{ justifyContent: 'space-between', py: 2 }}>
            <Typography variant="body2" color="text.secondary">{t('cart.estimatedShipping')}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>{t('cart.calculatedAtCheckout')}</Typography>
        </Stack>
        <Stack direction="row" sx={{ justifyContent: 'space-between', py: 2 }}>
            <Typography variant="body2" color="text.secondary">{t('cart.discount')}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>{`-$${totalDiscount.toFixed(2)}`}</Typography>
        </Stack>
        <Divider />
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', py: 3 }}>
            <Typography sx={{ fontWeight: 600 }}>{t('cart.total')}</Typography>
            <Typography variant="h3" color="primary">${cartTotal.toFixed(2)}</Typography>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
            <TextField fullWidth size="small" placeholder="Promo code" />
            <Button>{t('cart.apply')}</Button>
        </Stack>
        
       {!isCheckoutPage?<>
        <Button variant="contained" fullWidth sx={{ py: 1.5, fontWeight: 700 }} component={Link} to="/checkout">
        {t('cart.checkout')}     
         </Button> </> :<></>}
    </>
}