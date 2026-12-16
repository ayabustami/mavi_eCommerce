import { Box, Button, IconButton } from '@mui/material'
import { Outlet } from 'react-router'
import AuthFooter from '../../components/footer/authFooter/AuthFooter'
import { UseThemeStore } from '../../store/UseThemeStore'
import { useLanguageStore } from '../../store/languageStore'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'



export default function AuthLayout() {
    const mode = UseThemeStore((state) => state.mode)
    const toggleMode = UseThemeStore((state) => state.toggleMode)
    const language = useLanguageStore((state) => state.language)
    const toggleLanguage = useLanguageStore((state) => state.toggleLanguage)

  return <>
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', bgcolor: 'background.default' }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2, p: 4 }}>
        <IconButton onClick={toggleMode}>
          {mode === 'dark' ? <LightModeOutlinedIcon /> : <DarkModeIcon />}
        </IconButton>
        <Button onClick={toggleLanguage}>
          {language === 'en' ? 'العربية' : 'English'}
        </Button>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Outlet />
      </Box>
    </Box>
    <AuthFooter />
  </>
}