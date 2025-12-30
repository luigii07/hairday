import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const textVariants = tv({
  base: "font-sans text-gray-200",
  variants: {
    variant: {
      "text-sm": "text-sm leading-5 font-normal",
      "text-md": "text-base leading-6 font-medium",
      "title-sm": "text-sm leading-5 font-bold",
      "title-md": "text-base leading-6 font-bold",
      "title-lg": "text-2xl leading-6 font-bold"
    }
  },
  defaultVariants: {
    variant: "text-sm"
  }
});

interface TextProps extends VariantProps<typeof textVariants> {
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  children?: React.ReactNode;
}

export default function Text({ as = "span", className, children, variant, ...props }: TextProps) {
  return (
    React.createElement(
      as,
      {
        className: textVariants({ variant, className }),
        ...props
      },
      children
    )
  )
}