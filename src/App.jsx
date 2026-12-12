import { QueryClient, QueryClientProvider,} from '@tanstack/react-query'
import './App.css'
import Router from './router/Router'
import { RouterProvider } from 'react-router'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import {getTheme} from './theme/theme'
import { UseThemeStore } from './store/UseThemeStore'
import { useLanguageStore } from './store/languageStore'
import { useEffect } from 'react'
import i18n from './i18n.js'
import { prefixer } from 'stylis'
import rtlPlugin from 'stylis-plugin-rtl'
import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'

const queryClient = new QueryClient()


function App() {
  const rtlCache = createCache({ key: 'muirtl', stylisPlugins: [prefixer, rtlPlugin] })
  const ltrCache = createCache({ key: 'muiltr' })
  const language = useLanguageStore((state) => state.language);
  const mode=UseThemeStore((state)=>state.mode)
  const theme= getTheme(mode);
  
  useEffect(() => {
  i18n.changeLanguage(language);
  document.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = language
  }, [language]);
  
const direction = language === 'ar' ? 'rtl' : 'ltr'


  return <>
  <CacheProvider value={direction === 'rtl' ? rtlCache : ltrCache}>

    <ThemeProvider theme={theme}>
      <QueryClientProvider client={queryClient}>
        <CssBaseline/>
        <div className="App">  
            <RouterProvider router={Router} />
          <ReactQueryDevtools initialIsOpen={false} />
        </div>
      </QueryClientProvider>
    </ThemeProvider>
    </CacheProvider>
  </>

}

export default App
