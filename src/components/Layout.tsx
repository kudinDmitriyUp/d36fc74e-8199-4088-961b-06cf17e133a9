import FooterBasic from '@/components/sections/footer/FooterBasic';
import NavbarDropdown from '@/components/ui/NavbarDropdown';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Home",
    "href": "#hero"
  },
  {
    "name": "About Us",
    "href": "#about"
  },
  {
    "name": "Rooms",
    "href": "#rooms"
  },
  {
    "name": "Amenities",
    "href": "#amenities"
  },
  {
    "name": "Offers",
    "href": "#offers"
  },
  {
    "name": "Reviews",
    "href": "#testimonials"
  },
  {
    "name": "FAQ",
    "href": "#faq"
  }
];

  return (
    <StyleProvider buttonVariant="arrow" siteBackground="noise" heroBackground="lightRaysCenter">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarDropdown
      logo="Brand"
      ctaButton={{
        text: "Book Now",
        href: "#contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterBasic
      columns={[
        {
          title: "Our Hotel",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Rooms & Suites",
              href: "#rooms",
            },
            {
              label: "Amenities",
              href: "#amenities",
            },
            {
              label: "Exclusive Offers",
              href: "#offers",
            },
          ],
        },
        {
          title: "Guest Services",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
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
        {
          title: "Connect",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Facebook",
              href: "https://facebook.com",
            },
            {
              label: "Twitter",
              href: "https://twitter.com",
            },
          ],
        },
      ]}
      leftText="© 2024 Grand Hotel. All rights reserved."
      rightText="Designed with Distinction."
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
