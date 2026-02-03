import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import "./styles/global.css";
import SearchDoctors from "./pages/SearchDoctors";
import Calendar from "./pages/Calendar";
import PatientForm from "./pages/PatientForm";
import ReviewBooking from "./pages/ReviewBooking";
import BookingConfirmation from "./pages/BookingConfirmation";
import Auth from "./pages/Auth";
import EmailVerification from "./pages/patient/EmailVerification";
import PatientDashboard from "./pages/patient/PatientDashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import DoctorsList from "./pages/admin/AdminDoctorList";
import AddDoctor from "./pages/admin/AddDoctor";
import DoctorSchedule from "./pages/admin/DoctorSchedule";
import Specializations from "./pages/admin/Specialization";
import PatientsList from "./pages/admin/PatientList";
import AddPatient from "./pages/admin/AddPatient";
import StaffList from "./pages/admin/StaffList";
import AddStaff from "./pages/admin/AddStaff";
import { AuthProvider } from "./contexts/AuthContext";
import { AppDataProvider } from "./contexts/AppDataProvider";
import { UploadProvider } from "./contexts/UploadContext";




declare const __APP_VERSION__: string;

const version = __APP_VERSION__ || 'v0.0.0';

const App = () => (
  <AuthProvider>
    <AppDataProvider>
    <UploadProvider>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchDoctors />} /> 
          <Route path="/booking/slots" element={<Calendar />} /> 
          <Route path="/booking/patient-info" element={<PatientForm />} />
          <Route path="/booking/review" element={<ReviewBooking />} />
          <Route path="/booking/confirmation" element={<BookingConfirmation />} />
          
          <Route path="/auth" element={<Auth/>} />

          {/* Patient Routes */}
          <Route path="/patient/verify-email" element={<EmailVerification />} />
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
          

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/doctors" element={<DoctorsList />} />
            <Route path="/admin/doctors/add" element={<AddDoctor />} />
            <Route path="/admin/doctors/schedule" element={<DoctorSchedule />} />
            <Route path="/admin/doctors/specializations" element={<Specializations />} />
            <Route path="/admin/patients" element={<PatientsList />} />
            <Route path="/admin/patients/add" element={<AddPatient />} />
            <Route path="/admin/staff" element={<StaffList />} />
        <Route path="/admin/staff/add" element={<AddStaff />} />
          </Route>
        </Routes>
        </BrowserRouter>
        </UploadProvider>

      </AppDataProvider>
    </AuthProvider>

);
export default App
