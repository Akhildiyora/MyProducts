import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DataContext from "./Components/DataContext.jsx";
import ThemeProvider from "./Components/Theme";
import KartProvider from './Components/KartContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <DataContext>
        <KartProvider>
          <App />
        </KartProvider>
      </DataContext>
    </ThemeProvider>
  </StrictMode>,
)
