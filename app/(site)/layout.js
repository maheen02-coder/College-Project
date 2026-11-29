import { cookies } from "next/headers";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import IntroExperience from "@/components/ui/IntroExperience";
import { getSessionUser } from "@/lib/auth";
import { getInstitute } from "@/lib/queries";

export default async function SiteLayout({ children }) {
  const [user, institute, cookieStore] = await Promise.all([getSessionUser(), getInstitute(), cookies()]);
  const introSeen = cookieStore.get("ceh_intro_seen")?.value === "1";
  const plainInstitute = institute
    ? { name: institute.name, shortName: institute.shortName, city: institute.city, emailDomain: institute.emailDomain }
    : null;

  return (
    <div className="relative flex min-h-screen flex-col">
      <noscript>
        <style>{`#ceh-intro{display:none!important}`}</style>
      </noscript>
      {introSeen ? null : <IntroExperience />}
      <Navbar user={user} institute={plainInstitute} />
      <main className="flex-1">{children}</main>
      <Footer institute={plainInstitute} />
    </div>
  );
}
