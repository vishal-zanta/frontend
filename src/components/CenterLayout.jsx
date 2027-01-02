import clsx from "clsx";
import React from "react";

const CenterLayout = ({ children, className }) => {
  return (
    <div className={clsx("max-w-6xl mx-auto", className)}>{children}</div>
  );
};

export default CenterLayout;
