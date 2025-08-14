"use client";
import React from "react";
import Herowws from "@/components/user/whoweserve/herowws";
import Footer from "@/components/shared/Footer";
import { Montserrat } from "next/font/google";
import {
  Building2,
  Users,
  GraduationCap,
  Briefcase,
  Shield,
  Award,
  CheckCircle,
  Star,
} from "lucide-react";
import JourneyTimeline from "@/components/user/whoweserve/JourneyTimeline";
import {
  FaHandshake,
  FaCrosshairs,
  FaUsers,
  FaSearch,
  FaRegClock,
  FaTruck,
  FaShippingFast,
  FaUserFriends,
} from "react-icons/fa";
import {
  MdDiamond,
  MdAccessTime,
  MdOutlineSupportAgent,
  MdTimelapse,
  MdTravelExplore,
  MdFactory,
  MdSpeed,
  MdCheckCircleOutline,
} from "react-icons/md";
import Image from "next/image";
import Head from "next/head";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export default function Aboutus() {
  const clientSegments = [
    {
      icon: Building2,
      title: "Corporate Offices",
      description:
        "Professional attire for corporate environments with bulk ordering capabilities and custom branding options.",
      features: [
        "Custom embroidery",
        "Bulk discounts",
        "Quick delivery",
        "Quality assurance",
      ],
    },
    {
      icon: Users,
      title: "Event Management",
      description:
        "Uniform solutions for events, conferences, and team building activities with flexible ordering.",
      features: [
        "Event-specific designs",
        "Flexible quantities",
        "Rush delivery",
        "Custom packaging",
      ],
    },
    {
      icon: GraduationCap,
      title: "Educational Institutions",
      description:
        "Student and staff uniforms for schools, colleges, and universities with durable, comfortable fabrics.",
      features: [
        "Student-friendly pricing",
        "Durable materials",
        "School branding",
        "Seasonal collections",
      ],
    },
    {
      icon: Briefcase,
      title: "Hospitality & Service",
      description:
        "Professional uniforms for hotels, restaurants, and service industries with stain-resistant fabrics.",
      features: [
        "Stain-resistant fabrics",
        "Comfortable fit",
        "Easy maintenance",
        "Professional appearance",
      ],
    },
  ];

  const industries = [
    "Information Technology",
    "Banking & Finance",
    "Healthcare",
    "Manufacturing",
    "Retail",
    "Consulting",
    "Real Estate",
    "Legal Services",
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      position: "HR Manager",
      company: "TechCorp Solutions",
      content:
        "Aeromen has been our trusted partner for corporate uniforms. Their quality and service are exceptional.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      position: "Operations Director",
      company: "Global Events Ltd",
      content:
        "Perfect uniforms for our events. Fast delivery and great customer support every time.",
      rating: 5,
    },
    {
      name: "Amit Patel",
      position: "School Principal",
      company: "Bright Future Academy",
      content:
        "Reliable supplier for our school uniforms. Parents and students are very satisfied with the quality.",
      rating: 5,
    },
  ];

  return (
    <div className={`min-h-screen ${montserrat.variable}`}>
      <Head>
        <title>About Aeromen – 30+ Years of B2B Shirt Manufacturing Excellence in India</title>
        <meta
          name="description"
          content="Discover Aeromen’s journey from a small tailoring shop in 1991 to a trusted B2B shirt manufacturer. Premium shirts, private label, and uniform supply with nationwide delivery."
        />
      </Head>
      {/* Hero Section */}
      <Herowws />
      {/* Main H1 for SEO */}
      <h1 className="sr-only">
        About Aeromen – India’s Trusted B2B Shirt Manufacturer Since 1991
      </h1>
      {/* Stats Section */}
      <section
        style={{
          display: "flex",
          width: "100%",
          height: "115px",
          padding: "0 0",
          flexDirection: "column",
          alignItems: "center",
          gap: "0",
          flexShrink: 0,
          background: "#EAEEF3",
        }}
        className="rounded-none md:h-[115px] h-[140px] py-4 md:py-0"
      >
        <div className="flex w-full max-w-[1446px] mx-auto justify-between items-center h-full px-4 md:px-0">
          <div className="flex flex-col items-center flex-1">
            <span className="text-xl sm:text-2xl md:text-3xl font-bold text-[#021137]">
              2.5M+
            </span>
            <span className="mt-1 text-xs sm:text-sm md:text-base font-medium text-[#021137] text-center">
              Orders Delivered
            </span>
          </div>
          <div className="flex flex-col items-center flex-1">
            <span className="text-xl sm:text-2xl md:text-3xl font-bold text-[#021137]">
              10+
            </span>
            <span className="mt-1 text-xs sm:text-sm md:text-base font-medium text-[#021137] text-center">
              States Served
            </span>
          </div>
          <div className="flex flex-col items-center flex-1">
            <span className="text-xl sm:text-2xl md:text-3xl font-bold text-[#021137]">
              1,000+
            </span>
            <span className="mt-1 text-xs sm:text-sm md:text-base font-medium text-[#021137] text-center">
              Retailers Onboarded
            </span>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section className="w-full flex flex-col md:flex-row items-start mt-12 mb-16 px-4 md:px-0">
        {/* Left: Image Placeholder */}
        <div className="w-full md:w-[609px] h-[300px] md:h-[742px] mb-6 md:mb-0 md:ml-15 rounded-[20px] bg-[#D9D9D9] flex-shrink-0">
          {/* Example: If you add a founder image */}
          {/* <Image
            src="/images/founder-mohanlal-prajapati.jpg"
            alt="Aeromen founder Mohanlal Prajapati with tailoring team in 1991"
            width={609}
            height={742}
            className="rounded-[20px] object-cover"
          /> */}
        </div>
        {/* Right: Content */}
        <div className="w-full md:w-[1447px] h-auto md:h-[787.5px] md:ml-[48px] flex flex-col justify-center rounded-[20px] p-6 md:p-[48px_56px]">
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-4 md:mb-6 text-[#021137]">
            A Humble Start with a Vision to Grow
          </h2>
          <p className="text-sm sm:text-base font-normal text-[#021137] max-w-2xl leading-relaxed">
            In 1991, Mohanlal Prajapati set out with a simple goal — to craft
            the perfect shirt. With just a few machines and a deep commitment to
            quality, he began what would grow into one of India's most trusted
            shirt manufacturing brands.
          </p>
          <p className="text-sm sm:text-base font-normal text-[#021137] max-w-2xl leading-relaxed mt-4">
            From a small workshop to a modern factory, Aeromen has stayed true
            to its roots: attention to detail, consistent quality, and pride in
            every stitch.
          </p>
          <p className="text-sm sm:text-base font-normal text-[#021137] max-w-2xl leading-relaxed mt-4">
            Today, we carry forward his vision — blending tradition with
            innovation to create shirts that not only look sharp, but are built
            to last.
          </p>
        </div>
      </section>
      {/* Journey Timeline Section */}
      <section
        id="journey-timeline"
        className="w-full flex flex-col items-center py-8 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8"
        style={{
          background: "linear-gradient(180deg, #F8F9FB 0%, #F8F9FB 100%)",
        }}
      >
        {/* Heading */}
        <h2
          className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#021137] font-montserrat leading-tight md:leading-[44px] tracking-tight md:tracking-[-1.44px] w-full max-w-4xl"
          style={{
            fontFamily: "Montserrat",
            fontWeight: 700,
            color: "#021137",
          }}
        >
          Our Journey Through Time
        </h2>
        {/* Caption */}
        <p
          className="text-sm md:text-base lg:text-lg text-center text-[#021137] font-open-sans font-normal leading-relaxed md:leading-normal tracking-tight md:tracking-[-0.72px] mt-4 md:mt-6 lg:mt-8 mb-6 md:mb-8 lg:mb-10 w-full max-w-2xl md:max-w-3xl lg:max-w-4xl px-4"
          style={{
            fontFamily: "Open Sans",
            fontWeight: 400,
            color: "#021137",
          }}
        >
          From a single sewing machine to nationwide delivery, Aeromen's journey
          is built on quality, consistency, and trust. Explore the milestones
          that shaped our 30+ year legacy in India's B2B apparel industry.
        </p>
        {/* Timeline Image */}
        <JourneyTimeline />
      </section>
      {/* Mission, Vision, Values Section */}
      <section className="flex flex-col lg:flex-row justify-center items-center gap-4 md:gap-6 lg:gap-8 my-8 md:my-10 lg:my-10 px-4 md:px-6 lg:px-8">
        {/* Mission Card */}
        <div className="flex w-full lg:w-[413px] h-auto lg:h-[243px] min-h-[160px] md:min-h-[220px] lg:min-h-[243px] p-3 md:p-6 lg:p-[10px] flex-col justify-center items-start gap-2 md:gap-3 lg:gap-[10px] rounded-b-xl border-t-3 border-t-[#021137] bg-gradient-to-b from-white to-[#BEC9D8]">
          <span className="mb-2 md:mb-3 lg:mb-2">
            <FaHandshake
              size={24}
              className="md:w-8 md:h-8 lg:w-8 lg:h-8"
              color="#021137"
            />
          </span>
          <span
            className="font-bold text-base md:text-xl lg:text-[22px] text-[#021137] font-montserrat"
            style={{
              fontFamily: "Montserrat",
              fontWeight: 700,
              color: "#021137",
            }}
          >
            Our Mission
          </span>
          <span
            className="text-[#021137] font-open-sans text-sm md:text-lg lg:text-[20px] font-normal leading-relaxed lg:leading-normal tracking-tight lg:tracking-[-0.8px]"
            style={{
              fontFamily: "Open Sans",
              fontWeight: 400,
              color: "#021137",
            }}
          >
            To craft premium-quality men's shirts that blend traditional
            craftsmanship with cutting-edge innovation — serving the evolving
            needs of B2B clients across India and beyond.
          </span>
        </div>
        {/* Vision Card */}
        <div className="flex w-full lg:w-[413px] h-auto lg:h-[243px] min-h-[160px] md:min-h-[220px] lg:min-h-[243px] p-3 md:p-6 lg:p-[10px] flex-col justify-center items-start gap-2 md:gap-3 lg:gap-[10px] rounded-b-xl border-t-3 border-t-[#021137] bg-gradient-to-b from-white to-[#BEC9D8]">
          <span className="mb-2 md:mb-3 lg:mb-2">
            <FaCrosshairs
              size={24}
              className="md:w-8 md:h-8 lg:w-8 lg:h-8"
              color="#021137"
            />
          </span>
          <span
            className="font-bold text-base md:text-xl lg:text-[22px] text-[#021137] font-montserrat"
            style={{
              fontFamily: "Montserrat",
              fontWeight: 700,
              color: "#021137",
            }}
          >
            Our Vision
          </span>
          <span
            className="text-[#021137] font-open-sans text-sm md:text-lg lg:text-[20px] font-normal leading-relaxed lg:leading-normal tracking-tight lg:tracking-[-0.8px]"
            style={{
              fontFamily: "Open Sans",
              fontWeight: 400,
              color: "#021137",
            }}
          >
            To become India's most trusted B2B shirt manufacturer — setting new
            benchmarks in quality, consistency, and large-scale shirt
            production.
          </span>
        </div>
        {/* Values Card */}
        <div className="flex w-full lg:w-[413px] h-auto lg:h-[243px] min-h-[160px] md:min-h-[220px] lg:min-h-[243px] p-3 md:p-6 lg:p-[10px] flex-col justify-center items-start gap-2 md:gap-3 lg:gap-[10px] rounded-b-xl border-t-3 border-t-[#021137] bg-gradient-to-b from-white to-[#BEC9D8]">
          <span className="mb-2 md:mb-3 lg:mb-2">
            <FaUsers
              size={24}
              className="md:w-8 md:h-8 lg:w-8 lg:h-8"
              color="#021137"
            />
          </span>
          <span
            className="font-bold text-base md:text-xl lg:text-[22px] text-[#021137] font-montserrat"
            style={{
              fontFamily: "Montserrat",
              fontWeight: 700,
              color: "#021137",
            }}
          >
            Our Core Values
          </span>
          <span
            className="text-[#021137] font-open-sans text-sm md:text-lg lg:text-[20px] font-normal leading-relaxed lg:leading-normal tracking-tight lg:tracking-[-0.8px]"
            style={{
              fontFamily: "Open Sans",
              fontWeight: 400,
              color: "#021137",
            }}
          >
            Quality First: Every stitch perfected
            <br />
            Innovation: Modern fabric & fit technology
            <br />
            Sustainability: Ethical & responsible practices
            <br />
            Customer Focus: Building lasting partnerships
          </span>
        </div>
      </section>
      {/* Inside the Factory Section */}
      <section className="flex flex-col items-center gap-8 md:gap-12 lg:gap-[50px] mx-auto mt-8 md:mt-12 lg:mt-12 mb-8 md:mb-12 lg:mb-12 px-4 md:px-6 lg:px-8 w-full max-w-7xl">
        <div className="text-center">
          <h2
            className="text-[#021137] font-montserrat font-bold text-2xl md:text-3xl lg:text-[32px] mb-3 md:mb-4 lg:mb-3"
            style={{
              fontFamily: "Montserrat",
              fontWeight: 700,
              color: "#021137",
            }}
          >
            Inside the Aeromen Factory
          </h2>
          <p
            className="text-[#021137] font-open-sans text-sm md:text-base lg:text-[18px] font-normal max-w-4xl mx-auto leading-relaxed"
            style={{
              fontFamily: "Open Sans",
              fontWeight: 400,
              color: "#021137",
            }}
          >
            All Aeromen shirts are made in-house with complete quality control.
            From cutting to stitching and final packing, each shirt passes
            through a 3-stage quality check using certified fabrics and skilled
            hands—ensuring consistent, reliable products every time.
          </p>
        </div>
        <div className="flex flex-col gap-4 md:gap-6 lg:gap-6 w-full">
          {/* Row 1 - 3 images on desktop, 2 on mobile */}
          <div className="grid grid-cols-2 md:flex md:flex-row gap-4 md:gap-6 lg:gap-6 w-full">
            <Image
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=413&q=80"
              alt="Modern Aeromen shirt manufacturing facility"
              width={413}
              height={316}
              className="h-32 md:h-64 lg:h-[316px] w-full md:w-auto lg:w-[413px] object-cover rounded-2xl"
            />
            <Image
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=413&q=80"
              alt="Aeromen premium shirts ready for dispatch"
              width={413}
              height={316}
              className="h-32 md:h-64 lg:h-[316px] w-full md:w-auto lg:w-[413px] object-cover rounded-2xl"
            />
            <Image
              src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=413&q=80"
              alt="B2B shirt manufacturer team at Aeromen"
              width={413}
              height={316}
              className="hidden md:block h-32 md:h-64 lg:h-[316px] w-full md:w-auto lg:w-[413px] object-cover rounded-2xl"
            />
          </div>
          {/* Row 2 - 2 images on desktop, 2 on mobile */}
          <div className="grid grid-cols-2 md:flex md:flex-row gap-4 md:gap-6 lg:gap-6 w-full lg:ml-8">
            <Image
              src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=632&q=80"
              alt="Quality check"
              width={632}
              height={316}
              className="h-32 md:h-64 lg:h-[316px] w-full md:w-auto lg:w-[632px] object-cover rounded-2xl"
            />
            <Image
              src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=632&q=80"
              alt="Shirts on hangers"
              width={632}
              height={316}
              className="h-32 md:h-64 lg:h-[316px] w-full md:w-auto lg:w-[632px] object-cover rounded-2xl"
            />
          </div>
          {/* Row 3 - 3 images on desktop, 3 on mobile */}
          <div className="grid grid-cols-3 md:flex md:flex-row gap-4 md:gap-6 lg:gap-6 w-full">
            <Image
              src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=413&q=80"
              alt="Large factory floor"
              width={413}
              height={316}
              className="h-32 md:h-64 lg:h-[316px] w-full md:w-auto lg:w-[413px] object-cover rounded-2xl"
            />
            <Image
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=413&q=80"
              alt="Fabric rolls"
              width={413}
              height={316}
              className="h-32 md:h-64 lg:h-[316px] w-full md:w-auto lg:w-[413px] object-cover rounded-2xl"
            />
            <Image
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=413&q=80"
              alt="Closeup sewing"
              width={413}
              height={316}
              className="h-32 md:h-64 lg:h-[316px] w-full md:w-auto lg:w-[413px] object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>
      {/* What Makes Us Different Section */}
      <section className="flex w-full h-auto lg:h-[332px] p-6 md:p-8 lg:p-[30px_79px] flex-col items-start gap-2 md:gap-4 lg:gap-[10px] flex-shrink-0 mx-auto bg-[#F8F9FA]">
        <h2
          className="text-[#021137] font-montserrat font-bold text-2xl md:text-3xl lg:text-[32px] self-center w-full text-center mb-6 md:mb-8 lg:mb-8"
          style={{
            fontFamily: "Montserrat",
            fontWeight: 700,
            color: "#021137",
          }}
        >
          What Makes Us Different
        </h2>
        <div className="grid grid-cols-2 md:flex md:flex-row w-full justify-between items-start gap-4 md:gap-8 lg:gap-0">
          {/* Premium Materials */}
          <div className="flex flex-col items-center flex-1">
            <span className="mb-3 md:mb-6 lg:mb-4">
              <MdTravelExplore
                size={32}
                className="md:w-12 md:h-12 lg:w-12 lg:h-12"
                color="#021137"
              />
            </span>
            <span
              className="font-bold text-sm md:text-xl lg:text-[22px] text-[#021137] font-montserrat mb-1 md:mb-2 lg:mb-1 text-center"
              style={{
                fontFamily: "Montserrat",
                fontWeight: 700,
                color: "#021137",
              }}
            >
              Premium Materials
            </span>
            <span
              className="text-[#021137] font-open-sans text-xs md:text-base lg:text-[16px] font-normal text-center"
              style={{
                fontFamily: "Open Sans",
                fontWeight: 400,
                color: "#021137",
              }}
            >
              Finest fabrics
            </span>
          </div>
          {/* Timeless Quality */}
          <div className="flex flex-col items-center flex-1">
            <span className="mb-3 md:mb-6 lg:mb-4">
              <MdTimelapse
                size={32}
                className="md:w-12 md:h-12 lg:w-12 lg:h-12"
                color="#021137"
              />
            </span>
            <span
              className="font-bold text-sm md:text-xl lg:text-[22px] text-[#021137] font-montserrat mb-1 md:mb-2 lg:mb-1 text-center"
              style={{
                fontFamily: "Montserrat",
                fontWeight: 700,
                color: "#021137",
              }}
            >
              Timeless Quality
            </span>
            <span
              className="text-[#021137] font-open-sans text-xs md:text-base lg:text-[16px] font-normal text-center"
              style={{
                fontFamily: "Open Sans",
                fontWeight: 400,
                color: "#021137",
              }}
            >
              Crafted to last
            </span>
          </div>
          {/* Fast Delivery */}
          <div className="flex flex-col items-center flex-1">
            <span className="mb-3 md:mb-6 lg:mb-4">
              <FaShippingFast
                size={32}
                className="md:w-12 md:h-12 lg:w-12 lg:h-12"
                color="#021137"
              />
            </span>
            <span
              className="font-bold text-sm md:text-xl lg:text-[22px] text-[#021137] font-montserrat mb-1 md:mb-2 lg:mb-1 text-center"
              style={{
                fontFamily: "Montserrat",
                fontWeight: 700,
                color: "#021137",
              }}
            >
              Fast Delivery
            </span>
            <span
              className="text-[#021137] font-open-sans text-xs md:text-base lg:text-[16px] font-normal text-center"
              style={{
                fontFamily: "Open Sans",
                fontWeight: 400,
                color: "#021137",
              }}
            >
              Quick turnaround
            </span>
          </div>
          {/* Customer Care */}
          <div className="flex flex-col items-center flex-1">
            <span className="mb-3 md:mb-6 lg:mb-4">
              <MdOutlineSupportAgent
                size={32}
                className="md:w-12 md:h-12 lg:w-12 lg:h-12"
                color="#021137"
              />
            </span>
            <span
              className="font-bold text-sm md:text-xl lg:text-[22px] text-[#021137] font-montserrat mb-1 md:mb-2 lg:mb-1 text-center"
              style={{
                fontFamily: "Montserrat",
                fontWeight: 700,
                color: "#021137",
              }}
            >
              Customer Care
            </span>
            <span
              className="text-[#021137] font-open-sans text-xs md:text-base lg:text-[16px] font-normal text-center"
              style={{
                fontFamily: "Open Sans",
                fontWeight: 400,
                color: "#021137",
              }}
            >
              Dedicated support
            </span>
          </div>
        </div>
      </section>
      {/* Our Scale & Capacity Section */}
      <section className="flex w-full max-w-7xl flex-col items-center gap-6 md:gap-8 lg:gap-[27px] mx-auto mt-8 md:mt-12 lg:mt-12 mb-12 md:mb-16 lg:mb-16 px-4 md:px-6 lg:px-8">
        <h2
          className="text-[#021137] font-montserrat font-bold text-2xl md:text-3xl lg:text-[32px] text-center mb-0"
          style={{
            fontFamily: "Montserrat",
            fontWeight: 700,
            color: "#021137",
          }}
        >
          Our Scale & Capacity
        </h2>
        <div className="grid grid-cols-2 md:flex md:flex-row gap-3 md:gap-6 lg:gap-[27px] w-full justify-center">
          {/* Card 1 */}
          <div className="flex w-full md:w-auto lg:w-[413px] h-auto lg:h-[201px] min-h-[120px] md:min-h-[180px] lg:min-h-[201px] flex-col items-center gap-2 md:gap-4 lg:gap-[17px] rounded-lg border border-[#021137] bg-white justify-center p-3 md:p-6 lg:p-0">
            <MdFactory
              size={32}
              className="md:w-12 md:h-12 lg:w-12 lg:h-12"
              color="#021137"
            />
            <div className="font-bold text-lg md:text-2xl lg:text-[24px] text-[#021137]">
              5+
            </div>
            <div className="text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
              Modern Units
            </div>
          </div>
          {/* Card 2 */}
          <div className="flex w-full md:w-auto lg:w-[413px] h-auto lg:h-[201px] min-h-[120px] md:min-h-[180px] lg:min-h-[201px] flex-col items-center gap-2 md:gap-4 lg:gap-[17px] rounded-lg border border-[#021137] bg-white justify-center p-3 md:p-6 lg:p-0">
            <FaUsers
              size={32}
              className="md:w-12 md:h-12 lg:w-12 lg:h-12"
              color="#021137"
            />
            <div className="font-bold text-lg md:text-2xl lg:text-[24px] text-[#021137]">
              500+
            </div>
            <div className="text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
              Workers
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:flex md:flex-row gap-3 md:gap-6 lg:gap-[27px] w-full justify-center">
          {/* Card 3 */}
          <div className="flex w-full md:w-auto lg:w-[413px] h-auto lg:h-[201px] min-h-[120px] md:min-h-[180px] lg:min-h-[201px] flex-col items-center gap-2 md:gap-4 lg:gap-[17px] rounded-lg border border-[#021137] bg-white justify-center p-3 md:p-6 lg:p-0">
            <MdSpeed
              size={32}
              className="md:w-12 md:h-12 lg:w-12 lg:h-12"
              color="#021137"
            />
            <div className="font-bold text-lg md:text-2xl lg:text-[24px] text-[#021137]">
              40000+
            </div>
            <div className="text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
              Shirts Monthly
            </div>
          </div>
          {/* Card 4 */}
          <div className="flex w-full md:w-auto lg:w-[413px] h-auto lg:h-[201px] min-h-[120px] md:min-h-[180px] lg:min-h-[201px] flex-col items-center gap-2 md:gap-4 lg:gap-[17px] rounded-lg border border-[#021137] bg-white justify-center p-3 md:p-6 lg:p-0">
            <MdCheckCircleOutline
              size={32}
              className="md:w-12 md:h-12 lg:w-12 lg:h-12"
              color="#021137"
            />
            <div className="font-bold text-lg md:text-2xl lg:text-[24px] text-[#021137]">
              3
            </div>
            <div className="text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
              Layer QC Checks
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:flex md:flex-row gap-3 md:gap-6 lg:gap-[27px] w-full justify-center">
          {/* Card 5 */}
          <div className="flex w-full md:w-auto lg:w-[413px] h-auto lg:h-[201px] min-h-[120px] md:min-h-[180px] lg:min-h-[201px] flex-col items-center gap-2 md:gap-4 lg:gap-[17px] rounded-lg border border-[#021137] bg-white justify-center p-3 md:p-6 lg:p-0">
            <FaShippingFast
              size={32}
              className="md:w-12 md:h-12 lg:w-12 lg:h-12"
              color="#021137"
            />
            <div className="font-bold text-lg md:text-2xl lg:text-[24px] text-[#021137]">
              98%
            </div>
            <div className="text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
              On-Time Delivery
            </div>
          </div>
          {/* Card 6 */}
          <div className="flex w-full md:w-auto lg:w-[413px] h-auto lg:h-[201px] min-h-[120px] md:min-h-[180px] lg:min-h-[201px] flex-col items-center gap-2 md:gap-4 lg:gap-[17px] rounded-lg border border-[#021137] bg-white justify-center p-3 md:p-6 lg:p-0">
            <FaUserFriends
              size={32}
              className="md:w-12 md:h-12 lg:w-12 lg:h-12"
              color="#021137"
            />
            <div className="font-bold text-lg md:text-2xl lg:text-[24px] text-[#021137]">
              1000+
            </div>
            <div className="text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
              B2B Clients
            </div>
          </div>
        </div>
      </section>
      {/* Meet Our Leadership Team Section */}
      <section className="w-full flex flex-col items-center mx-auto mb-12 md:mb-16 lg:mb-16 px-4 md:px-6 lg:px-8">
        <h2
          className="text-[#021137] text-center font-montserrat text-3xl md:text-4xl lg:text-[52px] font-bold leading-tight md:leading-tight lg:leading-[56px] tracking-tight lg:tracking-[-2.08px] mb-4 md:mb-6 lg:mb-6"
          style={{
            fontFamily: "Montserrat",
            fontWeight: 700,
            color: "#021137",
          }}
        >
          Meet Our Leadership Team
        </h2>
        <p
          className="text-[#021137] text-center font-montserrat text-sm md:text-base lg:text-[18px] font-normal leading-relaxed md:leading-relaxed lg:leading-[30px] max-w-4xl mb-10 md:mb-12 lg:mb-14"
          style={{
            fontFamily: "Montserrat",
            fontWeight: 400,
            color: "#021137",
          }}
        >
          Aeromen's success is built on more than just fabric and stitching—it's
          built on leadership. Our core team brings decades of industry insight,
          operational excellence, and a passion for quality that drives every
          decision. From strategy to shop floor, their vision shapes the brand
          that thousands of retailers trust today.
        </p>
        <div className="flex w-full max-w-7xl flex-col items-center gap-16 md:gap-20 lg:gap-[87px]">
          {/* Leadership team layout - mobile: 1-2-2, desktop: single row */}
          <div className="flex flex-col lg:flex-row justify-center items-center lg:items-end relative w-full gap-6 md:gap-12 lg:gap-0 mt-6 md:mt-8 lg:mt-8">
            {/* First row - Center member (highlighted) - Mobile only */}
            <div className="relative z-30 lg:z-30 flex flex-col items-center lg:hidden order-3 lg:order-3">
              <div className="bg-white rounded-2xl shadow-xl px-4 md:px-8 lg:px-8 py-2 md:py-4 lg:py-3 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-sm md:text-lg lg:text-[18px] text-[#021137] text-center">
                Jenny Wilson
                <br />
                <span className="font-normal text-xs md:text-base lg:text-[16px] text-[#021137]">
                  Co-Founder, CEO
                </span>
              </div>
              <div className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full bg-[#FFD59A] flex items-center justify-center border-3 md:border-6 lg:border-10 border-white shadow-xl lg:shadow-2xl">
                <Image
                  src="https://randomuser.me/api/portraits/women/68.jpg"
                  alt="Leader"
                  width={310}
                  height={310}
                  className="w-28 h-28 md:w-60 md:h-60 lg:w-[310px] lg:h-[310px] rounded-full object-cover border-2 md:border-3 lg:border-4 border-white"
                />
              </div>
            </div>

            {/* Second row - Leftmost and Left member - Mobile only */}
            <div className="flex flex-row lg:hidden justify-center items-center gap-6 md:gap-12 w-full order-1 lg:order-1">
              <div className="relative z-10 lg:z-10 flex flex-col items-center">
                <div className="bg-white rounded-2xl shadow-lg px-3 md:px-6 lg:px-6 py-2 md:py-3 lg:py-2 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
                  Jenny Wilson
                  <br />
                  <span className="font-normal text-xs md:text-sm lg:text-[14px] text-[#021137]">
                    Co-Founder, CEO
                  </span>
                </div>
                <Image
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="Leader"
                  width={330}
                  height={330}
                  className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full object-cover border-3 md:border-6 lg:border-8 border-[#F3F4F6] bg-[#E9ECF2]"
                />
              </div>
              <div className="relative z-20 lg:z-20 flex flex-col items-center">
                <div className="bg-white rounded-2xl shadow-lg px-3 md:px-6 lg:px-6 py-2 md:py-3 lg:py-2 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
                  Jenny Wilson
                  <br />
                  <span className="font-normal text-xs md:text-sm lg:text-[14px] text-[#021137]">
                    Co-Founder, CEO
                  </span>
                </div>
                <Image
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="Leader"
                  width={330}
                  height={330}
                  className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full object-cover border-3 md:border-6 lg:border-8 border-[#F3F4F6] bg-[#E9ECF2]"
                />
              </div>
            </div>

            {/* Third row - Right and Rightmost member - Mobile only */}
            <div className="flex flex-row lg:hidden justify-center items-center gap-6 md:gap-12 w-full order-5 lg:order-5">
              <div className="relative z-20 lg:z-20 flex flex-col items-center">
                <div className="bg-white rounded-2xl shadow-lg px-3 md:px-6 lg:px-6 py-2 md:py-3 lg:py-2 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
                  Jenny Wilson
                  <br />
                  <span className="font-normal text-xs md:text-sm lg:text-[14px] text-[#021137]">
                    Co-Founder, CEO
                  </span>
                </div>
                <Image
                  src="https://randomuser.me/api/portraits/men/43.jpg"
                  alt="Leader"
                  width={330}
                  height={330}
                  className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full object-cover border-3 md:border-6 lg:border-8 border-[#F3F4F6] bg-[#E9ECF2]"
                />
              </div>
              <div className="relative z-10 lg:z-10 flex flex-col items-center">
                <div className="bg-white rounded-2xl shadow-lg px-3 md:px-6 lg:px-6 py-2 md:py-3 lg:py-2 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
                  Jenny Wilson
                  <br />
                  <span className="font-normal text-xs md:text-sm lg:text-[14px] text-[#021137]">
                    Co-Founder, CEO
                  </span>
                </div>
                <Image
                  src="https://randomuser.me/api/portraits/women/65.jpg"
                  alt="Leader"
                  width={330}
                  height={330}
                  className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full object-cover border-3 md:border-6 lg:border-8 border-[#F3F4F6] bg-[#E9ECF2]"
                />
              </div>
            </div>

            {/* Desktop layout - Single row with overlapping */}
            {/* Leftmost member */}
            <div className="hidden lg:flex relative z-10 lg:z-10 flex-col items-center lg:mr-[-60px] lg:mt-[-40px] order-1 lg:order-1">
              <div className="bg-white rounded-2xl shadow-lg px-3 md:px-6 lg:px-6 py-2 md:py-3 lg:py-2 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
                Jenny Wilson
                <br />
                <span className="font-normal text-xs md:text-sm lg:text-[14px] text-[#021137]">
                  Co-Founder, CEO
                </span>
              </div>
              <Image
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="Leader"
                width={330}
                height={330}
                className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full object-cover border-3 md:border-6 lg:border-8 border-[#F3F4F6] bg-[#E9ECF2]"
              />
            </div>
            {/* Left member */}
            <div className="hidden lg:flex relative z-20 lg:z-20 flex-col items-center lg:mr-[-60px] lg:mt-[-40px] order-2 lg:order-2">
              <div className="bg-white rounded-2xl shadow-lg px-3 md:px-6 lg:px-6 py-2 md:py-3 lg:py-2 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
                Jenny Wilson
                <br />
                <span className="font-normal text-xs md:text-sm lg:text-[14px] text-[#021137]">
                  Co-Founder, CEO
                </span>
              </div>
              <Image
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Leader"
                width={330}
                height={330}
                className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full object-cover border-3 md:border-6 lg:border-8 border-[#F3F4F6] bg-[#E9ECF2]"
              />
            </div>
            {/* Center member (highlighted) */}
            <div className="hidden lg:flex relative z-30 lg:z-30 flex-col items-center lg:mt-[-60px] order-3 lg:order-3">
              <div className="bg-white rounded-2xl shadow-xl px-4 md:px-8 lg:px-8 py-2 md:py-4 lg:py-3 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-sm md:text-lg lg:text-[18px] text-[#021137] text-center">
                Jenny Wilson
                <br />
                <span className="font-normal text-xs md:text-base lg:text-[16px] text-[#021137]">
                  Co-Founder, CEO
                </span>
              </div>
              <div className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full bg-[#FFD59A] flex items-center justify-center border-3 md:border-6 lg:border-10 border-white shadow-xl lg:shadow-2xl">
                <Image
                  src="https://randomuser.me/api/portraits/women/68.jpg"
                  alt="Leader"
                  width={310}
                  height={310}
                  className="w-28 h-28 md:w-60 md:h-60 lg:w-[310px] lg:h-[310px] rounded-full object-cover border-2 md:border-3 lg:border-4 border-white"
                />
              </div>
            </div>
            {/* Right member */}
            <div className="hidden lg:flex relative z-20 lg:z-20 flex-col items-center lg:ml-[-60px] lg:mt-[-40px] order-4 lg:order-4">
              <div className="bg-white rounded-2xl shadow-lg px-3 md:px-6 lg:px-6 py-2 md:py-3 lg:py-2 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
                Jenny Wilson
                <br />
                <span className="font-normal text-xs md:text-sm lg:text-[14px] text-[#021137]">
                  Co-Founder, CEO
                </span>
              </div>
              <Image
                src="https://randomuser.me/api/portraits/men/43.jpg"
                alt="Leader"
                width={330}
                height={330}
                className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full object-cover border-3 md:border-6 lg:border-8 border-[#F3F4F6] bg-[#E9ECF2]"
              />
            </div>
            {/* Rightmost member */}
            <div className="hidden lg:flex relative z-10 lg:z-10 flex-col items-center lg:ml-[-60px] lg:mt-[-40px] order-5 lg:order-5">
              <div className="bg-white rounded-2xl shadow-lg px-3 md:px-6 lg:px-6 py-2 md:py-3 lg:py-2 mb-2 md:mb-4 lg:mb-3 font-montserrat font-bold text-xs md:text-base lg:text-[16px] text-[#021137] text-center">
                Jenny Wilson
                <br />
                <span className="font-normal text-xs md:text-sm lg:text-[14px] text-[#021137]">
                  Co-Founder, CEO
                </span>
              </div>
              <Image
                src="https://randomuser.me/api/portraits/women/65.jpg"
                alt="Leader"
                width={330}
                height={330}
                className="w-32 h-32 md:w-64 md:h-64 lg:w-[330px] lg:h-[330px] rounded-full object-cover border-3 md:border-6 lg:border-8 border-[#F3F4F6] bg-[#E9ECF2]"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Brand Legacy Section */}
      <section className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[541px] flex flex-col justify-center items-center overflow-hidden">
        {/* Background image and overlay */}
        <Image
          src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1447&q=80"
          alt="Aeromen warehouse and shirt production facility"
          fill
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          style={{ objectFit: "cover" }}
        />
        <div className="absolute top-0 left-0 w-full h-full bg-[rgba(2,17,55,0.75)] z-10" />
        {/* Middle content */}
        <div className="relative z-20 flex flex-col items-center px-4 sm:px-8 md:px-16 lg:px-[224px] py-8 sm:py-12 md:py-16 lg:py-[76px]">
          <h2 className="text-white text-center font-montserrat text-xl sm:text-2xl md:text-3xl lg:text-[40px] font-bold leading-tight sm:leading-tight md:leading-tight lg:leading-[48px] tracking-tight lg:tracking-[-1.6px] mb-4 sm:mb-4 md:mb-4 lg:mb-4 max-w-4xl">
            A Brand Retailers Trust. A Legacy You Can
            <br className="hidden sm:block" />
            Build On.
          </h2>
          <p className="text-[#E9ECF2] text-center font-montserrat text-sm sm:text-base md:text-lg lg:text-[20px] font-normal mb-6 sm:mb-8 md:mb-8 lg:mb-8 mt-0 max-w-3xl">
            Thank you for choosing Aeromen as your trusted shirt
            <br className="hidden sm:block" /> manufacturing partner. Our legacy
            is built on delivering consistent quality at scale.
          </p>
          <button
            onClick={() => {  
              const formElement = document.getElementById("enquiry-form");
              if (formElement) {
                formElement.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="text-white bg-[#021137] text-center font-montserrat text-base sm:text-lg md:text-xl lg:text-[22px] font-semibold leading-normal lg:tracking-[-0.88px] border-2 border-[#021137] rounded-xl lg:rounded-xl px-6 sm:px-8 md:px-10 lg:px-[36px] py-3 sm:py-3 md:py-3 lg:py-[12px] cursor-pointer transition-all duration-200 hover:bg-white hover:text-[#021137]"
          >
            Request Bulk Quote
          </button>
        </div>
      </section>
      {/* Footer */}
      <Footer />
    </div>
  );
}
