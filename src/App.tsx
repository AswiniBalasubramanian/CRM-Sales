import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './store/auth'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ManagerHome from './pages/ManagerHome'
import Opportunities from './pages/Opportunities'
import OpportunityDetail from './pages/OpportunityDetail'
import Quotations from './pages/Quotations'
import Calls from './pages/Calls'
import CallDetail from './pages/CallDetail'
import Contacts from './pages/Contacts'
import Tasks from './pages/Tasks'
import Pipeline from './pages/Pipeline'
import DealPulse from './pages/DealPulse'
import DealsGantt from './pages/DealsGantt'
import ManagerDealDetail from './pages/ManagerDealDetail'
import AiCoaching from './pages/AiCoaching'
import { AppShell } from './components/AppShell'

function Protected({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/" replace />
  return <AppShell>{children}</AppShell>
}

/** Role-aware home — rep sees Dashboard, manager sees ManagerHome.
 *  Same shell, same top bar, same left nav — only context differs. */
function RoleHome() {
  const { user } = useAuth()
  return user?.role === 'sales-manager' ? <ManagerHome /> : <Dashboard />
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Shared shell for everyone */}
        <Route path="/app/home"                      element={<Protected><RoleHome /></Protected>} />
        <Route path="/app/pipeline"                  element={<Protected><Pipeline /></Protected>} />
        <Route path="/app/opportunities"             element={<Protected><Opportunities /></Protected>} />
        <Route path="/app/opportunities/:id"         element={<Protected><OpportunityDetail /></Protected>} />
        <Route path="/app/quotations"                element={<Protected><Quotations /></Protected>} />
        <Route path="/app/calls"                     element={<Protected><Calls /></Protected>} />
        <Route path="/app/calls/:id"                 element={<Protected><CallDetail /></Protected>} />
        <Route path="/app/contacts"                  element={<Protected><Contacts /></Protected>} />
        <Route path="/app/tasks"                     element={<Protected><Tasks /></Protected>} />

        {/* Manager drill-down pages — same shell, just deeper routes */}
        <Route path="/app/manager"                   element={<Navigate to="/app/home" replace />} />
        <Route path="/app/manager/deal-pulse"        element={<Protected><DealPulse /></Protected>} />
        <Route path="/app/manager/deals"             element={<Protected><DealsGantt /></Protected>} />
        <Route path="/app/manager/deals/:id"         element={<Protected><ManagerDealDetail /></Protected>} />
        <Route path="/app/manager/coach/:id"         element={<Protected><AiCoaching /></Protected>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
