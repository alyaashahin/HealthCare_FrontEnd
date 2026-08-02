export const endpoints = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
  },

  doctors: {
    all: "/doctors",
    byId: (doctorId: string) => `/doctors/${doctorId}`,
    availableSlots: (doctorId: string) =>
      `/doctors/${doctorId}/available-slots`,
  },

  doctorProfile: {
    create: "/doctor-profile",
    me: "/doctor-profile/me",
    update: "/doctor-profile",
  },

  doctorSchedules: {
    create: "/doctor-schedules",
    my: "/doctor-schedules/my",
    update: (scheduleId: string) => `/doctor-schedules/${scheduleId}`,
    delete: (scheduleId: string) => `/doctor-schedules/${scheduleId}`,
  },

  bookings: {
    create: "/bookings",
    my: "/bookings/my",
    cancel: (bookingId: string) => `/bookings/${bookingId}`,
  },

  doctorDashboard: {
    bookings: "/bookings/doctor/my",
    startVisit: (bookingId: string) => `/visits/start/${bookingId}`,
    visits: "/visits/my",
    completeVisit: (visitId: string) => `/visits/${visitId}/complete`,
    treatments: (visitId: string) => `/visits/${visitId}/treatments`,
    treatment: (treatmentId: string) => `/treatments/${treatmentId}`,
  },

  patientVisits: {
    my: "/patients/me/visits",
  },

  finance: {
    visits: "/finance/visits",
  },
} as const;
