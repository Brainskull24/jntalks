import Navbar from "@/components/Navbar";
import StreamVideoProvider from "@/providers/StreamClientProvider";
import React, { Children, ReactNode } from "react";

const PageLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main>
      <StreamVideoProvider>{children}</StreamVideoProvider>
    </main>
  );
};

export default PageLayout;
