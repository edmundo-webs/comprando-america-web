import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { IMAGES } from "@/lib/constants";

const email = "contact@comprandoamerica.com";
const company = "USM Investing Group, Inc.";
const phone = "+1 (832) 370-4670";
const telephone = phone.replace(/[^+0-9]/g, "");
const address = {
  "@type": "PostalAddress",
  streetAddress: "1370 Sheffield Blvd",
  addressLocality: "Houston",
  addressRegion: "TX",
  postalCode: "77015",
  addressCountry: "US",
};

export const CONTACT_SEO = {
  path: "/contacto",
  title: "About Us | Comprando América",
  description: "USM Investing Group, Inc. | Comprando América™. Business address, phone and email in Houston, Texas.",
  schema: {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: "https://comprandoamerica.com/contacto",
    name: "About Us | Comprando América",
    mainEntity: {
      "@type": "Organization", name: "Comprando América", legalName: company,
      url: "https://comprandoamerica.com", email, telephone, address,
    },
  },
};

export default function Contacto() {
  return (
    <div className="min-h-screen bg-[#0B1F3A] text-white">
      <SEOHead {...CONTACT_SEO} />
      <Navbar />
      <main lang="en" className="relative isolate pt-40 pb-20 sm:pt-48 sm:pb-28">
        <img src={IMAGES.hero} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#07182f]/98 via-[#0B1F3A]/85 to-[#0B1F3A]/50" />
        <div className="container grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <section aria-labelledby="contact-title">
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-blue-200 uppercase">Comprando América™</p>
            <h1 id="contact-title" className="font-serif text-5xl font-bold tracking-tight md:text-6xl">About Us</h1>
          </section>
          <section aria-label="Company details" className="min-w-0 rounded-2xl bg-white p-6 text-[#0B1F3A] shadow-xl sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">Company</p>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight sm:text-3xl">{company}</h2>
            <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
              <div className="flex items-center gap-3 py-5">
                <MapPin className="size-6 shrink-0 text-blue-600" aria-hidden="true" />
                <div>
                  <p className="text-sm text-slate-600">Address</p>
                  <address className="font-semibold not-italic sm:text-lg">
                    {address.streetAddress}<br />
                    {address.addressLocality}, {address.addressRegion} {address.postalCode}
                  </address>
                </div>
              </div>
              {[
                { label: "Phone", value: phone, href: "tel:" + telephone, Icon: Phone },
                { label: "Email", value: email, href: "mailto:" + email, Icon: Mail },
              ].map(({ label, value, href, Icon }) => (
                <a key={label} href={href} className="group flex items-center gap-3 py-5 last:pb-0 focus-visible:outline-blue-700">
                  <Icon className="size-6 shrink-0 text-blue-600" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-600">{label}</span>
                    <span className="block font-semibold text-blue-700 group-hover:underline [overflow-wrap:anywhere] sm:text-lg">{value}</span>
                  </span>
                  <ArrowUpRight className="ml-auto hidden size-5 shrink-0 text-blue-600 sm:block" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
