import AboutTestimonial from '@/components/sections/about/AboutTestimonial';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesAlternatingSplit from '@/components/sections/features/FeaturesAlternatingSplit';
import FeaturesAttributeCards from '@/components/sections/features/FeaturesAttributeCards';
import HeroSplitVerticalMarquee from '@/components/sections/hero/HeroSplitVerticalMarquee';
import PricingMediaCards from '@/components/sections/pricing/PricingMediaCards';
import SocialProofMarquee from '@/components/sections/social-proof/SocialProofMarquee';
import TestimonialOverlayCards from '@/components/sections/testimonial/TestimonialOverlayCards';
import { Sparkles, Waves, ForkKnife } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitVerticalMarquee
      tag="Welcome to Grand Hotel"
      title="Experience Unforgettable Stays"
      description="Discover unparalleled luxury and comfort at our exquisite hotel, where every detail is crafted for your perfect getaway."
      primaryButton={{
        text: "Explore Rooms",
        href: "#rooms",
      }}
      secondaryButton={{
        text: "Book Your Stay",
        href: "#contact",
      }}
      leftItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-luxury-modern-bedroom-suite-hotel-with-tv-cabinet_105762-2274.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/background-glitter-jewels-glass-electricity_1232-3795.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/professional-chef-preparing-food-kitchen_23-2149728018.jpg",
        },
      ]}
      rightItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/umbrella-pool_1203-3225.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-girl-white-summer-dress-sitting-lounger-black-white-photo_627829-13914.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-male-bartender-front-table-with-shakers-preparing-drink-yellow-desk-bar-alcohol-drink-night-club-youth_140725-121722.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTestimonial
      tag="Our Story"
      quote="A truly magnificent escape. The service was impeccable, and the ambiance was pure bliss. We can't wait to return!"
      author="Eleanor Vance"
      role="Loyal Guest"
      imageSrc="http://img.b2bpic.net/free-photo/side-view-woman-with-car_23-2150274567.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="rooms" data-section="rooms">
    <SectionErrorBoundary name="rooms">
          <FeaturesAlternatingSplit
      tag="Accommodations"
      title="Luxury Rooms & Suites"
      description="Indulge in our exquisitely designed rooms and suites, offering breathtaking views and modern amenities for an unparalleled stay."
      items={[
        {
          title: "Spacious Deluxe Rooms",
          description: "Our Deluxe Rooms offer generous space, elegant furnishings, and stunning city views, ensuring a comfortable and relaxing stay.",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-bathrobe_1157-18573.jpg",
        },
        {
          title: "Elegant Executive Suites",
          description: "Experience elevated comfort in our Executive Suites, featuring separate living areas, premium amenities, and personalized service.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-woman-resting-her-bedroom-lying-bed-drinking-coffee-having-her_1258-205120.jpg",
        },
        {
          title: "Grand Presidential Penthouse",
          description: "For the ultimate luxury, our Presidential Penthouse boasts expansive living spaces, a private terrace, and panoramic views.",
          imageSrc: "http://img.b2bpic.net/free-photo/slim-woman-elegant-brown-hat-eating-juicy-fruits-resort-cafe-graceful-european-woman-white-shirt-relaxing-with-cocktail-food-pool_197531-20844.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="amenities" data-section="amenities">
    <SectionErrorBoundary name="amenities">
          <FeaturesAttributeCards
      tag="Amenities & Services"
      title="Unwind & Indulge"
      description="From gourmet dining to a rejuvenating spa, our amenities are designed to enhance your stay and create lasting memories."
      items={[
        {
          title: "Fine Dining",
          tags: "Gourmet, Local, International",
          imageSrc: "http://img.b2bpic.net/free-photo/fish-soup-with-vegetables_140725-15.jpg",
          details: [
            {
              icon: ForkKnife,
              label: "Cuisine",
              value: "Modern European",
            },
            {
              icon: Sparkles,
              label: "Experience",
              value: "Michelin Star",
            },
          ],
        },
        {
          title: "World-Class Spa",
          tags: "Relaxation, Wellness, Rejuvenation",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sauna-sunlight-premium-sauna-panoramic-view_169016-68907.jpg",
          details: [
            {
              icon: Sparkles,
              label: "Treatments",
              value: "Massage, Facials",
            },
            {
              icon: Waves,
              label: "Facilities",
              value: "Sauna, Steam Room",
            },
          ],
        },
        {
          title: "Infinity Pool",
          tags: "Leisure, Views, Refreshment",
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-swimming-pool_1203-3544.jpg",
          details: [
            {
              icon: Waves,
              label: "Location",
              value: "Rooftop",
            },
            {
              icon: Sparkles,
              label: "View",
              value: "Panoramic Cityscape",
            },
          ],
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="offers" data-section="offers">
    <SectionErrorBoundary name="offers">
          <PricingMediaCards
      tag="Exclusive Offers"
      title="Curated Packages for You"
      description="Discover our special packages designed to elevate your experience, from romantic getaways to family adventures."
      plans={[
        {
          tag: "Weekend Deal",
          price: "$599",
          period: "per night",
          features: [
            "Luxury Room",
            "Breakfast for two",
            "Late checkout",
          ],
          primaryButton: {
            text: "Book Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-bathrobe-her-husband-enjoying-day-wellness-center_637285-7508.jpg",
        },
        {
          tag: "Family Fun",
          price: "$749",
          period: "per night",
          features: [
            "Executive Suite",
            "Kids activities",
            "Dining credit",
          ],
          primaryButton: {
            text: "Book Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/content-young-ladies-preparing-christmas-summer-park_1262-17343.jpg",
        },
        {
          tag: "Wellness Journey",
          price: "$899",
          period: "per night",
          features: [
            "Deluxe Room",
            "Spa treatment",
            "Healthy meals",
          ],
          primaryButton: {
            text: "Book Now",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-doing-yoga-outdoors_23-2148732923.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialOverlayCards
      tag="Guest Reviews"
      title="What Our Guests Say"
      description="Hear from travelers who have experienced the magic of our hotel. Their words reflect our commitment to excellence."
      testimonials={[
        {
          name: "Dr. Sophia Chen",
          role: "Consultant",
          company: "Global Corp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elderly-person-paying-coffee-cup_482257-87199.jpg",
        },
        {
          name: "Mr. & Mrs. Davies",
          role: "Travel Enthusiasts",
          company: "Private",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-doing-online-shopping_23-2149159955.jpg",
        },
        {
          name: "Isabella Rossi",
          role: "Fashion Editor",
          company: "Chic Magazine",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/groom-talks-phone-standing-before-window-room_8353-8303.jpg",
        },
        {
          name: "The Miller Family",
          role: "Family Vacationers",
          company: "Private",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/group-young-three-stylish-friends-posing-street-fashion-man-two-cute-girls-dressed-casual-summer-clothes-smiling-models-having-fun-sunglasses-cheerful-women-guy-outdoors_158538-16242.jpg",
        },
        {
          name: "David Thompson",
          role: "Retired Executive",
          company: "Private",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-old-people-kissing-seaside_23-2149728387.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="social-proof" data-section="social-proof">
    <SectionErrorBoundary name="social-proof">
          <SocialProofMarquee
      tag="Featured In"
      title="Recognized Excellence"
      description="Proudly featured in leading travel publications and honored with prestigious industry awards."
      names={[
        "Travel + Leisure",
        "Condé Nast Traveler",
        "Forbes Travel Guide",
        "Luxury Magazine",
        "Boutique Hotel Awards",
        "World Travel Awards",
        "Hotel Management Today",
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="Guest Support"
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about your stay, amenities, and booking process."
      items={[
        {
          question: "What are your check-in and check-out times?",
          answer: "Check-in is at 3:00 PM, and check-out is at 11:00 AM. Early check-in or late check-out can be arranged upon availability and may incur additional charges.",
        },
        {
          question: "Do you offer airport transportation?",
          answer: "Yes, we offer luxurious airport transfer services. Please contact our concierge desk in advance to arrange your pick-up or drop-off.",
        },
        {
          question: "Is breakfast included in the room rate?",
          answer: "Breakfast is included in select room rates and packages. Please refer to your booking details or contact our reservations team for more information.",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Your Perfect Stay Awaits"
      text="Ready to plan your unforgettable getaway? Contact us today to reserve your experience at Grand Hotel."
      primaryButton={{
        text: "Book Your Room",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Contact Us",
        href: "#contact",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
