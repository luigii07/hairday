import React, { type FormEvent } from "react";
import { UserSquare } from "../assets/assets";
import Button from "../components/button";
import DatePicker from "../components/date-picker";
import InputText from "../components/input-text";
import Text from "../components/text";
import TimeSelect from "../components/time-select";
import { afternoonTimeSlots, morningTimeSlots, nightTimeSlots } from "../utils/data";
import dayjs from "../lib/dayjs";
import { useAppointments } from "../hooks/use-appointments";
import toast from "react-hot-toast";
import { useAppointment } from "../hooks/use-appointment";

export default function Sidebar() {
  const [client, setClient] = React.useState("");
  const [time, setTime] = React.useState("");
  const [date, setDate] = React.useState(dayjs().format("YYYY-MM-DD"));

  const { usedTimes } = useAppointments(dayjs(date));
  const { createAppointment } = useAppointment();

  function isHourPast(timeSlot: string) {
    const dateTimeSlot = dayjs(`${date} ${timeSlot}`);

    return dayjs(dateTimeSlot).isBefore(dayjs());
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!time || !date || !client) {
      return toast.error("Informe a data e seu nome para agendar!")
    }

    createAppointment({
      id: new Date().getTime(),
      datetime: dayjs(`${date} ${time}`),
      client
    });

    setTime("");
    setClient("");

    toast.success("Agendamento realizado com sucesso!");
  }

  return (
    <aside className="max-w-124.5 h-full flex flex-col gap-6 p-20 rounded-lg bg-gray-700">
      {/* Header */}
      <header>
        <Text as="h2" variant="title-lg" className="text-gray-100">
          Agende um atendimento
        </Text>
        <Text variant="text-sm" className="text-gray-300">
          Selecione data, horário e informe o nome do cliente para criar o agendamento
        </Text>
      </header>

      {/* Form */}
      <form id="appointment-form" onSubmit={handleSubmit} className="flex flex-col gap-8">
        {/* Date */}
        <label className="flex flex-col gap-2">
          <Text variant="title-md" className="text-gray-200">
            Data
          </Text>
          <DatePicker
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        {/* Time */}
        <div className="flex flex-col gap-2">
          <Text variant="title-md" className="text-gray-200">
            Horários
          </Text>

          {/* Morning Times */}
          <div className="flex flex-col gap-2">
            <Text variant="text-sm" className="text-gray-300">
              Manhã
            </Text>

            <div className="flex flex-wrap gap-2">
              {morningTimeSlots.map((morningTime) => (
                <TimeSelect
                  key={morningTime}
                  time={morningTime}
                  value={morningTime}
                  onChange={(e) => setTime(e.target.value)}
                  selected={morningTime === time}
                  disabled={usedTimes.includes(morningTime) || isHourPast(morningTime)}
                />
              ))}
            </div>
          </div>

          {/* Afternoon Times */}
          <div className="flex flex-col gap-2">
            <Text variant="text-sm" className="text-gray-300">
              Tarde
            </Text>

            <div className="flex flex-wrap gap-2">
              {afternoonTimeSlots.map((afternoonTime) => (
                <TimeSelect
                  key={afternoonTime}
                  time={afternoonTime}
                  value={afternoonTime}
                  onChange={(e) => setTime(e.target.value)}
                  selected={afternoonTime === time}
                  disabled={usedTimes.includes(afternoonTime) || isHourPast(afternoonTime)}
                />
              ))}
            </div>
          </div>

          {/* Night Times */}
          <div className="flex flex-col gap-2">
            <Text variant="text-sm" className="text-gray-300">
              Noite
            </Text>

            <div className="flex flex-wrap gap-2">
              {nightTimeSlots.map((nightTime) => (
                <TimeSelect
                  key={nightTime}
                  time={nightTime}
                  value={nightTime}
                  onChange={(e) => setTime(e.target.value)}
                  selected={nightTime === time}
                  disabled={usedTimes.includes(nightTime) || isHourPast(nightTime)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Client */}
        <label className="flex flex-col gap-2">
          <Text variant="title-md" className="text-gray-200">
            Cliente
          </Text>
          <InputText
            icon={UserSquare}
            name="name"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Nome do cliente"
          />
        </label>
      </form>

      {/* Footer */}
      <Button
        type="submit"
        className="w-full"
        form="appointment-form"
      >
        Agendar
      </Button>
    </aside>
  )
}