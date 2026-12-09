# Stanley-Valdez_Hair_Salon
CSC 423 _ Fall 2026 _ HairSalon Project

## Features:
### For Clients:
  - View upcoming appointments
  - Cancel appointments
  - Change Password

### For Stylists: 
  - View upcoming appointments
  - Manage profile settings
  - Cancel appointments
  - Change specialty

### For Administrators:
  - Full user management (create, read, update, delete)
  - Appointment management and oversight
  - Complete access control


### A Few User Stories: 
• As a user, I wish to have a role that matches my needs so that I can successfully be identified as an admin, client, or hairdresser

• As a user, I wish to change my password so I can keep my account secure

• As a client, I want to be able to manage my appointments so that I can reschedule or cancel my appointments

• As an admin, I want to be able edit all stylists’ bookings/availability, prices of services, and all parts of saved information.

• As a stylist, I can create/edit my own appointments, view users’ preferences and hair types, and refer the patient to a different stylist for their needs

• As a user, I wish to log in so I must authenticate with my username/password

• As a user I want to be able to see my dashboard upon authenticating so I can view the information that’s important to my role

### API Endpoints
## Authenticating
 - POST /api/auth/login - User login
## Users
 - GET /api/users - Get all users
 - GET /api/users/:id - Get specific user
 - POST /api/users - Create new user
 - PUT /api/users/:id - Update user 
 - PUT /api/users/:id/change-password - Change password
 - DELETE /api/users/:id - Delete user 
## Appointments
 - GET /api/appointments/:user - Get appointments for a user
 - POST /api/appointments - Create new appointment
 - PUT /api/appointments/:id - Update appointment
 - DELETE /api/appointments/:id - Delete appointment
