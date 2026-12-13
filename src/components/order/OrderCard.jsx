
import {Paper, Stack ,Typography ,Divider ,Box ,Button} from '@mui/material'

export default function OrderCard() {
    return <>
     <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, borderRadius: 3 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>

            <Stack direction="row" sx={{ alignItems: 'baseline', gap: 1.5, flexWrap: 'wrap' }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>#orderNumber</Typography>
            <Typography variant="caption" color="text.secondary">orderDate</Typography>
            </Stack>
            
        </Stack>

        <Divider sx={{ my: 3 }} />
        <Stack sx={{ gap: 3 }}>
            <Stack key={0} direction="row" sx={{ alignItems: 'center', gap: 3 }}>
                <Box component="img" src={'pRODUCTimage'} alt={'productnAME'}
                sx={{ width: 48, height: 48, borderRadius: 1.5, objectFit: 'cover', bgcolor: 'background.default', flexShrink: 0 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>{'productname'}</Typography>
                <Typography variant="caption" color="text.secondary">{'itemQuantity'}</Typography>
              </Box>
               <Typography variant="body2" sx={{ fontWeight: 600}}>
                {'price'}
              </Typography>
            </Stack>
        </Stack>
        <Divider sx={{ my: 3 }} />
        <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, gap: 2 }}>
        <Typography variant="caption" color="text.secondary">
          {'total'}: <Box component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>{'total'}</Box>
          
        </Typography>
        <Stack direction="row" sx={{ gap: 2, alignItems: 'center' }}>
            <Button size="small" 
              sx={{ bgcolor: 'background.box',  borderRadius: 2, px: 3 }}>
              {'track'}
            </Button>
            <Button size="small" color="inherit"  sx={{ color: 'text.secondary' }}>
              {'invoice'}
            </Button>
          
          <Button size="small" variant="outlined" color="inherit" sx={{ borderRadius: 2, px: 3 }}>
            {'viewDetails'}
          </Button>
        </Stack>
      </Stack>

    </Paper>
</>
}
