import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AnnouncementBar } from "./AnnouncementBar";
import { Footer } from "./Footer";
import { Header } from "./Header";

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background font-body">
      <AnnouncementBar />
      <Header />
      <main id="top" className="flex-1 flex flex-col gap-4xl pb-4xl">
        {children}
      </main>
      <Footer />
    </div>
  );
};
