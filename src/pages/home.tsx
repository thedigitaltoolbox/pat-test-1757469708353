/* Generated from SiteSpec */
import SplitWithImage from "@/sections/SplitWithImage";
import OffsetWithFeatureList from "@/sections/OffsetWithFeatureList";
import ThreeTiers from "@/sections/ThreeTiers";
import WithTestimonial from "@/sections/WithTestimonial";
import Centered from "@/sections/Centered";

export default function home(){
  return (<main>
    <SplitWithImage {...{
  headline: "Ensure Safety with PAT Testing",
  subhead: "Reliable Portable Appliance Testing Services for Your Peace of Mind",
  imageUrl: "https://example.com/pat-test-image.jpg",
  primaryCta: {
    text: "Get Your PAT Test Today",
    href: "/get-pat-test"
  },
  secondaryCta: {
    text: "Learn More About Our Services",
    href: "/services"
  }
}} />
    <OffsetWithFeatureList {...{
  title: "Why Choose PAT Test?",
  subtitle: "Reliable and Efficient Electrical Safety Testing",
  items: [
    {
      title: "Comprehensive Testing",
      body: "We ensure all your electrical appliances meet safety standards with thorough inspections.",
      icon: "check-circle"
    },
    {
      title: "Certified Technicians",
      body: "Our team consists of fully qualified and experienced professionals dedicated to your safety.",
      icon: "user-shield"
    },
    {
      title: "Fast Turnaround",
      body: "Get your PAT testing done quickly without compromising on quality, ensuring minimal disruption.",
      icon: "clock"
    },
    {
      title: "Affordable Pricing",
      body: "Competitive rates for high-quality service, making safety accessible for everyone.",
      icon: "tag"
    },
    {
      title: "Detailed Reporting",
      body: "Receive comprehensive reports and certificates for all tested equipment, ensuring compliance.",
      icon: "file-alt"
    }
  ]
}} />
    <ThreeTiers {...{
  title: "Choose Your PAT Test Package",
  subtitle: "Flexible pricing to suit your needs",
  tiers: [
    {
      name: "Basic Package",
      id: "basic-package",
      href: "/pat-test/basic",
      priceMonthly: "$49",
      description: "Essential PAT testing for small businesses.",
      features: [
        "Up to 20 appliances",
        "Basic certification",
        "Email support"
      ],
      mostPopular: false
    },
    {
      name: "Standard Package",
      id: "standard-package",
      href: "/pat-test/standard",
      priceMonthly: "$99",
      description: "Comprehensive testing for medium-sized enterprises.",
      features: [
        "Up to 50 appliances",
        "Detailed certification",
        "Priority email support",
        "Annual reminders"
      ],
      mostPopular: true
    },
    {
      name: "Premium Package",
      id: "premium-package",
      href: "/pat-test/premium",
      priceMonthly: "$149",
      description: "All-inclusive service for large organizations.",
      features: [
        "Unlimited appliances",
        "In-depth reporting",
        "Phone support",
        "On-site visits"
      ],
      mostPopular: false
    }
  ]
}} />
    <WithTestimonial {...{
  headline: "What Our Clients Say",
  subhead: "Real experiences from satisfied customers.",
  imageUrl: "https://example.com/testimonial-image.jpg",
  primaryCta: {
    text: "Read More Testimonials",
    href: "/testimonials"
  },
  secondaryCta: {
    text: "Share Your Experience",
    href: "/share-testimonial"
  }
}} />
    <Centered {...{
  headline: "Get Started with PAT Testing Today!",
  subhead: "Ensure your safety and compliance with our expert services.",
  imageUrl: "https://example.com/pat-test-image.jpg",
  primaryCta: {
    text: "Request a Quote",
    href: "/request-quote"
  },
  secondaryCta: {
    text: "Contact Us",
    href: "/contact"
  }
}} />
  </main>);
}
