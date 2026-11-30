import { Navigate, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { Questions } from './pages/Questions';
import { Alternative } from './pages/Alternative';
import { Privacy, Terms } from './pages/Legal';
import { Login } from './pages/Login';
import { Start } from './pages/Start';
import { Signup } from './pages/Signup';
import { OrgShell } from './pages/OrgShell';
import { Today } from './pages/Today';
import { Tasks } from './pages/Tasks';
import { TaskEdit } from './pages/TaskEdit';
import { TaskDetail } from './pages/TaskDetail';
import { People } from './pages/People';
import { Person } from './pages/Person';
import { Settings } from './pages/Settings';
import { Import } from './pages/Import';
import { VolunteerPage } from './pages/VolunteerPage';
import { Needs } from './pages/Needs';
import { Offers } from './pages/Offers';
import { Admin } from './pages/Admin';
import { RoleDetail, Roles } from './pages/Roles';
import { Reports } from './pages/Reports';
import { BROWSER_DEMO } from './demoMode';

/** The browser demo has no sign-in. A full load signs the visitor in again. */
function DemoLogin() {
  const next = new URLSearchParams(location.search).get('next');
  location.replace(next && next.startsWith('/') && !next.startsWith('//') ? next : '/');
  return null;
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={BROWSER_DEMO ? <DemoLogin /> : <Login />} />
      <Route path="/me" element={<VolunteerPage />} />
      <Route path="/" element={<Home />} />
      <Route path="/questions" element={<Questions />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/wildapricot-alternative" element={<Alternative id="wildapricot" />} />
      <Route path="/galaxy-digital-alternative" element={<Alternative id="galaxy" />} />
      <Route path="/start" element={<Start />} />
      <Route path="/signup" element={BROWSER_DEMO ? <Navigate to="/start?demo=1" replace /> : <Signup />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/o/:orgId" element={<OrgShell />}>
        <Route index element={<Navigate to="today" replace />} />
        <Route path="today" element={<Today />} />
        <Route path="needs" element={<Needs />} />
        <Route path="needs/:needId" element={<Needs />} />
        <Route path="offers" element={<Offers />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="tasks/new" element={<TaskEdit />} />
        <Route path="tasks/:taskId" element={<TaskDetail />} />
        <Route path="tasks/:taskId/edit" element={<TaskEdit />} />
        <Route path="people" element={<People />} />
        <Route path="people/:volunteerId" element={<Person />} />
        <Route path="roles" element={<Roles />} />
        <Route path="reports" element={<Reports />} />
        <Route path="roles/:roleId" element={<RoleDetail />} />
        <Route path="settings" element={<Settings />} />
        <Route path="settings/:section" element={<Settings />} />
        <Route path="import" element={<Import />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
