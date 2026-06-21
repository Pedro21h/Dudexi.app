import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import TasksListPage from "./pages/TasksListPage";
import NewTaskPage from "./pages/NewTaskPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import EditTaskPage from "./pages/EditTaskPage";
import TaskHistoryPage from "./pages/TaskHistoryPage";
import CompletedTasksPage from "./pages/CompletedTasksPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/cadastro" element={<RegisterPage />} />

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Navigate to="/tarefas" replace />} />
        <Route path="/tarefas" element={<TasksListPage />} />
        <Route path="/tarefas/nova" element={<NewTaskPage />} />
        <Route path="/tarefas/historico" element={<TaskHistoryPage />} />
        <Route path="/tarefas/concluidas" element={<CompletedTasksPage />} />
        <Route path="/tarefas/:id/editar" element={<EditTaskPage />} />
        <Route path="/tarefas/:id" element={<TaskDetailPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/tarefas" replace />} />
    </Routes>
  );
}
