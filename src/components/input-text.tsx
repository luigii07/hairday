import { tv, type VariantProps } from "tailwind-variants"
import React from "react";
import Icon from "./icon";

export const inputTextWrapperVariants = tv({
  base: "flex items-center gap-2 p-3 rounded-lg border border-gray-500 focus-within:border-yellow-dark transition-colors group"
});

export const inputTextVariants = tv({
  base: "flex-1 placeholder:text-gray-400 text-gray-200 appearance-none outline-none"
});

export const inputTextIconVariants = tv({
  base: "size-5"
});

interface InputTextProps extends React.ComponentProps<"input">, VariantProps<typeof inputTextVariants> {
  icon: React.ComponentProps<typeof Icon>["svg"];
}

export default function InputText({ icon, className, ...props }: InputTextProps) {
  return (
    <label
      className={inputTextWrapperVariants()}
    >
      <Icon
        svg={icon}
        className={inputTextIconVariants()}
      />
      <input
        className={inputTextVariants({ className })}
        type="text"
        {...props}  
      />
    </label>
  )
}