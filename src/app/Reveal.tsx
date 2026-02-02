import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
};

export default function Reveal({ children, delay = 0 }: RevealProps) {
  const style = delay ? { animationDelay: `${delay}s` } : undefined;

  return (
    <div className="reveal" style={style}>
      {children}
    </div>
  );
}
