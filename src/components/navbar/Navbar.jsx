
import { NavLink, Link } from 'react-router'
import { Button, Container, Typography, Stack, MenuList, Box, Paper, MenuItem } from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import { useTranslation } from "react-i18next"
import { useState } from 'react'
import useHome from '../hooks/GetHome'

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

  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const { home } = useHome()
  const categories = home?.categories ?? []
  
  return (
    <Container maxWidth="xl" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Stack direction="row" spacing={3.5}>
        <Button component={NavLink} to="/" end sx={navLinkSx}>
          {t('nav.home')}
        </Button>

        <Button component={NavLink} to="/shopAll" sx={navLinkSxun}>
          {t('nav.shopAll')}
        </Button>

        <Box sx={{ position: 'relative' }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
          <Button component={NavLink} to="/categories" sx={navLinkSxun} endIcon={<KeyboardArrowDownIcon sx={{ transform: open ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />}>
            {t('nav.categories')}
          </Button>

          <Box sx={{ position: 'absolute', top: '100%', insetInlineStart: 0, pt: 1, display: open ? 'block' : 'none', zIndex: 10 }}>
            <Paper elevation={4} sx={{ minWidth: 220, maxHeight: '60vh', overflowY: 'auto' }}>
              <MenuList>
                {categories.map((c) => (
                  <MenuItem key={c.id} component={Link} to={`/shopAll?categoryId=${c.id}`} onClick={() => setOpen(false)}>
                    {c.name}
                  </MenuItem>
                ))}
              </MenuList>
            </Paper>
          </Box>
        </Box>
      </Stack>

      <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' }, color: 'text.secondary', alignItems: 'center', gap: 1.5 }}>
        <Stack direction="row" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
          <LocalShippingOutlinedIcon sx={{ fontSize: 16, color: 'primary.main' }} />
          <Typography variant="caption">{t('nav.freeShipping')}</Typography>
        </Stack>

        <Stack direction="row" spacing={3} sx={{ display: 'flex', color: 'text.secondary', alignItems: 'center', gap: 0.5 }}>
          <VerifiedOutlinedIcon sx={{ fontSize: 16, color: 'primary.main' }} />
          <Typography variant="caption">{t('nav.guarantee')}</Typography>
        </Stack>
      </Stack>
    </Container>
  )
}
