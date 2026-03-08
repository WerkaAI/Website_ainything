import { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navigation from "@/components/layout/navigation";
import HeroSection from "@/components/features/home/hero-section";
import ShowcaseSection from "@/components/features/home/showcase-section";
const ContactSection = dynamic(() => import("@/components/features/home/contact-section"), { loading: () => <div className="h-96 animate-pulse bg-muted/20 rounded-3xl my-24" /> })
import InteractionLayer from "@/components/features/home/interaction-layer";
import Footer from "@/components/layout/footer";
import { getCspNonce } from "@/lib/security/csp";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Ainything — AI chaos into structured product reality',
    description: 'Ainything turns AI chaos into structured product reality. Strategy, brand, product, and positioning — built as a system.',
    alternates: {
      canonical: '/'
    },
    openGraph: {
      title: 'Ainything — AI chaos into structured product reality',
      description: 'Ainything turns AI chaos into structured product reality. Strategy, brand, product, and positioning — built as a system.',
      type: 'website',
      images: ['/illustrations/og-template-cover.svg']
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Ainything — AI chaos into structured product reality',
      description: 'Ainything turns AI chaos into structured product reality. Strategy, brand, product, and positioning — built as a system.',
      images: ['/illustrations/og-template-cover.svg']
    }
  }
}

export default function Home() {
  const nonce = getCspNonce();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div>
        <InteractionLayer />
        <HeroSection />

        <ShowcaseSection />

        <ContactSection />
      </div>
      <Footer />
    </div>
  );
}