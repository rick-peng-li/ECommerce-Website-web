import { Outlet } from 'react-router-dom'
import Header from './components/Header/Header'
import TemplateProvider from './components/TemplateProvider'
import ContextProvider from './context/ContextProvider'

function App() {
  return (
    <TemplateProvider>
      <ContextProvider>
        <Header />
        <main style={{ marginTop: 54 }}>
          <Outlet />
        </main>
      </ContextProvider>
    </TemplateProvider>
  )
}

export default App
