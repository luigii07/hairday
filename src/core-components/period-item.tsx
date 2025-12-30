import dayjs from "../lib/dayjs";
import { Trash } from "../assets/assets";
import ButtonIcon from "../components/button-icon";
import Text from "../components/text";
import type { Appointment } from "../models/appointment";
import { useAppointment } from "../hooks/use-appointment";

interface PeriodItemProps {
  appointment: Appointment;
}

export default function PeriodItem({ appointment }: PeriodItemProps) {
  const { deleteAppointment } = useAppointment();

  return (
    <li className="flex items-center gap-5">
      <Text variant="title-md" className="text-gray-200 min-w-12">
        {dayjs(appointment.datetime).format("HH:mm")}
      </Text>
      <Text variant="text-md" className="text-gray-200 flex-1">
        {appointment.client}
      </Text>
      <ButtonIcon
        icon={Trash}
        className="size-4.5"
        onClick={() => deleteAppointment(appointment.id)}
      />
    </li>
  )
}