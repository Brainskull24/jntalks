import Navbar from "@/components/Navbar";
import React, { Children, ReactNode } from "react";

const PageLayout = ({children} : {children: ReactNode}) => {
  return (
    <main>
        {children}
    </main>
);
};

export default PageLayout;
