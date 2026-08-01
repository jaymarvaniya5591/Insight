import Nav from "@/components/Nav";
import BottomBar from "@/components/BottomBar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Assessment from "@/components/sections/Assessment";
import Testimonials from "@/components/sections/Testimonials";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/sections/Footer";
import { site } from "@/site.config";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: site.clinicName,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  email: site.contactEmail,
  medicalSpecialty: "Psychiatric",
  availableService: {
    "@type": "MedicalTherapy",
    name: "Online Psychology Teleconsultation",
  },
  founder: {
    "@type": "Physician",
    name: site.doctor.name,
    jobTitle: site.doctor.title,
  },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <Hero />
      <About />
      <Services />
      <Assessment />
      <Testimonials />
      <Booking />
      <Footer />
      <BottomBar />
    </main>
  );
}
