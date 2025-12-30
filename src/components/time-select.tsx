import { tv, type VariantProps } from "tailwind-variants";
import Text from "./text";

export const timeSelectWrapperVariants = tv({
  base: "inline-flex justify-center items-center bg-gray-600 cursor-pointer border border-gray-500 rounded-lg px-5 py-2 hover:bg-gray-500",
  variants: {
    selected: {
      true: "border border-yellow pointer-events-none",
      false: ""
    },
    disabled: {
      true: "bg-transparent pointer-events-none border-gray-600 hover:bg-transparent",
      false: ""
    }
  },
  defaultVariants: {
    selected: false,
    disabled: false
  }
});

export const timeSelectTextVariants = tv({
  base: "",
  variants: {
    selected: {
      true: "text-yellow",
      false: ""
    },
    disabled: {
      true: "text-gray-400",
      false: ""
    }
  },
  defaultVariants: {
    selected: false
  }
});

interface TimeSelectProps extends React.ComponentProps<"input">, VariantProps<typeof timeSelectWrapperVariants> {
  time: string;
}

export default function TimeSelect({ time, selected, disabled, className, ...props }: TimeSelectProps) {
  return (
    <label
      className={timeSelectWrapperVariants({ selected, disabled, className })}
    >
      <input
        type="radio"
        name="time"
        className="hidden"
        {...props}
      />
      <Text variant="text-md" className={timeSelectTextVariants({ selected, disabled })}>
        {time}
      </Text>
    </label>
  )
}