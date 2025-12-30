import { tv } from "tailwind-variants"
import Icon from "./icon";

export const buttonIconVariants = tv({
  base: "flex justify-center items-center size-8 cursor-pointer group"
});

export const buttonIconIconVariants = tv({
  base: "size-full group-hover:fill-yellow-dark transition-colors"
});

interface ButtonIconProps extends React.ComponentProps<"button"> {
  icon: React.ComponentProps<typeof Icon>["svg"];
}

export default function ButtonIcon({ icon, className, ...props }: ButtonIconProps) {
  return (
    <button
      className={buttonIconVariants({ className })}
      {...props}
    >
      <Icon
        svg={icon}
        className={buttonIconIconVariants()}  
      />
    </button>
  )
}