import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card = ({ children, className = "" }: CardProps) => (
  <div
    className={`bg-white rounded-2xl shadow-sm border border-slate-100 p-4 ${className}`}
  >
    {children}
  </div>
);

export default Card;
