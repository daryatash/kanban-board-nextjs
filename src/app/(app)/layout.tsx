import { Suspense } from "react";
import Header from "../components/Header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="h-14 border-b bg-white" />}>
        <Header />
      </Suspense>
      <main>{children}</main>
    </>
  )
}