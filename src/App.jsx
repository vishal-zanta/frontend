import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "sonner";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate,
  useRouteError,
  useNavigate,
} from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "./api/auth.api";
import FullScreenLoader from "./components/FullScreenLoader";
import PageNotFound from "./lib/PageNotFound";

import ScrollToTop from "./components/ScrollToTop";
// Page imports
import PortalHome from "./pages/PortalHome";
import CitizenPortalHome from "./pages/CitizenPortalHome";
import CompliantDetails from "./pages/citizen/complaint-details";
import SahyogVariant2 from "./pages/sahyog-variants/2";
import SahyogPageVariant1 from "./pages/sahyog-variants/1";
import SahyogLayout from "./pages/sahyog/layouts/SahyogLayout";
import SahyogHomePage from "./pages/sahyog/pages/homepage";
import SahyogNewLayout from "./pages/sahyog/layouts/SahyogNewLayout";
import Faq from "./pages/sahyog/pages/faq";
import SivirDates from "./pages/sahyog/pages/sivir-dates";
import CitizenProtectedRoute from "./components/CitizenProtectedRoute";
import CitizenDashboard from "./pages/citizen/dashboard";
import RaiseComplaint from "./pages/citizen/raise-complaint";
import TrackComplaint from "./pages/citizen/track-complaint";
import CitizenFeedback from "./pages/citizen/citizen-feedback";
import CitizenSettings from "./pages/citizen/CitizenSettings";
import { ProfileProvider } from "./context/ProfileContext";
import AccessibilityProvider from "./context/AccessibilityContext";
import { saveVisitor } from "./api/global.api";
import OfficerDashboard from "./pages/officer/officer-dashboard";
import OfficerComplaints from "./pages/officer/officer-complaints";
import CRMDashboard from "./pages/crm/crm-dashboard";
import CRMRaiseComplaint from "./pages/crm/raise-ccm-complaint";
import CallTracker from "./pages/crm/CallTracker";
import ShiftManagement from "./pages/crm/shift-management";
import IncomingCall from "./pages/crm/incoming-calls";
import CallHistoryLog from "./pages/crm/call-history-log";
import TrackCCMComplaint from "./pages/crm/track-ccm-complaint";
import Inmail from "./pages/crm/inmail";
import MyBreaks from "./pages/crm/my-breaks";
import TrackAgent from "./pages/crm/track-agent";
import CRMTasks from "./pages/crm/tasks";
import AdminDashboard from "./pages/admin/dashboard";
import OperationalDashboards from "./pages/admin/operational-dashboard";
import AIReports from "./pages/admin/AIReports";
import PerformanceDashboard from "./pages/admin/PerformanceDashboard";
import MISReports from "./pages/admin/mis";
import WorkflowConfig from "./pages/admin/workflow-levels";
import SLAConfig from "./pages/admin/sla-config";
import OfficerTagging from "./pages/admin/officer-tagging";
import MasterData from "./pages/admin/master-data";
import UserManagement from "./pages/admin/user-management";
import ManageLinks from "./pages/admin/ManageLinks";
import AuditTrail from "./pages/admin/AuditTrail";
import AdminCallHistory from "./pages/admin/AdminCallHistory";
import ChatHistory from "./pages/admin/chat-history";
import ManageOfficers from "./pages/admin/ManageOfficers";
import ManageAgents from "./pages/admin/ManageAgents";
import AdminSettings from "./pages/admin/settings";
import KnowledgeBase from "./pages/admin/knowledge-base";


import OfficerSettings from "./pages/officer/OfficerSettings";
import CRMSettings from "./pages/crm/CRMSettings";
import FieldVisits from "./pages/officer/field-visits";
import CCEOperationalDashboard from "./pages/crm/CCEOperationalDashboard";
import Profile from "./pages/profile";
import Login from "./pages/Login";
import ErrorPage from "./components/ErrorPage";
import { useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import PermissionChecker from "./components/PermissionChecker";
import NotAuthorized from "./pages/NotAuthorized";
import {
  ADMIN_ROLES,
  CCE_ONLY_ROLES,
  CCS_ONLY_ROLES,
  CCE_ROLES,
  PERMISSIONS,
} from "./utils/constants";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import CallStats from "./pages/crm/call-stats";
import LanguageContextProvider from "./context/LanguageContext";
import ThemeContextProvider from "./context/ThemeContext";
import OfficerWrapper from "./pages/officer/OfficerWrapper";
import PortalLayout from "./components/PortalLayout";

const RootLayout = () => {
  useEffect(() => {
    saveVisitor().catch(() => {});
  }, []);

  return (
    <>
      <ScrollToTop />
      <AuthProvider>
        <ProfileProvider>
          <AccessibilityProvider>
            <LanguageContextProvider>
              <Outlet />
            </LanguageContextProvider>
          </AccessibilityProvider>
        </ProfileProvider>
      </AuthProvider>
    </>
  );
};

const RouteErrorPage = () => {
  const err = useRouteError();
  const navigate = useNavigate();
  return <ErrorPage error={err} resetErrorBoundary={() => navigate(0)} />;
};
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        path: "",
        element: <SahyogVariant2 />,
      },
      {
        path: "staff-login",
        element: <PortalHome />,
      },
      {
        path: "login",
        element: <CitizenPortalHome />,
      },
      {
        path: "complaint",
        element: <CompliantDetails />,
      },
      {
        path: "sahyog-variant",
        element: <Outlet />,
        children: [
          {
            path: "1",
            element: <SahyogPageVariant1 />,
          },
          {
            path: "2",
            element: <SahyogLayout />,
            children: [
              {
                index: true,
                element: <SahyogHomePage />,
              },
            ],
          },
        ],
      },
      {
        path: "citizen",
        element: (
          <CitizenProtectedRoute>
            <Outlet />
          </CitizenProtectedRoute>
        ),
        children: [
          {
            path: "",
            element: <CitizenDashboard />,
          },
          {
            path: "raise",
            element: <RaiseComplaint role="citizen" />,
          },
          {
            path: "track",
            element: <TrackComplaint role="citizen" />,
          },
          {
            path: "feedback",
            element: <CitizenFeedback />,
          },
          {
            path: "settings",
            element: <CitizenSettings />,
          },
        ],
      },
      {
        path: "sahyog",
        element: <SahyogNewLayout />,
        children: [
          {
            index: true,
            element: <Navigate to={"/"} replace />,
          },
          {
            path: "faq",
            element: <Faq />,
          },
          {
            path: "sivir-dates",
            element: <SivirDates />,
          },
        ],
      },
      
      {
        path: "unauthorized",
        element: <NotAuthorized />,
      },
      {
        element: (
          <AdminProtectedRoute>
            <PortalLayout />
          </AdminProtectedRoute>
        ),
        children: [
          {
            path: "profile",
            element: <Profile />,
          },
          {
            path: "officer",
            element : <OfficerWrapper/>,
            children: [
              {
                path: "",
                element: (
                  <PermissionChecker permission={PERMISSIONS.OFFICER_DASHBOARD}>
                    <OfficerDashboard />
                  </PermissionChecker>
                ),
              },
              {
                path: "complaints",
                element: (
                  <PermissionChecker permission={PERMISSIONS.MY_COMPLAINTS}>
                    <OfficerComplaints />
                  </PermissionChecker>
                ),
              },
              {
                path: "field-visits",
                element: (
                  <PermissionChecker permission={PERMISSIONS.FIELD_VISITS}>
                    <FieldVisits />
                  </PermissionChecker>
                ),
              },
              {
                path: "settings",
                element: <OfficerSettings />,
              },
            ],
          },
          {
            path: "crm",
            children: [
              {
                path: "",
                element: (
                  <PermissionChecker
                    permission={PERMISSIONS.CCE_DASHBOARD}
                    rolePermission={{ include: [...CCE_ROLES] }}
                  >
                    <CRMDashboard />
                  </PermissionChecker>
                ),
              },
              {
                path: "operational",
                element: (
                  <PermissionChecker
                    rolePermission={{ include: [...CCS_ONLY_ROLES] }}
                  >
                    <CCEOperationalDashboard />
                  </PermissionChecker>
                ),
              },
              {
                path: "raise",
                element: (
                  <PermissionChecker
                    permission={PERMISSIONS.RAISE_COMPLAINTS}
                    rolePermission={{ include: [...CCE_ONLY_ROLES] }}
                  >
                    <CRMRaiseComplaint />
                  </PermissionChecker>
                ),
              },
              {
                path: "calls",
                element: (
                  <PermissionChecker permission={PERMISSIONS.CALL_TRACKER}>
                    <CallTracker />
                  </PermissionChecker>
                ),
              },
              {
                path: "shift",
                element: (
                  <PermissionChecker permission={PERMISSIONS.SHIFT_AGENT}>
                    <ShiftManagement />
                  </PermissionChecker>
                ),
              },
              {
                path: "incoming-call",
                element: (
                  <PermissionChecker
                    rolePermission={{ include: [...CCE_ROLES] }}
                  >
                    <IncomingCall />
                  </PermissionChecker>
                ),
              },
              {
                path: "history",
                element: (
                  <PermissionChecker permission={PERMISSIONS.CALL_HISTORY_LOG}>
                    <CallHistoryLog />
                  </PermissionChecker>
                ),
              },
              {
                path: "track-complaint",
                element: (
                  <PermissionChecker permission={PERMISSIONS.TRACK_COMPLAINTS}>
                    <TrackCCMComplaint />
                  </PermissionChecker>
                ),
              },
              {
                path: "settings",
                element: <CRMSettings />,
              },
              {
                path: "call-stats",
                element: (
                  <PermissionChecker permission={PERMISSIONS.CALL_STATS}>
                    <CallStats />
                  </PermissionChecker>
                ),
              },
              {
                path: "tasks",
                element: (
                  <PermissionChecker
                    rolePermission={{ include: [...CCE_ROLES] }}
                  >
                    <CRMTasks />
                  </PermissionChecker>
                ),
              },
              {
                path: "inmail",
                element: (
                  <PermissionChecker
                    rolePermission={{ include: [...CCE_ROLES] }}
                  >
                    {" "}
                    <Inmail />
                  </PermissionChecker>
                ),
              },
              {
                path: "my-breaks",
                element: (
                  <PermissionChecker
                    rolePermission={{ include: [...CCE_ONLY_ROLES] }}
                  >
                    <MyBreaks />
                  </PermissionChecker>
                ),
              },
              {
                path: "track-agent",
                element: (
                  <PermissionChecker permission={PERMISSIONS.TRACK_AGENT}>
                    <TrackAgent />
                  </PermissionChecker>
                ),
              },
            ],
          },
          {
            path: "admin",
            children: [
              {
                path: "",
                element: (
                  <PermissionChecker permission={PERMISSIONS.ADMIN_DASHBOARD}>
                    <AdminDashboard />
                  </PermissionChecker>
                ),
              },
              {
                path: "operational",
                element: (
                  <PermissionChecker
                    permission={PERMISSIONS.OPERATIONAL_DASHBOARD}
                  >
                    <OperationalDashboards />
                  </PermissionChecker>
                ),
              },
              {
                path: "ai-reports",
                element: (
                  <PermissionChecker permission={PERMISSIONS.AI_REPORTS}>
                    <AIReports />
                  </PermissionChecker>
                ),
              },
              {
                path: "performance",
                element: (
                  <PermissionChecker
                    permission={PERMISSIONS.PERFORMANCE_DASHBOARD}
                  >
                    <PerformanceDashboard />
                  </PermissionChecker>
                ),
              },
              {
                path: "mis",
                element: (
                  <PermissionChecker permission={PERMISSIONS.MIS_REPORTS}>
                    <MISReports />
                  </PermissionChecker>
                ),
              },
              {
                path: "workflow",
                element: (
                  <PermissionChecker
                    permission={PERMISSIONS.WORKFLOW_MANAGEMENT}
                  >
                    <WorkflowConfig />
                  </PermissionChecker>
                ),
              },
              {
                path: "sla",
                element: (
                  <PermissionChecker permission={PERMISSIONS.SLA_CONFIGURATION}>
                    <SLAConfig />
                  </PermissionChecker>
                ),
              },
              {
                path: "officer-tagging",
                element: (
                  <PermissionChecker permission={PERMISSIONS.OFFICER_TAGGING}>
                    <OfficerTagging />
                  </PermissionChecker>
                ),
              },
              {
                path: "master-data",
                element: (
                  <PermissionChecker permission={PERMISSIONS.MASTER_DATA}>
                    <MasterData />
                  </PermissionChecker>
                ),
              },
              {
                path: "users",
                element: (
                  <PermissionChecker permission={PERMISSIONS.USER_MANAGEMENT}>
                    <UserManagement />
                  </PermissionChecker>
                ),
              },
              {
                path: "manage-links",
                element: (
                  <PermissionChecker permission={PERMISSIONS.MANAGE_LINKS}>
                    <ManageLinks />
                  </PermissionChecker>
                ),
              },
              {
                path: "audit",
                element: (
                  <PermissionChecker permission={PERMISSIONS.AUDIT_TRAIL}>
                    <AuditTrail />
                  </PermissionChecker>
                ),
              },
              {
                path: "call-history",
                element: (
                  <PermissionChecker permission={PERMISSIONS.CALL_HISTORY}>
                    <AdminCallHistory />
                  </PermissionChecker>
                ),
              },
              {
                path: "chat-history",
                element: (
                  <PermissionChecker
                    rolePermission={{ include: [...ADMIN_ROLES] }}
                  >
                    <ChatHistory />
                  </PermissionChecker>
                ),
              },
               {
                path: "knowledge-base",
                element: (
                  <PermissionChecker
                    permission={PERMISSIONS.KNOWLEDGE_BASE}
                    // rolePermission={{ include: [...ADMIN_ROLES] }}
                  >
                    <KnowledgeBase />
                  </PermissionChecker>
                ),
              },
              {
                path: "officers",
                element: (
                  <PermissionChecker permission={PERMISSIONS.MANAGE_OFFICERS}>
                    <ManageOfficers />
                  </PermissionChecker>
                ),
              },
              {
                path: "agents",
                element: (
                  <PermissionChecker permission={PERMISSIONS.MANAGE_AGENTS}>
                    <ManageAgents />
                  </PermissionChecker>
                ),
              },
              {
                path: "settings",
                element: (
                  <PermissionChecker>
                    <AdminSettings />
                  </PermissionChecker>
                ),
              },
            ],
          },
        ],
      },

      {
        path: "*",
        element: <PageNotFound />,
      },
    ],
  },
]);

function App() {
  return (
    <ThemeContextProvider>
      {/* <AuthProvider> */}
      {/* <LanguageContextProvider> */}
      <QueryClientProvider client={queryClientInstance}>
        <RouterProvider router={router} />
        {/* <Toaster /> */}
        <SonnerToaster richColors position="top-center" />
      </QueryClientProvider>
      {/* </LanguageContextProvider> */}
      {/* </AuthProvider> */}
    </ThemeContextProvider>
  );
}

export default App;
