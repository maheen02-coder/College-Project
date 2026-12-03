import { redirect } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
import { getSessionUser } from "@/lib/auth";
import { dashboardPathFor } from "@/lib/utils";

export const metadata = {
  title: "Sign in",
  description: "Sign in to KIPS Campus Event Hub to register for events, enter competitions and download certificates.",
};

export default async function LoginPage({ searchParams }) {
  const user = await getSessionUser();
  if (user) redirect(dashboardPathFor(user.role));

  const params = await searchParams;
  const next = typeof params?.next === "string" ? params.next : "";

  return <LoginForm next={next} />;
}
