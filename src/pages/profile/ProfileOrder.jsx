import useProfile from '../../components/hooks/GetProfile';
import OrderCard from '../../components/order/OrderCard'
import {Typography,Stack, Alert, Box, CircularProgress, } from '@mui/material'

export default function ProfileOrder() {
    const { data, isLoading, error } = useProfile()
    if (isLoading) return <CircularProgress />;
    if (error) return <Alert severity="error">Error loading profile</Alert>;
    console.log(data.orders)


  return <>
    <div>ProfileOrder</div>
    {data.orders.length === 0 ? (
        <Typography color="text.secondary" sx={{ textAlign: 'center', py: 10 }}>{t('orders.empty')}</Typography>
      ) : (
        <Stack sx={{ gap: 4 }}>
          {data.orders.map((order) => <OrderCard key={order.id} order={order} />)}
        </Stack>
      )}

    <Box>
      
    </Box>
  </>
}
