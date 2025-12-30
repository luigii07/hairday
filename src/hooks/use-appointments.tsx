import { STORAGE_KEY, type Appointment } from "../models/appointment";
import useLocalStorage from "use-local-storage";
import React from "react";
import dayjs from "../lib/dayjs";
import type { Dayjs } from "dayjs";

export function useAppointments(date: Dayjs) {
  const [appointments] = useLocalStorage<Appointment[]>(STORAGE_KEY, []);

  const { morningAppointments, afternoonAppointments, nightAppointments, usedTimes } = React.useMemo(() => {
    const morningAppointments: Appointment[] = [];
    const afternoonAppointments: Appointment[] = [];
    const nightAppointments: Appointment[] = [];
    const usedTimes: string[] = [];

    appointments.filter((appointment) => dayjs(appointment.datetime).isSame((dayjs(date)), "D")).map((appointment) => {
      const hour = dayjs(appointment.datetime).get("h");
      const time = dayjs(appointment.datetime).format("HH:mm");

      if (hour <= 12) {
        morningAppointments.push(appointment);
      } else if (hour > 12 && hour <= 18) {
        afternoonAppointments.push(appointment);
      } else {
        nightAppointments.push(appointment);
      }

      usedTimes.push(time);
    });

    morningAppointments.sort(
      (a, b) => dayjs(a.datetime).unix() - dayjs(b.datetime).unix()
    );

    afternoonAppointments.sort(
      (a, b) => dayjs(a.datetime).unix() - dayjs(b.datetime).unix()
    );
    
    nightAppointments.sort(
      (a, b) => dayjs(a.datetime).unix() - dayjs(b.datetime).unix()
    );

    return {
      morningAppointments,
      afternoonAppointments,
      nightAppointments,
      usedTimes
    }
  }, [appointments, date]);

  return {
    morningAppointments,
    afternoonAppointments,
    nightAppointments,
    usedTimes
  }
}