import { Routes, Route } from 'react-router-dom'
import { DocsLayout } from './layout/DocsLayout'
import { HomePage } from './pages/HomePage'
import { InstallationPage } from './pages/InstallationPage'
import { UsagePage } from './pages/UsagePage'
import { ComponentsPage } from './pages/ComponentsPage'
import { DesignSystemPage } from './pages/DesignSystemPage'

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route element={<DocsLayout />}>
        <Route path="/installation" element={<InstallationPage />} />
        <Route path="/usage" element={<UsagePage />} />
        <Route path="/components" element={<ComponentsPage />} />
        <Route path="/design-system" element={<DesignSystemPage />} />
      </Route>
    </Routes>
  )
}
