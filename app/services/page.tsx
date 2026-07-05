import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TABLES, ServicesRow } from "@/lib/supabase/tables";
import { ServicesClient } from "@/components/services-client";

export default async function ServicesPage() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    redirect("/auth");
  }

  const { data, error } = await supabase
    .from(TABLES.services)
    .select("*")
    .eq("user_id", authData.user.id)
    .order("created_at", { ascending: false });

  const services: ServicesRow[] = data ?? [];

  return (
    <ServicesClient
      services={services}
      fetchError={error ? "Impossible de charger vos prestations." : undefined}
    />
  );
}
