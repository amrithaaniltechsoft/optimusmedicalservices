import { getServicesList } from "@/lib/services";
import { ServicesList } from "@/components/services/ServicesList";

export async function ServicesListSection() {
  const services = await getServicesList();

  if (services.length === 0) {
    return null;
  }

  return <ServicesList services={services} />;
}
