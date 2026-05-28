import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Insight from "./pages/Insight/Insight";
import Invoices from "./pages/Invoices/Invoices";
import Products from "./pages/Products/Products";
import Reimburse from "./pages/Reimburse/Reimburse";
import Inbox from "./pages/Inbox/Inbox";
import PeopleTeams from "./pages/PeopleTeams/PeopleTeams";
import Settings from "./pages/Settings/Settings";
import HelpCenter from "./pages/HelpCenter/HelpCenter";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="insight" element={<Insight />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="products" element={<Products />} />
          <Route path="reimburse" element={<Reimburse />} />
          <Route path="inbox" element={<Inbox />} />
          <Route path="people-teams" element={<PeopleTeams />} />
          <Route path="settings" element={<Settings />} />
          <Route path="help-center" element={<HelpCenter />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
