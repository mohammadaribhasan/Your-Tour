"use client";

import React from "react";

interface LoadingProps {
  message?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-6 h-6 border-2",
  md: "w-10 h-10 border-3",
  lg: "w-14 h-14 border-4",
};

export const Loading: React.FC<LoadingProps> = ({
  message = "Loading...",
  size = "md",
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8">
      <div
        className={`
          border-primary-600 rounded-full animate-spin
          inline-block
          ${sizeClasses[size]}
          border-t-transparent
        `}
      />
      {message && <p className="text-gray-600">{message}</p>}
    </div>
  );
};
