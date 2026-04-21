"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Award, CheckCircle, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmall"
        background="noise"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Inventory",
          id: "products",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
      ]}
      brandName="AutoPremier"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Drive Your Dream Today"
      description="Discover our curated collection of high-performance vehicles, inspected and certified for your peace of mind. Experience excellence in every mile."
      testimonials={[
        {
          name: "Alex Reed",
          handle: "@alexr",
          testimonial: "The best car buying experience I have ever had. Professional and transparent.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-happy-just-bought-her-new-car_1303-29665.jpg",
        },
        {
          name: "Maria Lopez",
          handle: "@mlopez",
          testimonial: "High quality vehicles and impeccable service. Found my perfect SUV here.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-business-woman-standing-bu-office-building_1303-31732.jpg",
        },
        {
          name: "John Doe",
          handle: "@johnd",
          testimonial: "Smooth process, great financing options. Highly recommend this team.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pleased-adult-handsome-man-wearing-glasses-looking-camera-doing-ok-sign-isolated-orange-wall_141793-112992.jpg",
        },
        {
          name: "Sarah Khan",
          handle: "@skhan",
          testimonial: "They truly care about matching the right car to the driver. Very impressed.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-having-mobile-talk-while-waiting-electric-car-charge-station-eco-cars_1157-50634.jpg",
        },
        {
          name: "Mike Smith",
          handle: "@msmith",
          testimonial: "Honest pricing and excellent support throughout the purchase. Perfect.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-elderly-woman-old-street_1398-3829.jpg",
        },
      ]}
      buttons={[
        {
          text: "View Inventory",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-store-with-futuristic-concept-architecture_23-2150861920.jpg?_wi=1"
      imageAlt="Luxury car showroom display"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-businesswoman-celebrating-major-project-milestone_482257-123691.jpg",
          alt: "Happy customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-smiling_1187-3196.jpg",
          alt: "Satisfied client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg",
          alt: "Smiling driver",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-beautiful-blonde-woman-wearing-white-shirt-standing-co-working-space-leaning-desk_74855-15151.jpg",
          alt: "Luxury car owner",
        },
        {
          src: "http://img.b2bpic.net/free-photo/senior-woman-smiling-restaurant_23-2149316809.jpg",
          alt: "Certified buyer",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Apex",
          name: "Sport S5",
          price: "$48,000",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/car-salesman-with-tablet_23-2148130723.jpg?_wi=1",
        },
        {
          id: "2",
          brand: "Titan",
          name: "Explorer SUV",
          price: "$55,000",
          rating: 5,
          reviewCount: "24",
          imageSrc: "http://img.b2bpic.net/free-photo/family-with-baby-girl-choosing-car-car-salon_1303-26835.jpg?_wi=1",
        },
        {
          id: "3",
          brand: "Velocity",
          name: "OpenSky Cab",
          price: "$72,000",
          rating: 5,
          reviewCount: "18",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-married-couple-car_23-2149540065.jpg",
        },
        {
          id: "4",
          brand: "Elite",
          name: "Luxury Sedan",
          price: "$85,000",
          rating: 5,
          reviewCount: "32",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-picture-part-grey-car_181624-33069.jpg",
        },
        {
          id: "5",
          brand: "Swift",
          name: "City Go",
          price: "$25,000",
          rating: 4,
          reviewCount: "45",
          imageSrc: "http://img.b2bpic.net/free-photo/arm-gesturing-clear-sky-stylish-serene_1134-1035.jpg",
        },
        {
          id: "6",
          brand: "Grand",
          name: "Touring Coupe",
          price: "$62,000",
          rating: 5,
          reviewCount: "9",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-empty-room_23-2150528627.jpg",
        },
      ]}
      title="Current Inventory"
      description="Handpicked selection of premium automobiles for every lifestyle."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Verified Quality",
          description: "Every vehicle undergoes a 150-point inspection before it reaches our lot.",
          icon: CheckCircle,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/look-from-white-car-white-house_8353-1201.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/lady-car-salon-woman-buying-car-elegant-woman-brown-suit_1157-45046.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-store-with-futuristic-concept-architecture_23-2150861920.jpg?_wi=2",
          imageAlt: "red luxury sedan parked city street",
        },
        {
          title: "Transparent Pricing",
          description: "No hidden fees, no pressure tactics. Just honest value for your money.",
          icon: Shield,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-customer-with-business-person-car-dealership_23-2149117168.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/modern-empty-room_23-2150528574.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/car-salesman-with-tablet_23-2148130723.jpg?_wi=2",
          imageAlt: "red luxury sedan parked city street",
        },
        {
          title: "Flexible Financing",
          description: "We work with top lenders to secure the best rates for your unique situation.",
          icon: Zap,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/successful-arab-man-wear-striped-shirt-sunglasses-pose-near-his-white-suv-car-stylish-arabian-men-transport_627829-4283.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/stylish-elegant-couple-car-salon_1157-22603.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/family-with-baby-girl-choosing-car-car-salon_1303-26835.jpg?_wi=2",
          imageAlt: "red luxury sedan parked city street",
        },
      ]}
      title="Why Choose AutoPremier?"
      description="We offer more than just cars; we provide a complete ownership experience."
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="Decades of Automotive Passion"
      description="Started in 1995, AutoPremier has grown from a small family garage into a premier automotive group dedicated to reliability and customer service."
      subdescription="Our mission is to simplify the car buying journey and build lifelong relationships with our community of drivers."
      icon={Award}
      imageSrc="http://img.b2bpic.net/free-photo/happy-customers-car-dealership_23-2149106170.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="AutoPremier made finding my dream SUV effortless and enjoyable. Their service quality is unmatched in the city."
      rating={5}
      author="Elena M."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-woman-waiting-hotel-receptionist_1262-5796.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2548.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/family-with-son-choosing-car-car-showroom_1303-14209.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-young-businessman-walking-street-with-his-digital-tablet-disposable-coffee-cup_23-2148176200.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-adult-daughter-mature-father-meeting-with-family-consultant-co-working-shaking-hands_74855-15154.jpg",
          alt: "Client 5",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "AutoGuard Insurance",
        "Elite Finance Group",
        "TirePros Network",
        "GlassSafe Alliance",
        "E-Volt Charging",
        "RoadSafe Association",
        "Precision Auto Engineering",
      ]}
      title="Trusted Partners & Standards"
      description="Collaborating with industry leaders to ensure your safety and satisfaction."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Do you offer trade-ins?",
          content: "Yes, we offer fair market value for all trade-in vehicles.",
        },
        {
          id: "2",
          title: "Can I test drive before buying?",
          content: "Absolutely. We encourage all customers to take a test drive to ensure the vehicle is a perfect match.",
        },
        {
          id: "3",
          title: "What kind of warranty is included?",
          content: "Most of our certified vehicles come with a 24-month limited warranty for extra peace of mind.",
        },
        {
          id: "4",
          title: "Can I finance my purchase?",
          content: "We work with multiple banks to provide competitive financing options suited to your financial goals.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about our buying process and services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Ready to Drive Home Your New Car?"
      description="Visit our showroom or reach out to our sales team for personalized advice."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@autopremier.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Inventory",
              href: "#products",
            },
            {
              label: "Financing",
              href: "#",
            },
            {
              label: "About Us",
              href: "#about",
            },
          ],
        },
        {
          items: [
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Blog",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="AutoPremier"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
