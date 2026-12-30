import { getServicesList } from "@/lib/services";
import { Services } from "@/components/home/Services";

export async function HomeServices() {
  const services = await getServicesList();

  return <Services services={services.slice(0, 6)} />;
}
