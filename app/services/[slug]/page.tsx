import { redirect } from "next/navigation";
import { getServicesList } from "@/lib/services";

export async function generateStaticParams() {
  const services = await getServicesList();
  if (services.length === 0) {
    return [{ slug: "__placeholder__" }];
  }

  return services.map((service) => ({ slug: service.slug }));
}

export default function ServiceDetailRedirectPage() {
  redirect("/services");
}
