"use client";

import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import LoadingScreen from '@/components/ui/LoadingScreen';
import PageTransition from '@/components/ui/PageTransition';
import FloatingActions from '@/components/ui/FloatingActions';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LoadingScreen />
      <Header />
      <PageTransition>
        <main>{children}</main>
      </PageTransition>
      <Footer />
      <FloatingActions />
    </>
  );
}
