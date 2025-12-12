import { CheckIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";

const bulletPoints = [
  "více jak 20 let profesionální praxe",
  "cit pro prémiový vizuál",
  "spolehlivost a otevřená komunikace",
  "návrhy, které dobře vypadají a skvěle fungují",
  "moderní workflow a špičkové nástroje",
  "důraz na nadčasové a funkční řešení",
  "lidský a profesionální přístup v každé fázi projektu",
];

export const CollaborationSection = (): JSX.Element => {
  return (
    <section className="flex flex-wrap max-w-[1440px] w-full items-center justify-center gap-6 px-12 py-20 relative mx-auto" id="collaboration">
      <div className="flex flex-col min-w-[328px] items-start gap-10 relative flex-1">
        <div className="flex flex-col min-w-[328px] items-start gap-2 relative self-stretch w-full">
          <div className="inline-flex items-center gap-2 relative">
            <div className="relative w-fit mt-[-1.00px] font-inter-sekce-16 font-[number:var(--inter-sekce-16-font-weight)] text-bezova-midle2-k text-[length:var(--inter-sekce-16-font-size)] tracking-[var(--inter-sekce-16-letter-spacing)] leading-[var(--inter-sekce-16-line-height)] whitespace-nowrap [font-style:var(--inter-sekce-16-font-style)]">
              SPOLUPRÁCE SE MNOU
            </div>
          </div>

          <div className="flex-col items-start gap-6 self-stretch w-full flex relative">
            <div className="flex items-center gap-2 relative self-stretch w-full">
              <h2 className="relative flex-1 mt-[-1.00px] font-inter-h1-57 font-[number:var(--inter-h1-57-font-weight)] text-black-k text-[length:var(--inter-h1-57-font-size)] tracking-[var(--inter-h1-57-letter-spacing)] leading-[var(--inter-h1-57-line-height)] [font-style:var(--inter-h1-57-font-style)]">
                Spolupráce, <br />
                která má hodnotu
              </h2>
            </div>

            <div className="flex items-center gap-2 relative self-stretch w-full">
              <p className="relative flex-1 mt-[-1.00px] font-inter-body-20 font-[number:var(--inter-body-20-font-weight)] text-black-k text-[length:var(--inter-body-20-font-size)] tracking-[var(--inter-body-20-letter-spacing)] leading-[var(--inter-body-20-line-height)] [font-style:var(--inter-body-20-font-style)]">
                Klienti oceňují můj cit pro detail, profesionální komunikaci a
                spolehlivost. Mnoho z nich se vrací opakovaně – dlouholeté
                vztahy jsou pro mě tou nejlepší vizitkou.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col min-w-[328px] items-start justify-center gap-6 relative self-stretch w-full">
          <div className="flex items-start gap-6 relative self-stretch w-full">
            <div className="flex flex-col items-start gap-4 relative flex-1">
              <div className="flex flex-col items-start gap-2 relative self-stretch w-full">
                <h3 className="relative self-stretch mt-[-1.00px] font-inter-h2-40 font-[number:var(--inter-h2-40-font-weight)] text-black-k text-[length:var(--inter-h2-40-font-size)] tracking-[var(--inter-h2-40-letter-spacing)] leading-[var(--inter-h2-40-line-height)] [font-style:var(--inter-h2-40-font-style)]">
                  Elegance a precizní řemeslo,
                  <br />
                  lidský přístup a zkušenost
                </h3>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-6 relative self-stretch w-full">
            <div className="inline-flex justify-center items-start pt-2 gap-2 relative flex-shrink-0">
              <div className="relative w-5 h-[29.46px]">
                <img
                  className="absolute w-full h-[83.33%] top-0 left-0"
                  alt="Vector"
                  src="/vector.svg"
                />
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 relative flex-1">
              <div className="flex flex-col items-start gap-2 relative self-stretch w-full">
                <ul className="self-stretch mt-[-1.00px] font-normal text-black-k text-xl tracking-[0.17px] leading-9 relative [font-family:'Inter',Helvetica] list-disc ml-5 ">
                  {bulletPoints.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <a 
        href="/cv_katka.pdf"
        target="_blank"
          className="inline-flex items-center gap-2 px-8 py-4 relative bg-bezova-dark2-k rounded hover:bg-bezova-light-k text-grayswhite hover:text-bezova-midle3-k active:bg-bezova-midle3-k active:text-grayswhite cursor-pointer">
          <span className="relative w-fit mt-[-1.00px] font-inter-CTA-16 font-[number:var(--inter-CTA-16-font-weight)] text-[length:var(--inter-CTA-16-font-size)] tracking-[var(--inter-CTA-16-letter-spacing)] leading-[var(--inter-CTA-16-line-height)] whitespace-nowrap [font-style:var(--inter-CTA-16-font-style)]">
            Stáhnout CV
          </span>
        </a>
      </div>

      <div className="flex flex-wrap w-[660px] h-[798px] items-end justify-end gap-[24px_12px] relative">
        <img
          className="relative max-w-[588px] w-[569px] h-[821px] mt-[-23.00px] object-cover"
          alt="Image"
          src="/image.png"
        />
      </div>
    </section>
  );
};
