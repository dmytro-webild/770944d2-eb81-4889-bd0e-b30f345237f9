"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { DollarSign, Globe, LineChart, Lock, Rocket, Shield, Sparkles, Users, Wallet, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Market",
          id: "#market",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="CryptoTrade"
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "downward-rays-animated",
      }}
      title="Trade Crypto, Connect, and Grow Your Wealth"
      description="Unlock the future of finance with our intuitive crypto trading app. Invest in top digital assets, share your strategies, and manage your portfolio with zero fees. Empowering every trader, from novice to pro."
      testimonials={[
        {
          name: "Alex K.",
          handle: "@CryptoVision",
          testimonial: "This platform changed how I view crypto. Social trading is a game-changer!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-handsome-man-jacket-posing_171337-19811.jpg",
          imageAlt: "Alex K. profile picture",
        },
        {
          name: "Sarah J.",
          handle: "@BlockchainQueen",
          testimonial: "Zero fees and amazing community insights? Count me in! My portfolio has never looked better.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beauty-businesswoman-leaning-against-brick-wall_613910-773.jpg",
          imageAlt: "Sarah J. profile picture",
        },
        {
          name: "Michael T.",
          handle: "@DecentralDude",
          testimonial: "Finally, an app that lets me invest and learn from the best traders without hidden costs. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-professional-posing-office_1262-21170.jpg",
          imageAlt: "Michael T. profile picture",
        },
        {
          name: "Emily R.",
          handle: "@DigitalAssets",
          testimonial: "The interface is slick, and the real-time trade posts are invaluable. My go-to for all crypto needs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-female-staff-airport-terminal_107420-85049.jpg",
          imageAlt: "Emily R. profile picture",
        },
        {
          name: "Chris P.",
          handle: "@CryptoKnight",
          testimonial: "The best platform for both trading and community. It's transformed my crypto journey!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-pressing-his-lips-together-rubbing-hands_273609-12335.jpg",
          imageAlt: "Chris P. profile picture",
        },
      ]}
      tag="Next-Gen Trading"
      tagIcon={Sparkles}
      tagAnimation="slide-up"
      buttons={[
        {
          text: "Start Trading Free",
          href: "#contact",
        },
        {
          text: "Explore Features",
          href: "#features",
        },
      ]}
      buttonAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/man-brainstorming_1098-14293.jpg",
          alt: "Alex K.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/business-lady-looking-copyspace-with-interest_1262-2957.jpg",
          alt: "Sarah J.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-man-general-manager-connects-with-his-team-via-video-call_482257-123824.jpg",
          alt: "Michael T.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",
          alt: "Emily R.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/nervous-puzzled-woman-banker-bites-lips-worries_273609-45620.jpg",
          alt: "Chris P.",
        },
      ]}
      avatarText="Join 100K+ Traders"
      imageSrc="http://img.b2bpic.net/free-photo/trading-stock-stock-market-business-graph-trading-investment-broker-stock-exchange-market_169016-66676.jpg"
      imageAlt="Crypto trading app dashboard showing charts and social feed"
      mediaAnimation="slide-up"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/project-manager-looking-computer-with-forex-echange-charts-working-financial-statistics-with-sales-data-project-investment-trading-analyst-using-stock-market-trend-index_482257-40950.jpg",
          alt: "Real-time market data",
        },
        {
          type: "text-icon",
          text: "Zero Trading Fees",
          icon: DollarSign,
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/orange-blue-table-isolated-orange_171337-13157.jpg",
          alt: "Social trading community",
        },
        {
          type: "text",
          text: "24/7 Priority Support",
        },
        {
          type: "text-icon",
          text: "Bank-Grade Security",
          icon: Lock,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Your All-in-One Crypto Trading Hub"
      description="CryptoTrade isn't just an app; it's a vibrant community where innovation meets opportunity. We provide cutting-edge tools, real-time market data, and a seamless experience for investing in cryptocurrencies, all completely free. Empower yourself with knowledge and connect with a network of passionate traders."
      metrics={[
        {
          value: "100K+",
          title: "Active Traders",
        },
        {
          value: "$50B+",
          title: "Total Volume Traded",
        },
        {
          value: "Zero",
          title: "Trading Fees",
        },
      ]}
      tag="About Our Platform"
      tagIcon={Shield}
      tagAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-vector/data-base-administrator-concept-admin-manager-working-data-center-modern-computer-technology-it-profession-idea-isolated-vector-illustration_613284-2327.jpg"
      imageAlt="Abstract blockchain network representing secure data flow"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Invest with Zero Fees",
          description: "Buy, sell, and trade a wide range of cryptocurrencies without worrying about hidden fees. Maximize your profits with every transaction.",
          imageSrc: "http://img.b2bpic.net/free-photo/blurry-man-holding-smartphone-indoors_23-2149321588.jpg",
          imageAlt: "Mobile screen showing crypto buying interface",
        },
        {
          title: "Post & Share Your Trades",
          description: "Engage with a dynamic community. Share your trading insights, learn from others, and discuss market trends in real-time.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-advisor-reviewing-legal-balance-desk-green-screen_482257-121489.jpg",
          imageAlt: "Mobile screen showing social trading feed",
        },
        {
          title: "Smart Portfolio Management",
          description: "Track your investments, monitor performance, and gain actionable insights to optimize your crypto portfolio with advanced tools.",
          imageSrc: "http://img.b2bpic.net/free-photo/solar-panels-plant-employee-analyzing-performance-data-tablet-close-up_482257-117889.jpg",
          imageAlt: "Mobile screen showing crypto portfolio management",
        },
      ]}
      title="Revolutionary Features for Every Trader"
      description="From seamless investing to an engaging social platform, we've built CryptoTrade to empower your financial journey."
      tag="Core Capabilities"
      tagIcon={Zap}
    />
  </div>

  <div id="market" data-section="market">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "btc",
          name: "Bitcoin",
          price: "$65,000",
          variant: "The King of Crypto",
          imageSrc: "http://img.b2bpic.net/free-photo/cyberpunk-bitcoin-illustration_23-2151611192.jpg",
          imageAlt: "Bitcoin cryptocurrency icon",
        },
        {
          id: "eth",
          name: "Ethereum",
          price: "$3,200",
          variant: "Smart Contract Powerhouse",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-cryptocurrency-hologram-design_23-2149250206.jpg",
          imageAlt: "Ethereum cryptocurrency icon",
        },
        {
          id: "sol",
          name: "Solana",
          price: "$180",
          variant: "High-Speed Blockchain",
          imageSrc: "http://img.b2bpic.net/free-photo/cryptocurrency-distribution-concept-with-boxes_23-2149758070.jpg",
          imageAlt: "Solana cryptocurrency icon",
        },
        {
          id: "xrp",
          name: "Ripple XRP",
          price: "$0.55",
          variant: "Global Payment Network",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-jewellery-display_23-2151921957.jpg",
          imageAlt: "Ripple XRP cryptocurrency icon",
        },
        {
          id: "ada",
          name: "Cardano",
          price: "$0.45",
          variant: "Proof-of-Stake Pioneer",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-blue-background_1017-2653.jpg",
          imageAlt: "Cardano cryptocurrency icon",
        },
        {
          id: "doge",
          name: "Dogecoin",
          price: "$0.15",
          variant: "The People's Coin",
          imageSrc: "http://img.b2bpic.net/free-photo/blogger-icon-line-connection-circuit-board_1379-903.jpg",
          imageAlt: "Dogecoin cryptocurrency icon",
        },
      ]}
      title="Explore Top Digital Assets"
      description="Discover a diverse range of cryptocurrencies available for trading on our platform. Your next big investment awaits."
      tag="Crypto Marketplace"
      tagIcon={Users}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "users",
          icon: Users,
          title: "Global Traders",
          value: "1.2M+",
        },
        {
          id: "trades",
          icon: LineChart,
          title: "Daily Trades",
          value: "250K+",
        },
        {
          id: "assets",
          icon: Wallet,
          title: "Assets Managed",
          value: "$100B+",
        },
        {
          id: "countries",
          icon: Globe,
          title: "Countries Served",
          value: "150+",
        },
      ]}
      title="Our Impact in Numbers"
      description="See the rapid growth and widespread adoption of CryptoTrade as we redefine the crypto trading landscape."
      tag="Performance Highlights"
      tagIcon={Rocket}
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Blockchain Analytics Inc.",
        "Decentralized Finance Co.",
        "Global Crypto Exchange",
        "Web3 Innovations Group",
        "Fintech Solutions LLC",
        "Digital Assets Capital",
        "Secure Blockchain Systems",
      ]}
      title="Trusted by Industry Leaders"
      description="Our commitment to security, innovation, and user experience has earned the trust of top players in the blockchain and fintech space."
      speed={35}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "Trader & Analyst",
          company: "CryptoInsights",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-with-neon-light_23-2149005459.jpg",
          imageAlt: "Sarah Johnson",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "Independent Investor",
          company: "Self-Employed",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cheery-businessman-dressed-suit_171337-367.jpg",
          imageAlt: "Michael Chen",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "DeFi Enthusiast",
          company: "Blockchain Pioneers",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-guy-with-glasses-posing-with-his-phone-card_176420-30074.jpg",
          imageAlt: "Emily Rodriguez",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Full-Time Trader",
          company: "Market Makers",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-businessman-showing-bitcoin_171337-384.jpg",
          imageAlt: "David Kim",
        },
        {
          id: "5",
          name: "Jessica Lee",
          role: "Beginner Investor",
          company: "Startup Spark",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/military-girl-camouflage-uniform-against-army-background-shooting-range_627829-8532.jpg",
          imageAlt: "Jessica Lee",
        },
        {
          id: "6",
          name: "Robert Green",
          role: "Veteran Trader",
          company: "Global Crypto",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businesswoman-wearing-formal-suit-standing-with-arms-folded_74855-10328.jpg",
          imageAlt: "Robert Green",
        },
      ]}
      kpiItems={[
        {
          value: "99.9%",
          label: "Uptime",
        },
        {
          value: "Zero",
          label: "Trading Fees",
        },
        {
          value: "24/7",
          label: "Support",
        },
      ]}
      title="What Our Community Says"
      description="Hear directly from our users about how CryptoTrade has transformed their approach to digital asset investing and social trading."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "Is CryptoTrade really free to use?",
          content: "Yes, our core trading features, including buying, selling, and managing your portfolio, are completely free with zero trading fees.",
        },
        {
          id: "faq-2",
          title: "What cryptocurrencies can I trade?",
          content: "We support a wide range of popular cryptocurrencies, including Bitcoin (BTC), Ethereum (ETH), Solana (SOL), and many more altcoins. New assets are added regularly.",
        },
        {
          id: "faq-3",
          title: "How does the social trading feature work?",
          content: "Our social trading allows you to post your trades, share insights, comment on market discussions, and follow other traders to learn from their strategies. It's an interactive community experience.",
        },
        {
          id: "faq-4",
          title: "Is my money safe on CryptoTrade?",
          content: "Security is our top priority. We employ industry-leading encryption, multi-factor authentication, and cold storage solutions to protect your assets and personal data.",
        },
        {
          id: "faq-5",
          title: "How do I get started?",
          content: "Simply download the CryptoTrade app from your app store, create an account in minutes, and you can start investing and engaging with the community right away!",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to the most common questions about CryptoTrade, from features and fees to security and getting started."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "downward-rays-animated-grid",
      }}
      text="Ready to Transform Your Trading Journey?"
      buttons={[
        {
          text: "Download the App",
          href: "#",
        },
        {
          text: "Contact Support",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="CryptoTrade"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Marketplace",
              href: "#market",
            },
            {
              label: "Pricing (Free)",
              href: "#",
            },
            {
              label: "Security",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Team",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Blog",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Help Center",
              href: "#",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Disclaimer",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 CryptoTrade. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
