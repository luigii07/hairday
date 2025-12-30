import useLocalStorage from "use-local-storage";
import { STORAGE_KEY, type Appointment } from "../models/appointment";

export function useAppointment() {
  const [appointments, setAppointments] = useLocalStorage<Appointment[]>(STORAGE_KEY, []);

  function createAppointment(appointment: Appointment) {
    setAppointments([...appointments, appointment]);
  }

  function deleteAppointment(id: Appointment["id"]) {
    setAppointments(appointments.filter((appointment) => appointment.id !== id));
  }

  return {
    createAppointment,
    deleteAppointment
  }
}