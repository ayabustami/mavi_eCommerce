
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { Box, Card, IconButton, Typography, Button, Stack, Chip } from '@mui/material';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import UseUpdateCart from '../hooks/UseUpdateCart.';
import UseRemoveItemCart from '../hooks/UseRemoveItemCart';
import { useTranslation } from 'react-i18next';

export default function CartItems({ item }) {
     const { t } = useTranslation();
    
    const { mutate: updateCart, isPending } = UseUpdateCart();
    const { mutate: deleteItemCart, isPending: removeIsPending } = UseRemoveItemCart();

    const changeCount = (count) => updateCart({ productId: item.productId, count });
    const handleDelete = () => deleteItemCart({ productId: item.productId }, {
        onSuccess: () => toast.success(t('cart.itemRemoved')),
        onError: () => toast.error(t('cart.removeError'))

    });

    return <>
        <Card sx={{ display: 'flex', gap: 3, p: 3 }}>
            {item.productImage && (
                <Box component="img" src={item.productImage} alt={item.productName}
                    sx={{ width: 90, height: 90, objectFit: 'contain', borderRadius: 2 }} />
            )}
            <Box sx={{ flex: 1, alignSelf: 'center' }}>
                <Typography sx={{ fontWeight: 600 }}>{item.productName}</Typography>
                <Stack direction="row" sx={{ alignItems: 'center', gap: 2, mt: 1 }}>
                    <Typography sx={{ fontWeight: 600 }}>${item.finalPrice}</Typography>
                    {item.discount > 0 && <>
                        <Typography variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through' }}>${item.price}</Typography>
                        <Chip size="small" color="error" label={`-${item.discount}%`} />
                    </>}
                </Stack>
            </Box>
            <Stack sx={{ alignItems: 'flex-end', gap: 1 }}>
                <Typography variant="caption" color="text.secondary">{t('cart.subtotal')}</Typography>
                <Typography sx={{ fontWeight: 600 }}>${item.totalPrice}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 2 }}>
                    <IconButton size="small" onClick={() => changeCount(item.count - 1)} disabled={isPending || item.count <= 1}>
                        <RemoveIcon fontSize="small" />
                    </IconButton>
                    <Typography sx={{ px: 3 }}>{item.count}</Typography>
                    <IconButton size="small" onClick={() => changeCount(item.count + 1)} disabled={isPending}>
                        <AddIcon fontSize="small" />
                    </IconButton>
                </Box>
                <Button size="small" color="inherit" startIcon={<DeleteOutlineOutlinedIcon />} onClick={handleDelete} disabled={removeIsPending}>
                    {t('cart.remove')}
                </Button>
            </Stack>
        </Card>
    </>
}