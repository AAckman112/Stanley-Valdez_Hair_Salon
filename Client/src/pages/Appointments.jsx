//Navigation helpers from REACT Router 
import { useNavigate, Navigate } from 'react-router-dom'
import './Styles.css'
import Navbar from '../components/Navbar.jsx'

//Supports user roles in the app
const ROLES = {
    admin: 'admin',
    stylist: 'stylist',
    client: 'client'
}

//roles for each to divide up what everyone 
//Maps each role to what actions/data it can access and display labels for UI copy
const ROLE_PERMISSIONS = {
    [ROLES.ADMIN]: {
        canViewAllUsers: true,
        canViewAllAppointments: true,
        canCreateAppointment: true,
        canManageUsers: true,
        providerLabel: "Stylist",
        customerLabel: "Client",
    },
  [ROLES.STYLIST]: {
    canViewAllUsers: false,
    canViewAllAppointments: false,
    canCreateAppointment: true,
    canManageUsers: false,
    providerLabel: "Stylist",
    customerLabel: "Client",
  },
  [ROLES.CLIENT]: {
    canViewAllUsers: false,
    canViewAllAppointments: false,
    canCreateAppointment: false,
    canManageUsers: false,
    providerLabel: "Stylist",
    customerLabel: "Client",
  },
};

//returns permissions for a given role if defaults to client otherwise
const getPermissions = (role) => ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS[ROLES.CLIENT]

//reads the auth token from localstorage, decodes its payload and returns user info
const getCurrentUser = () => {
  const token = localStorage.getItem("token");
  const payload = parseJwt(token);
  if (!token || !payload) return null;

  return {
    token,
    userId: payload.id,
    role: payload.role, // Ensure your JWT includes `role`: "admin" | "stylist" | "client"
  };
};

//fetches user records from the backend based on whether the user can see alll users
const fetchUsers = async () => {
  try {
    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const permissions = getPermissions(currentUser.role);
    // admins get the full user list
    const endpoint = permissions.canViewAllUsers
      ? `${import.meta.env.VITE_API_URL}/api/users`
      : `${import.meta.env.VITE_API_URL}/api/users/directory`;

    const res = await fetch(endpoint, {
      headers: { Authorization: `Bearer ${currentUser.token}` },
    });

    if (res.ok) {
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    }
  } catch (err) {
    console.error("Error fetching users:", err);
  }
};

//fetches appointments from the backend and updates loading/error/data state
const fetchAppointments = async () => {
  try {
    setLoading(true);
    const currentUser = getCurrentUser();
    if (!currentUser) {
      setError("Invalid token");
      return;
    }

    const permissions = getPermissions(currentUser.role);
    // Admin can fetch all appointments; stylists and clients fetch their own
    const url = permissions.canViewAllAppointments
      ? `${import.meta.env.VITE_API_URL}/api/appointments`
      : `${import.meta.env.VITE_API_URL}/api/appointments/user/${currentUser.userId}`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${currentUser.token}` },
    });

    //if the response is okay, it will send an error
    if (!res.ok) {
      const errText = await res.text();
      setError("Failed to fetch appointments: " + errText);
      return;
    }

    const data = await res.json();
    setAppointments(Array.isArray(data) ? data : []);
    setError(null);
  } catch (err) {
    //handles network failures or JSON parsing errors
    console.error(err);
    setError("Error fetching appointments: " + err.message);
  } finally {
    //Always turn off the loading spinner once the request finishes
    setLoading(false);
  }
};

//Looks up a stylist's full name from the cached users
const getStylistName = (id) => {
  const stylist = users.find((u) => u.id === id && u.role === ROLES.STYLIST);
  return stylist ? `${stylist.firstName} ${stylist.lastName}` : "Unknown";
};

//looks up a client's full name from the cached users
const getClientName = (id) => {
  const client = users.find((u) => u.id === id && u.role === ROLES.CLIENT);
  return client ? `${client.firstName} ${client.lastName}` : "Unknown";
};

//validates form inputs and sends a POST request to create a new appoint
const handleAddAppointment = async () => {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    addNotification("Session expired. Please sign in again.", "warning");
    return;
  }

  const permissions = getPermissions(currentUser.role);
  if (!permissions.canCreateAppointment) {
    addNotification("You do not have permission to create appointments.", "warning");
    return;
  }

  // If a stylist creates an appointment, default stylistId to their own ID if not chosen
  const resolvedStylistId =
    currentUser.role === ROLES.STYLIST
      ? formData.stylistId || currentUser.userId
      : formData.stylistId;

    //ensures all required fields are present
  if (!formData.date || !formData.startTime || !formData.endTime || !formData.clientId || !resolvedStylistId) {
    addNotification("Please fill in all fields", "warning");
    return;
  }

  //time-range check
  if (formData.startTime >= formData.endTime) {
    addNotification("End time must be after start time", "warning");
    return;
  }

  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/appointments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${currentUser.token}`,
      },
      body: JSON.stringify({
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        clientId: formData.clientId,
        stylistId: resolvedStylistId,
        createdByRole: currentUser.role,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      addNotification(`Failed to create appointment: ${errText}`, "error");
      return;
    }

    //refresh so newly created appears
    await fetchAppointments();
    addNotification("Appointment created", "success");
  } catch (err) {
    console.error(err);
    addNotification("Error creating appointment", "error");
  }
};

function Appointments() {

    return (
    <>
        <Navbar />
        <main>
            <h1>Appointments</h1>
            <p>This is the appointments page.</p>
        </main>
    </>
    )
}

export default Appointments;
