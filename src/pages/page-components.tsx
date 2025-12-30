import {
  CalendarIcon,
  CaretDown,
  CaretLeft,
  CaretRight,
  CloudSun,
  MoonStars,
  SunHorizon,
  Trash,
  UserSquare
} from "../assets/assets";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import DatePicker from "../components/date-picker";

import Icon from "../components/icon";
import InputText from "../components/input-text";
import Text from "../components/text";
import TimeSelect from "../components/time-select";
import { morningTimeSlots } from "../utils/data";

export default function PageComponents() {
  return (
    <div className="max-w-2xl mx-auto py-5 space-y-10">
      <Text as="h1" variant="title-lg">Components</Text>

      <div className="grid">
        <Text variant="text-sm">Hair Day</Text>
        <Text variant="text-md">Hair Day</Text>
      </div>

      <div className="flex gap-4">
        <Icon svg={CalendarIcon} />
        <Icon svg={CaretDown} />
        <Icon svg={CaretLeft} />
        <Icon svg={CaretRight} />
        <Icon svg={CloudSun} />
        <Icon svg={MoonStars} />
        <Icon svg={SunHorizon} />
        <Icon svg={Trash} />
        <Icon svg={UserSquare} />
      </div>

      <div className="flex gap-4">
        <Button>Agendar</Button>
        <Button disabled>Agendar</Button>
      </div>

      <div className="flex gap-4">
        <ButtonIcon icon={Trash}>Agendar</ButtonIcon>
        <ButtonIcon icon={Trash}>Agendar</ButtonIcon>
      </div>

      <InputText icon={UserSquare} placeholder="Nome do cliente" />

      <div className="flex gap-4">
        {morningTimeSlots.map((time) => (
          <TimeSelect
            key={time}
            time={time}
            value={time}
            onClick={() => console.log(time)}
            disabled={time === "11:00"}
            selected={time === "12:00"}
          />
        ))}
      </div>

      <DatePicker date={new Date()} />
    </div>
  )
}