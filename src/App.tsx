import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import InternalWorkspace from "@/pages/InternalWorkspace";
import SoftwareSolutions from "@/pages/SoftwareSolutions";
import SolarSolutions from "@/pages/SolarSolutions";
import SecuritySolutions from "@/pages/SecuritySolutions";
import AutomationSolutions from "@/pages/AutomationSolutions";
import BusinessManagementSystems from "@/pages/BusinessManagementSystems";
import CrmErpPlatforms from "@/pages/CrmErpPlatforms";
import InternalToolsPortals from "@/pages/InternalToolsPortals";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/services/software-solutions" element={<SoftwareSolutions />} />
            <Route path="/services/security-solutions" element={<SecuritySolutions />} />
            <Route path="/services/automation-solutions" element={<AutomationSolutions />} />
            <Route path="/services/solar-solutions" element={<SolarSolutions />} />
            <Route path="/services/business-management-systems" element={<BusinessManagementSystems />} />
            <Route path="/services/crm-erp-platforms" element={<CrmErpPlatforms />} />
            <Route path="/services/internal-tools-portals" element={<InternalToolsPortals />} />
          </Route>
          <Route path="/internal" element={<InternalWorkspace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
