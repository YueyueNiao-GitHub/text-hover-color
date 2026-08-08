import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import "./text-hover-color.css";

export type TextHoverColorProps<T extends ElementType = "span"> = {
  as?: T;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function TextHoverColor<T extends ElementType = "span">({
  as,
  children,
  className,
  ...props
}: TextHoverColorProps<T>) {
  const Component = as ?? "span";

  return (
    <Component
      {...props}
      className={["text-hover-color", className].filter(Boolean).join(" ")}
    >
      {children}
    </Component>
  );
}
