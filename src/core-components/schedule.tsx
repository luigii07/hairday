import React, { Activity, type ChangeEvent } from "react";
import { useAppointments } from "../hooks/use-appointments";
import PeriodItem from "./period-item";
import PeriodList from "./period-list";
import ScheduleHeader from "./schedule-header";
import Text from "../components/text";
import dayjs from "../lib/dayjs";
import type { Dayjs } from "dayjs";

export default function Schedule() {
  const [filteredDate, setFilteredDate] = React.useState<Dayjs>(dayjs());
  const { morningAppointments, afternoonAppointments, nightAppointments } = useAppointments(filteredDate);

  function handleChangeDate(e: ChangeEvent<HTMLInputElement>) {
    setFilteredDate(dayjs(e.target.value));
  }

  return (
    <div className="py-20 flex-1">
      <div className="max-w-170.5 mx-auto flex flex-col gap-8">
        <ScheduleHeader
          filteredDate={filteredDate}
          onChangeDate={handleChangeDate}
        />

        {/* Morning Appointments */}
        <div className="flex flex-col gap-3">
          <PeriodList
            period="morning"
          >
            <Activity mode={morningAppointments.length > 0 ? "visible" : "hidden"}>
              {morningAppointments.map((appointment) => (
                <PeriodItem
                  key={appointment.id}
                  appointment={appointment}
                />
              ))}
            </Activity>

            <Activity mode={morningAppointments.length === 0 ? "visible" : "hidden"}>
              <Text variant="text-sm" className="text-gray-300">
                Nenhum agendamento para este período
              </Text>
            </Activity>
          </PeriodList>
        </div>

        {/* Afternoon Appointments */}
        <div className="flex flex-col gap-3">
          <PeriodList
            period="afternoon"
          >
            <Activity mode={afternoonAppointments.length > 0 ? "visible" : "hidden"}>
              {afternoonAppointments.map((appointment) => (
                <PeriodItem
                  key={appointment.id}
                  appointment={appointment}
                />
              ))}
            </Activity>

            <Activity mode={afternoonAppointments.length === 0 ? "visible" : "hidden"}>
              <Text variant="text-sm" className="text-gray-300">
                Nenhum agendamento para este período
              </Text>
            </Activity>
          </PeriodList>
        </div>

        {/* Night Appointments */}
        <div className="flex flex-col gap-3">
          <PeriodList
            period="night"
          >
            <Activity mode={nightAppointments.length > 0 ? "visible" : "hidden"}>
              {nightAppointments.map((appointment) => (
                <PeriodItem
                  key={appointment.id}
                  appointment={appointment}
                />
              ))}
            </Activity>

            <Activity mode={nightAppointments.length === 0 ? "visible" : "hidden"}>
              <Text variant="text-sm" className="text-gray-300">
                Nenhum agendamento para este período
              </Text>
            </Activity>
          </PeriodList>
        </div>

      </div>
    </div>
  )
}