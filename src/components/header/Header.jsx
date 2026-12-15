import { Avatar,Button, AppBar, Box, Container, IconButton, Typography, Toolbar, Stack, Divider, Menu,MenuItem,ListItemIcon } from '@mui/material'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import LogoutIcon from '@mui/icons-material/Logout'
import DarkModeIcone from '@mui/icons-material/DarkMode'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import Logo from '../logo/Logo'
import WhiteLogo from '../logo/WhiteLogo'
import SearchBar from '../searchBar/SearchBar'
import Navbar from '../navbar/Navbar'
import useProfile from '../hooks/GetProfile'
import { UseAuthStore } from '../../store/UseAuthStore'
import { UseThemeStore } from '../../store/UseThemeStore'
import { useLanguageStore } from '../../store/languageStore'
import { useState } from 'react'
import MenuIcon from '@mui/icons-material/Menu'


export default function Header() {
  const { t } = useTranslation()
  const language = useLanguageStore((state) => state.language)
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage)

  const token = UseAuthStore((state) => state.Token)
  const logout = UseAuthStore((state) => state.logout)

  const mode = UseThemeStore((state) => state.mode)
  const toggleMode = UseThemeStore((state) => state.toggleMode)
  const [openMobileMenu, setOpenMobileMenu] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const menuOpen = Boolean(anchorEl)
  const handleOpen = (e) => setAnchorEl(e.currentTarget)
  const handleClose = () => setAnchorEl(null)

  const { data: profile } = useProfile()

  return <>
    <Box component="header">
      <AppBar position="fixed"
        sx={{ bgcolor: 'background.paper', color: 'text.primary', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(0, 0, 0, 0.08)' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{
            width: '100%', display: 'grid', alignItems: 'center', py: 2, minHeight: 'auto',
            gridTemplateAreas: { xs: '"logo actions" "search search"', md: '"logo search actions"' },
            gridTemplateColumns: { xs: '1fr auto', md: 'auto minmax(320px, 560px) auto' },
            gap: { xs: 2, md: 3 },
          }}>
            <Box sx={{ gridArea: 'logo' }}>
              {mode === 'dark' ? <WhiteLogo /> : <Logo />}
            </Box>

            <Box sx={{ gridArea: 'search', width: '100%', minWidth: 0 }}>
              <SearchBar />
            </Box>

            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', gridArea: 'actions', justifySelf: 'end' }}>
              <IconButton component={Link} to="/cart" aria-label="Cart" sx={{ color: 'text.primary' }}>
                  <ShoppingBagOutlinedIcon />
              </IconButton>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center', gridArea: 'actions', justifySelf: 'end'}}>
                
                <IconButton aria-label="Wishlist" sx={{ color: 'text.primary'}}>
                  <FavoriteBorderIcon />
                </IconButton>
                <IconButton onClick={toggleMode} sx={{ color: 'text.primary' }}>
                  {mode === 'dark' ? <LightModeOutlinedIcon /> : <DarkModeIcone />}
                </IconButton>
                <Button onClick={toggleLanguage} size="small" sx={{ minWidth: 0, px: { xs: 1, md: 2 } }}>
                  <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
                    {language === 'en' ? 'العربية' : 'English'}
                  </Box>
                  <Box component="span" sx={{ display: { xs: 'inline', md: 'none' } }}>
                    {language === 'en' ? 'ع' : 'EN'}
                  </Box>
                </Button>
              {token ? <>
                    <IconButton onClick={handleOpen} aria-controls={openMobileMenu ? 'account-menu' : undefined} aria-haspopup="true" aria-expanded={openMobileMenu ? 'true' : undefined}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: 14 }}>
                        {profile?.fullName?.slice(0, 2).toUpperCase()}
                      </Avatar>
                    </IconButton>
                  </> : <>
                    <Button component={Link} color="inherit" to="/auth/login">{t('Header.signIn')}</Button>
                    <Button component={Link} variant="contained" to="/auth/register">{t('Header.signUp')}</Button>
                   </> }
              </Stack>
            </Stack>
          </Toolbar>
        </Container>
      <Divider sx={{color:'primary.light'}}/>
      <Navbar />
    </AppBar>
  </Box>
    <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={menuOpen}
          onClose={handleClose}
          onClick={handleClose}
          slotProps={{  paper: { elevation: 0, sx: { overflow: 'visible',  filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',mt: 1.5, minWidth: 200,
                '&::before': { content: '""', display: 'block', position: 'absolute', top: 0,  right: 14, width: 10, height: 10,  bgcolor: 'background.paper', transform: 'translateY(-50%) rotate(45deg)', zIndex: 0,}}}}}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }} >
          <MenuItem component={Link} to="/profile">{t('profile.personalInfo')}</MenuItem>
          <MenuItem component={Link} to="/profile/orders">{t('profile.myOrders')}</MenuItem>
          <Divider />
          <MenuItem onClick={logout}>
            <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
            {t('profile.logout')}
          </MenuItem>
    </Menu>
  </>
}