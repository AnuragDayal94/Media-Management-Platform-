import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Favorites from "./pages/Favorites";
import Dashboard from "./pages/Dashboard";
import { Navigate } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import UploadMedia from "./pages/UploadMedia";
import AdminRoute from "./routes/AdminRoute";
import CreateEvent from "./pages/CreateEvent";


function App() {
  return (
    <Routes>

      <Route
        path="/create-event"
        element={
          <ProtectedRoute>
            <CreateEvent />
          </ProtectedRoute>
        }
      />

      <Route
        path="/upload"
        element={
          <ProtectedRoute>
            <UploadMedia />
          </ProtectedRoute>
        }
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/"
        element={
          <Navigate to="/login" />
        }
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/events"
        element={
          <ProtectedRoute>
            <Events />
          </ProtectedRoute>
        }
        />

      <Route
        path="/events/:eventId"
        element={
        <ProtectedRoute>
          <EventDetails />
        </ProtectedRoute>
        }
            />

      <Route
        path="/favorites"
        element={
          
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        
        
        }
      />

      <Route
      path="/dashboard"
      element={
        <AdminRoute>
          <Dashboard />
        </AdminRoute>
      }
    />

    </Routes>
  );
}

export default App;