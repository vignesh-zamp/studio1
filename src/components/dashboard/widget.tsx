import { cn } from "@/lib/utils";
import React from "react";

interface WidgetProps {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  className?: string;
}

export function Widget({ title, icon: Icon, children, className }: WidgetProps) {
  return (
    <div className={cn("border border-primary bg-black p-4 h-full flex flex-col", className)}>
      <div className="flex items-center mb-3">
        {Icon && <Icon className="h-4 w-4 text-primary mr-2" />}
        <h3 className="font-bold text-primary">{title}</h3>
      </div>
      <div className="flex-grow">
        {children}
      </div>
    </div>
  );
}
