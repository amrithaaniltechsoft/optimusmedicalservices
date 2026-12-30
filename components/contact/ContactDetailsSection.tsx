import { getContactDetails } from "@/lib/contact";
import { ContactSection } from "@/components/contact/ContactSection";

export async function ContactDetailsSection() {
  const details = await getContactDetails();

  return <ContactSection details={details} />;
}
