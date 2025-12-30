import type { Dayjs } from "dayjs";
import DatePicker from "../components/date-picker";
import Text from "../components/text";
import dayjs from "../lib/dayjs";

interface ScheduleHeaderProps {
  filteredDate: Dayjs;
  onChangeDate: React.ComponentProps<"input">["onChange"];
}

export default function ScheduleHeader({ filteredDate, onChangeDate }: ScheduleHeaderProps) {
  return (
    <header className="flex justify-between items-center flex-wrap gap-3">
      <div>
        <Text as="h2" variant="title-lg" className="text-gray-100 mb-1">
          Sua Agenda
        </Text>
        <Text variant="text-sm" className="text-gray-300">
          Consulte os seus cortes de cabelo agendados por dia
        </Text>
      </div>

      <DatePicker
        value={dayjs(filteredDate).format("YYYY-MM-DD")}
        onChange={onChangeDate}
      />
    </header>
  )
}