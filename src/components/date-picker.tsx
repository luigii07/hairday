import React from "react";
import { tv, type VariantProps } from "tailwind-variants"
import Icon from "./icon";
import { CalendarIcon, CaretDown } from "../assets/assets";
import Text from "./text";
import dayjs from "../lib/dayjs";

export const datePickerVariants = tv({
  base: "relative min-w-44 flex justify-between items-center gap-2 p-3 border border-gray-500 rounded-lg cursor-pointer focus-within:border-yellow"
});

export const datePickerInputVariants = tv({
  base: "appearance-none outline-none cursor-pointer [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden"
});

export const datePickerIconVariants = tv({
  base: "size-5"
});

export const datePickerTextVariants = tv({
  base: "mr-auto"
});

interface DatePickerProps extends React.ComponentProps<"input">, VariantProps<typeof datePickerVariants> {}

export default function DatePicker({ ...props }: DatePickerProps) {
  const dateRef = React.useRef<HTMLInputElement>(null);

  function openDatePicker() {
    if (dateRef.current && typeof dateRef.current.showPicker === "function") {
      dateRef.current.showPicker();
    } else {
      dateRef.current?.focus();
    }
  }

  return (
    <button
      type="button"
      onClick={openDatePicker}
      className={datePickerVariants()}
    >
      <Icon
        svg={CalendarIcon}
        className={datePickerIconVariants()}
      />
      <input
        min={dayjs(new Date()).format("YYYY-MM-DD")}
        ref={dateRef}
        type="date"
        className={datePickerInputVariants()}
        {...props}
      />
      <Text
        variant="text-md"
        className={datePickerTextVariants()}
      >
        
      </Text>
      <Icon
        svg={CaretDown}
        className={datePickerIconVariants({ className: "fill-gray-300" })}
      />
    </button>
  )
}