/** @jsxImportSource @/lib/wording */
import { getContent } from "@/lib/content";
import Link from "next/link";
import { Explore } from "@/components/Explore";
import { Phone } from "@/components/Phone";
import { servicesIn } from "@/lib/services";
const planFor = { found: "basic", chosen: "core", booked: "core" };

/** Get Found, Get Chosen, Get Booked. `everything` lists all services by name only. */
export const ThreeJobs = async ({ look, plans, everything }) => {
  const { serviceGroups, services } = await getContent();
  return (
    <div className="acts3">
      {serviceGroups.slice(0, 3).map((group) => (
        <div key={group.id} className={`act3 ${group.id}`}>
          <div className="peek3">
            <Phone id={group.phone} look={look} />
          </div>
          <div>
            <h3>{group.name}</h3>
            <p className="gain1">{group.line}</p>
            <ul>
              {servicesIn(services, group.id)
                .filter((service) => everything || service.featured)
                .map((service) => (
                  <li key={service.id}>
                    <Link href={`/services/${service.id}`}>{service.name}</Link>
                    {!everything && (
                      <>
                        {" "}
                        <span>{service.gain}</span>
                      </>
                    )}
                  </li>
                ))}
            </ul>
            <div className="doors">
              <Explore to={plans ?? `/plans#plan-${planFor[group.id]}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
