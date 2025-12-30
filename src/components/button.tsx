import { tv, type VariantProps } from "tailwind-variants"
import React from "react"
import Text from "./text";

export const buttonVariants = tv({
  base: `
    w-full flex justify-center items-center cursor-pointer
    py-4.5 px-4 rounded-lg bg-yellow border-2
    border-transparent hover:border-yellow-light transition-colors`,
  variants: {
    disabled: {
      true: "pointer-events-none opacity-30"
    }
  },
  defaultVariants: {
    disabled: false
  }
});

interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> { }

export default function Button({ disabled, className, children, ...props }: ButtonProps) {
  return (
    <button
      className={buttonVariants({ disabled, className })}
      type="button"
      {...props}
    >
      <Text variant="title-sm" className="text-gray-900 uppercase">
        {children}
      </Text>
    </button>
  )
}