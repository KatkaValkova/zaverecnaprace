import React from "react";
import { Separator } from "../../../../components/ui/separator";

const servicesData = [
  {
    number: "01",
    title: "Vizuální identita",
    description:
      "Korporátní design (vizuální identita) určuje, jak značka vypadá a komunikuje navenek. Přenáší její osobnost do vizuální podoby – od barev a typografie po logo a styl komunikace.",
  },
  {
    number: "02",
    title: "Reklamní design",
    description:
      "Reklamní design vytváří vizuály pro marketing a kampaně. Kombinuje kreativitu s porozuměním marketingu. Setkáte se s ním v inzerci, plakátech, bannerech, billboardech, brožurách, infografikách, prezentacích, na sociálních sítích či webu. Právě design rozhoduje, které reklamy vzbudí zájem a pozornost.",
  },
  {
    number: "03",
    title: "UI/UX design",
    description:
      "UI/UX design vytváří funkční a přitažlivé digitální produkty. UI se stará o vizuální stránku – layout, barvy, typografii a ikony. UX se zaměřuje na potřeby uživatelů, testování a zlepšování zážitku. Společně formují vzhled a použitelnost webů, aplikací či softwaru a zásadně ovlivňují, jak snadno a příjemně se lidem používají.",
  },
  {
    number: "04",
    title: "Design tiskovin",
    description:
      "Design tiskovin zahrnuje sazbu textu, layout a přípravu pro tisk. Klíčem je čitelnost – správná typografie, rozvržení a práce s vizuálními prvky. Designér musí rozumět i tiskovým technikám, aby výsledek vypadal skvěle. S designem tiskovin se setkáte u knih, časopisů, novin, katalogů či digitálních publikací.",
  },
];

export const ServicesSection = (): JSX.Element => {
  return (
    <section className="flex flex-wrap max-w-[1440px] items-center justify-center gap-12 px-12 py-[88px] relative mx-auto" id="services">
      <img
        className="relative w-[659px] h-[1288px]"
        alt="Vrstva"
        src="/vrstva-1.svg"
      />

      <div className="flex flex-col min-w-[328px] items-center justify-center gap-12 relative flex-1">
        <header className="min-w-[264px] items-start self-stretch flex flex-col gap-2 relative w-full">
          <div className="inline-flex items-center gap-2 relative">
            <h2 className="relative w-fit mt-[-1.00px] font-inter-sekce-16 font-[number:var(--inter-sekce-16-font-weight)] text-bezova-midle2-k text-[length:var(--inter-sekce-16-font-size)] tracking-[var(--inter-sekce-16-letter-spacing)] leading-[var(--inter-sekce-16-line-height)] whitespace-nowrap [font-style:var(--inter-sekce-16-font-style)]">
              SLUŽBY
            </h2>
          </div>
        </header>

        <div className="gap-6 self-stretch flex flex-col items-start relative w-full">
          {servicesData.map((service, index) => (
            <React.Fragment key={service.number}>
              <article className="min-w-[328px] max-w-[588px] flex flex-col items-start relative w-full">
                <div className="relative w-fit mt-[-1.00px] font-h3 font-[number:var(--h3-font-weight)] text-bezova-midle2-k text-[length:var(--h3-font-size)] tracking-[var(--h3-letter-spacing)] leading-[var(--h3-line-height)] whitespace-nowrap [font-style:var(--h3-font-style)]">
                  {service.number}
                </div>

                <div className="pl-10 pr-0 py-0 flex flex-col items-start gap-4 relative self-stretch w-full">
                  <div className="flex flex-col items-start gap-2 relative self-stretch w-full">
                    <h3 className="relative self-stretch mt-[-1.00px] font-inter-h3-29 font-[number:var(--inter-h3-29-font-weight)] text-gray-01 text-[length:var(--inter-h3-29-font-size)] tracking-[var(--inter-h3-29-letter-spacing)] leading-[var(--inter-h3-29-line-height)] [font-style:var(--inter-h3-29-font-style)]">
                      {service.title}
                    </h3>

                    <p className="font-[number:var(--inter-body-20-font-weight)] text-[length:var(--inter-body-20-font-size)] leading-[var(--inter-body-20-line-height)] relative self-stretch font-inter-body-20 text-gray-01 tracking-[var(--inter-body-20-letter-spacing)] [font-style:var(--inter-body-20-font-style)]">
                      {service.description}
                    </p>
                  </div>
                </div>
              </article>

              {index < servicesData.length - 1 && (
                <Separator className="bg-bezova-midle2-k" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
