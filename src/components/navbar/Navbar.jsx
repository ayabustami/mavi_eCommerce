import {  NavLink } from 'react-router'
import { Box, Button, Container, Typography,Stack ,Link } from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import { useTranslation } from "react-i18next";

const navLinkSx = {
  color: 'text.primary',
  borderRadius: 0,
  py: 1.75,
  px: 0.5,
  borderBottom: '2px solid transparent',
  '&:hover': { bgcolor: 'transparent', color: 'primary.main' },
  '&.active, &.current': { color: 'primary.main', borderBottomColor: 'primary.main' },
}
const navLinkSxun = {
  color: 'text.secondary',
  borderRadius: 0,
  py: 1.75,
  px: 0.5,
  borderBottom: '2px solid transparent',
  '&:hover': { bgcolor: 'transparent', color: 'primary.main' },
  '&.active': { color: 'primary.main', borderBottomColor: 'primary.main' },
}

export default function Navbar() {

   const {t} = useTranslation();

  return <>
    <Box component="nav" aria-label="Main navigation" sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="xxl" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Stack direction="row" spacing={3.5}>
          <Button component={NavLink} to="/" end sx={navLinkSx}> {t('nav.home')} </Button>
          <Button component={NavLink} to="/shopAll" sx={navLinkSxun}> {t('nav.shopAll')} </Button>
          <Button component={NavLink} to="/categories" endIcon={<KeyboardArrowDownIcon />} sx={navLinkSxun}>
            {t('nav.categories')}
          </Button>
        </Stack>

        <Stack direction="row" spacing={3} sx={{ display: 'flex' , color: 'text.secondary' , alignItems: 'center', gap: 1.5}}>
          <Stack direction="row" sx={{ display: 'flex', alignItems: 'center',justifyContent: 'center', gap: 0.5 }}>
            <LocalShippingOutlinedIcon sx={{ fontSize: 16, color: 'primary.main' }} />
            <Typography variant="caption">{t('nav.freeShipping')}</Typography>
          </Stack>
          <Stack direction="row" spacing={3} sx={{display: 'flex' , color: 'text.secondary' , alignItems: 'center', gap: 0.5}}>
            <VerifiedOutlinedIcon sx={{ fontSize: 16, color: 'primary.main' }} />
            <Typography variant="caption">{t('nav.guarantee')}</Typography>
          </Stack>
        </Stack>
      </Container>

    </Box>
  </>
}