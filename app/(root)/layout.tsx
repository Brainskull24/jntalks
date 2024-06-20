import Navbar from "@/components/Navbar";
import StreamVideoProvider from "@/providers/StreamClientProvider";
import { Metadata } from "next";
import React, { Children, ReactNode } from "react";

export const metadata: Metadata = {
  title: "JNTalks",
  description: "Private Talks App",
  icons:{
    icon:'/icons/logo.svg'
  }
};

const PageLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main>
      <StreamVideoProvider>{children}</StreamVideoProvider>
    </main>
  );
};

export default PageLayout;
