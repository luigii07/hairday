import { CloudSun, MoonStars, SunHorizon } from "../assets/assets";
import Icon from "../components/icon";
import Text from "../components/text";

const periods = {
  morning: {
    icon: SunHorizon,
    title: "Manhã",
    time: "09h-12h"
  },
  afternoon: {
    icon: CloudSun,
    title: "Tarde",
    time: "13h-18h"
  },
  night: {
    icon: MoonStars,
    title: "Noite",
    time: "19h-21h"
  }
}

interface PeriodListProps {
  period: keyof typeof periods;
  children: React.ReactNode;
}

export default function PeriodList({ period, children }: PeriodListProps) {
  return (
    <section className="border border-gray-600 rounded-lg">
      <header className="flex items-center gap-3 py-3 px-5 border-b border-gray-600">
        <Icon
          svg={periods[period].icon}
          className="size-5"
        />

        <Text variant="text-sm" className="text-gray-300 flex-1">
          {periods[period].title}
        </Text>

        <Text variant="text-sm" className="text-gray-400">
          {periods[period].time}
        </Text>
      </header>

      <ul className="flex flex-col gap-0.5 p-5">
        {children}
      </ul>
    </section>
  )
}