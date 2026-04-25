import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './app/store'
import SearchPage from './pages/SearchPage'
import DashboardLayout from './pages/DashboardLayout'
import OverviewPage from './pages/OverviewPage'
import ReposPage from './pages/ReposPage'
import ActivityPage from './pages/ActivityPage'

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* Entry / search */}
          <Route path="/" element={<SearchPage />} />

          {/* Dashboard shell — username in URL param */}
          <Route path="/dashboard/:username" element={<DashboardLayout />}>
            {/* Redirect /dashboard/:username → /dashboard/:username/overview */}
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<OverviewPage />} />
            <Route path="repos" element={<ReposPage />} />
            <Route path="activity" element={<ActivityPage />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}
