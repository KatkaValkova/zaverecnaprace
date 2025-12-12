import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const workflowCards = [
  {
    icon: "/vector.svg",
    text: "Adobe Photoshop, Illustrator, InDesign i Figma – nástroje, které umožňují vytvářet čistý, precizní a konzistentní design na profesionální úrovni. Kombinace prověřených standardů a moderních technologií.",
  },
  {
    icon: "/vector.svg",
    text: "Precizní workflow založené na jednoduchých krocích: analýza, koncept, návrh, ladění, finalizace. Jasný postup, klidná komunikace, profesionální vedení projektu.",
  },
];

export const WorkflowSection = (): JSX.Element => {
  return (
    <section className="flex flex-wrap w-full items-start justify-center gap-6 px-12 py-20 max-w-[1440px] mx-auto" id="workflow">
      <div className="flex flex-col min-w-[328px] items-start gap-12 flex-1">
        <div className="flex flex-col min-w-[328px] items-start gap-2 w-full">
          <div className="inline-flex items-center gap-2">
            <div className="font-inter-sekce-16 font-[number:var(--inter-sekce-16-font-weight)] text-bezova-midle2-k text-[length:var(--inter-sekce-16-font-size)] tracking-[var(--inter-sekce-16-letter-spacing)] leading-[var(--inter-sekce-16-line-height)] [font-style:var(--inter-sekce-16-font-style)]">
              WORKFLOW
            </div>
          </div>

          <div className="flex flex-col items-start gap-6 w-full">
            <h1 className="font-inter-h1-57 font-[number:var(--inter-h1-57-font-weight)] text-black-k text-[length:var(--inter-h1-57-font-size)] tracking-[var(--inter-h1-57-letter-spacing)] leading-[var(--inter-h1-57-line-height)] [font-style:var(--inter-h1-57-font-style)]">
              Pracuji se špičkovým softwarem
            </h1>

            <h2 className="font-inter-h2-40 font-[number:var(--inter-h2-40-font-weight)] text-black-k text-[length:var(--inter-h2-40-font-size)] tracking-[var(--inter-h2-40-letter-spacing)] leading-[var(--inter-h2-40-line-height)] [font-style:var(--inter-h2-40-font-style)]">
              Jednoduché kroky k designu, který vám sedne
            </h2>
          </div>
        </div>
      </div>

      {workflowCards.map((card, index) => (
        <Card
          key={index}
          className="flex flex-col min-w-[328px] max-w-[392px] items-start gap-6 p-6 flex-1 border-0 shadow-none"
        >
          <CardContent className="flex flex-col items-start gap-6 p-0 w-full">
            <div className="inline-flex justify-center items-center gap-2">
              <div className="relative w-5 h-[29.46px]">
                <img
                  className="absolute w-full h-[83.33%] top-0 left-0"
                  alt="Vector"
                  src={card.icon}
                />
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 w-full">
              <div className="flex flex-col items-start gap-2 w-full">
                <p className="font-inter-body-20 font-[number:var(--inter-body-20-font-weight)] text-black-k text-[length:var(--inter-body-20-font-size)] tracking-[var(--inter-body-20-letter-spacing)] leading-[var(--inter-body-20-line-height)] [font-style:var(--inter-body-20-font-style)]">
                  {card.text}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
};
