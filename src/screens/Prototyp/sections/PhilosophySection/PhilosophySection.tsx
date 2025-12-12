import React from "react";
import { Button } from "../../../../components/ui/button";
import { smoothScrollTo } from "../../../../lib/utils";
import { Separator } from "../../../../components/ui/separator";

export const PhilosophySection = (): JSX.Element => {
  return (
    <section className="flex flex-wrap max-w-[1440px] w-full items-center justify-center gap-6 px-12 py-[88px] relative mx-auto" id="philosophy">
      <div className="flex flex-col min-w-[328px] items-start gap-10 relative flex-1">
        <div className="flex flex-col min-w-[328px] items-start gap-2 relative self-stretch w-full">
          <div className="inline-flex items-center gap-2 relative">
            <p className="relative w-fit mt-[-1.00px] font-inter-sekce-16 font-[number:var(--inter-sekce-16-font-weight)] text-bezova-midle2-k text-[length:var(--inter-sekce-16-font-size)] tracking-[var(--inter-sekce-16-letter-spacing)] leading-[var(--inter-sekce-16-line-height)] whitespace-nowrap [font-style:var(--inter-sekce-16-font-style)]">
              MOJE FILOZOFIE
            </p>
          </div>

          <div className="flex-col items-start gap-6 self-stretch w-full flex relative">
            <div className="flex items-center gap-2 relative self-stretch w-full">
              <h1 className="relative flex-1 mt-[-1.00px] font-inter-h1-57 font-[number:var(--inter-h1-57-font-weight)] text-black-k text-[length:var(--inter-h1-57-font-size)] tracking-[var(--inter-h1-57-letter-spacing)] leading-[var(--inter-h1-57-line-height)] [font-style:var(--inter-h1-57-font-style)]">
                Design je osobní
              </h1>
            </div>

            <div className="flex items-center gap-2 relative self-stretch w-full">
              <h2 className="flex-1 mt-[-1.00px] font-[number:var(--inter-h2-40-font-weight)] text-black-k text-[length:var(--inter-h2-40-font-size)] tracking-[var(--inter-h2-40-letter-spacing)] leading-[var(--inter-h2-40-line-height)] relative font-inter-h2-40 [font-style:var(--inter-h2-40-font-style)]">
                Proto ke každému projektu přistupuji individuálně
              </h2>
            </div>
          </div>
        </div>

        <div className="flex flex-col min-w-[328px] items-start justify-center gap-6 relative self-stretch w-full">
          <div className="flex items-start gap-6 relative self-stretch w-full">
            <div className="inline-flex justify-center items-center gap-2 relative flex-shrink-0">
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
                <p className="self-stretch mt-[-1.00px] font-[number:var(--inter-body-20-font-weight)] text-black-k text-[length:var(--inter-body-20-font-size)] tracking-[var(--inter-body-20-letter-spacing)] leading-[var(--inter-body-20-line-height)] relative font-inter-body-20 [font-style:var(--inter-body-20-font-style)]">
                  Jsem grafický designér s vášní pro čistý, promyšlený a moderní
                  vizuální styl. Kombinuji profesionální zkušenosti s lidským a
                  přátelským přístupem — protože skvělý design vzniká tam, kde
                  si rozumíme.
                </p>
              </div>
            </div>
          </div>
        </div>

        <a 
        href="#contact"
        onClick={(e) => smoothScrollTo(e, "#contact")}
          className="inline-flex items-center gap-2 px-8 py-4 relative bg-bezova-dark2-k rounded hover:bg-bezova-light-k text-grayswhite hover:text-bezova-midle3-k active:bg-bezova-midle3-k active:text-grayswhite cursor-pointer">
          <span className="relative w-fit mt-[-1.00px] font-inter-CTA-16 font-[number:var(--inter-CTA-16-font-weight)]   text-[length:var(--inter-CTA-16-font-size)] tracking-[var(--inter-CTA-16-letter-spacing)] leading-[var(--inter-CTA-16-line-height)] whitespace-nowrap [font-style:var(--inter-CTA-16-font-style)]">
            Kontaktujte mě
          </span>
        </a>
      </div>

      <img
        className="relative flex-1 min-w-[328px]"
        alt="Images"
        src="/images-1.svg"
      />
    </section>
  );
};
