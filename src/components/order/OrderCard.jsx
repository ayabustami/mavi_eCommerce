
import {Paper,Chip, Stack ,Typography ,Divider ,Box ,Button} from '@mui/material'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'

export default function OrderCard({order}) {
    return <>
     <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, borderRadius: 3 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Box sx={{ width: 56, height: 56, flexShrink: 0, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'primary.main' }}>
              <Inventory2OutlinedIcon  sx={{width:50 ,height:50}} />
            </Box>
            <Stack direction="row" sx={{ alignItems: 'baseline', gap: 1.5, flexWrap: 'wrap' }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>{order.id}</Typography>
            <Typography variant="caption" color="text.secondary">{order.orderDate}</Typography>
            </Stack>
            <Chip size="small" label={order.status} sx={{ color: `primary.dark`, bgcolor: 'primary.light', fontWeight: 600 }}/>
        </Stack>        


        <Divider sx={{ my: 3 }} />
        <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, gap: 2 }}>
        <Typography variant="caption" color="text.secondary">
          {'total'}: <Box component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>{order.amountPaid} ILS</Box>
          
        </Typography>


        <Stack direction="row" sx={{ gap: 2, alignItems: 'center' }}>
          <Button size="small" variant="outlined" color="inherit" sx={{ borderRadius: 2, px: 3 }}>
            {'viewDetails'}
          </Button>
        </Stack>
      </Stack>

    </Paper>
</>
}
