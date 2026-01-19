import ProtectedRoute from "../components/ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import DirectoryView from "../pages/DirectoryView";
import SettingsPage from "../pages/SettingsPage";
import UserManagement from "../pages/UserManagement";

export const protectedRoutes = [
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DirectoryView />,
      },
      {
        path: "directory/:dirId",
        element: <DirectoryView />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
      {
        path: "users",
        element: <UserManagement  />,
      },
    ],
  },
];
