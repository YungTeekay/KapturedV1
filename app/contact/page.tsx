import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ContactInfoPanel from "@/components/ContactInfoPanel";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell me about your shoot — events, real estate, matric dances & graduations, or aerial work. I usually reply within a day.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-28 lg:px-16 lg:pt-36">
      <SectionHeading
        as="h1"
        eyebrow="Contact"
        title="Tell me what you have in mind."
        intro="A date, a place, a feeling — whatever you’ve got. Fill in the form or reach out directly, and I’ll come back to you within a day."
      />

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <ContactForm />
        <ContactInfoPanel />
      </div>
    </div>
  );
}
