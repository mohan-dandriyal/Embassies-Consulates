import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  compact?: boolean;
};

export default function Container({ children, className = "", compact = false }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 ${compact ? "lg:px-10" : "lg:px-20"} ${className}`}
    >
      {children}
    </div>
  );
}
