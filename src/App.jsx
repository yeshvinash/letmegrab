import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";
import { Suspense, lazy, useEffect, useState } from "react";
import Loader from "./components/ui/Loader/Loader";
import Preloader from "./components/ui/Loader/Preloader";

const LazyDashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const LazyInsight = lazy(() => import("./pages/Insight/Insight"));
const LazyInvoices = lazy(() => import("./pages/Invoices/Invoices"));
const LazyProducts = lazy(() => import("./pages/Products/Products"));
const LazyReimburse = lazy(() => import("./pages/Reimburse/Reimburse"));
const LazyInbox = lazy(() => import("./pages/Inbox/Inbox"));
const LazyPeopleTeams = lazy(() => import("./pages/PeopleTeams/PeopleTeams"));
const LazySettings = lazy(() => import("./pages/Settings/Settings"));
const LazyHelpCenter = lazy(() => import("./pages/HelpCenter/HelpCenter"));

const withSuspense = (Component) => (
  <Suspense fallback={<Loader label="Loading page..." />}>
    <Component />
  </Suspense>
);

const App = () => {
  const [isBootLoading, setIsBootLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsBootLoading(false);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, []);

  if (isBootLoading) {
    return <Preloader />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={withSuspense(LazyDashboard)} />
          <Route path="insight" element={withSuspense(LazyInsight)} />
          <Route path="invoices" element={withSuspense(LazyInvoices)} />
          <Route path="products" element={withSuspense(LazyProducts)} />
          <Route path="reimburse" element={withSuspense(LazyReimburse)} />
          <Route path="inbox" element={withSuspense(LazyInbox)} />
          <Route path="people-teams" element={withSuspense(LazyPeopleTeams)} />
          <Route path="settings" element={withSuspense(LazySettings)} />
          <Route path="help-center" element={withSuspense(LazyHelpCenter)} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
