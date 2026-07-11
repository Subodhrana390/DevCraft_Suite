"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface LoaderProps {
  className?: string;
  size?: number;
  fullPage?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({
  className = "",
  size = 32,
  fullPage = false
}) => {
  const loaderContent = (
    <div className={`flex flex-col items-center justify-center gap-4 text-center p-8 ${className}`}>
      <div className="relative flex items-center justify-center">
        {/* Ambient glow backdrop */}
        <div className="absolute h-10 w-10 bg-accent-dev/20 rounded-full blur-xl animate-pulse" />
        <Loader2 
          size={size} 
          className="text-accent-dev animate-spin relative z-10" 
        />
      </div>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 backdrop-blur-[6px]">
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
};

export default Loader;
