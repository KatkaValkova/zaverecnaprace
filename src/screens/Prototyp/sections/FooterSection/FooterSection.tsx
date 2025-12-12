import React from "react";
import { smoothScrollTo } from "../../../../lib/utils";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Separator } from "../../../../components/ui/separator";

const navigationLinks = [
  { label: "O mě", anchor: "#philosophy" },
  { label: "Služby", anchor: "#services" },
  { label: "Ukázka projektů", anchor: "#portfolio" },
  { label: "Workflow", anchor: "#workflow" },
  { label: "Spolupráce", anchor: "#collaboration" },
];

const contactInfo = [
  { text: "Jiráskova 828, 666 01 Tišnov" },
  { text: "+420 777 660 027", href: "tel:+420777660027" },
  { text: "grafika@katkadesign.cz", href: "mailto:grafika@katkadesign.cz" },
];

const socialIcons = [
  { src: "/ic-outline-facebook.svg", alt: "Ic outline facebook" },
  { src: "/ri-twitter-x-fill.svg", alt: "Ri twitter x fill" },
  { src: "/mdi-youtube.svg", alt: "Mdi youtube" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col items-center gap-16 px-12 py-9 bg-[#ededed] w-full "  id="contact">
      <div className="flex flex-nowrap min-w-[328px] items-start justify-between w-full max-w-[1344px] mx-auto">
        <div className="flex flex-col min-w-60 max-w-[264px] items-start justify-center gap-6 flex-1">
          <div className="relative w-[251px] h-10">
            <img
              className="absolute w-[28.51%] h-full top-0 left-0"
              alt="Kv logo"
              src="/kv-logo.svg"
            />
            <img
              className="absolute w-[61.17%] top-1.5 left-[38.83%] h-8"
              alt="Main design"
              src="/main-design.svg"
            />
          </div>

          <div className="self-stretch font-normal text-black-k text-xl leading-5 [font-family:'Inter',Helvetica]">
            <span className="font-bold tracking-[0.03px] leading-[30px]">
              Kateřina Válková
              <br />
            </span>
            <span className="text-[length:var(--inter-menu-z-klad-font-size)] tracking-[var(--inter-menu-z-klad-letter-spacing)] leading-[var(--inter-menu-z-klad-line-height)] font-inter-menu-z-klad [font-style:var(--inter-menu-z-klad-font-style)] font-[number:var(--inter-menu-z-klad-font-weight)]">
              graphic designer
              <br />
            </span>
            <span className="text-sm tracking-[0.02px] leading-[21px]">
              <br />
              Mým cílem je vytvořit design, který vás bude reprezentovat —
              elegantně, sebevědomě a autenticky.
            </span>
          </div>
        </div>

        <nav className="flex flex-col max-w-[206px] w-[206px] items-start justify-center gap-6">
          <h3 className="w-fit mt-[-1.00px] font-inter-h3-29 font-[number:var(--inter-h3-29-font-weight)] text-black-k text-[length:var(--inter-h3-29-font-size)] tracking-[var(--inter-h3-29-letter-spacing)] leading-[var(--inter-h3-29-line-height)] whitespace-nowrap [font-style:var(--inter-h3-29-font-style)]">
            Web
          </h3>

          <ul className="flex flex-col items-start gap-4 self-stretch w-full">
            {navigationLinks.map((link, index) => (
              <li key={index} className="flex w-[131px] items-center gap-2">
                <a
                  href={link.anchor}
                  onClick={(e) => smoothScrollTo(e, link.anchor)}
                  className="w-fit mt-[-1.00px] font-inter-menu-z-klad font-[number:var(--inter-menu-z-klad-font-weight)] text-black-k text-[length:var(--inter-menu-z-klad-font-size)] tracking-[var(--inter-menu-z-klad-letter-spacing)] leading-[var(--inter-menu-z-klad-line-height)] whitespace-nowrap [font-style:var(--inter-menu-z-klad-font-style)] hover:font-inter-menu-najet hover:font-[number:var(--inter-menu-najet-font-weight)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="inline-flex flex-col min-w-60 max-w-60 items-start gap-6 not-italic">
          <h3 className="w-fit mt-[-1.00px] font-inter-h3-29 font-[number:var(--inter-h3-29-font-weight)] text-black-k text-[length:var(--inter-h3-29-font-size)] tracking-[var(--inter-h3-29-letter-spacing)] leading-[var(--inter-h3-29-line-height)] whitespace-nowrap [font-style:var(--inter-h3-29-font-style)]">
            Kontakt
          </h3>

          <div className="inline-flex flex-col items-start gap-4 mr-[-35.00px]">
            {contactInfo.map((info, index) => (
              <div key={index} className="inline-flex items-center gap-2">
                <div className="inline-flex flex-col items-start justify-center">
                  {info.href ? (
                    <a
                      href={info.href}
                      className="self-stretch mt-[-1.00px] font-inter-menu-z-klad font-[number:var(--inter-menu-z-klad-font-weight)] text-black-k text-[length:var(--inter-menu-z-klad-font-size)] tracking-[var(--inter-menu-z-klad-letter-spacing)] leading-[var(--inter-menu-z-klad-line-height)] [font-style:var(--inter-menu-z-klad-font-style)] hover:opacity-70 transition-opacity"
                    >
                      {info.text}
                    </a>
                  ) : (
                    <p className="self-stretch mt-[-1.00px] font-inter-menu-z-klad font-[number:var(--inter-menu-z-klad-font-weight)] text-black-k text-[length:var(--inter-menu-z-klad-font-size)] tracking-[var(--inter-menu-z-klad-letter-spacing)] leading-[var(--inter-menu-z-klad-line-height)] [font-style:var(--inter-menu-z-klad-font-style)]">
                      {info.text}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </address>

        <div className="flex flex-col min-w-[264px] max-w-[328px] items-start justify-center gap-6 flex-1">
          <h3 className="self-stretch mt-[-1.00px] font-inter-h3-29 font-[number:var(--inter-h3-29-font-weight)] text-black-k text-[length:var(--inter-h3-29-font-size)] tracking-[var(--inter-h3-29-letter-spacing)] leading-[var(--inter-h3-29-line-height)] [font-style:var(--inter-h3-29-font-style)]">
            Napište mi
          </h3>

          <p className="self-stretch font-[number:var(--inter-samll-14-font-weight)] text-black-k text-[length:var(--inter-samll-14-font-size)] tracking-[var(--inter-samll-14-letter-spacing)] leading-[var(--inter-samll-14-line-height)] font-inter-samll-14 [font-style:var(--inter-samll-14-font-style)]">
            Ráda připravím návrh řešení nebo koncept přesně pro váš projekt.
          </p>

          <div className="flex flex-col items-start gap-4 self-stretch w-full">
            <Input
              type="email"
              placeholder="Váš e-mail"
              className="flex items-center gap-4 px-8 py-4 self-stretch w-full bg-white-k rounded border-0 h-auto font-inter-menu-z-klad font-[number:var(--inter-menu-z-klad-font-weight)] text-[length:var(--inter-menu-z-klad-font-size)] tracking-[var(--inter-menu-z-klad-letter-spacing)] leading-[var(--inter-menu-z-klad-line-height)] [font-style:var(--inter-menu-z-klad-font-style)] placeholder:opacity-60 placeholder:text-black-k"
            />

            <a 
              className="inline-flex items-center gap-2 px-8 py-4 relative bg-bezova-dark2-k rounded hover:bg-bezova-light-k text-grayswhite hover:text-bezova-midle3-k active:bg-bezova-midle3-k active:text-grayswhite cursor-pointer w-full justify-center">
              <span className="w-fit font-inter-CTA-16 font-[number:var(--inter-CTA-16-font-weight)] text-grayswhite text-[length:var(--inter-CTA-16-font-size)] tracking-[var(--inter-CTA-16-letter-spacing)] leading-[var(--inter-CTA-16-line-height)] whitespace-nowrap [font-style:var(--inter-CTA-16-font-style)]">
                Odeslat
              </span>
              <img
                className="w-5 h-5"
                alt="Arrow up right"
                src="/arrow-up-right.svg"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col min-w-[328px] items-center justify-center gap-4 self-stretch w-full max-w-[1344px] mx-auto">
        <Separator className="self-stretch w-full h-px bg-black-k" />

        <div className="flex flex-wrap items-center justify-between gap-[16px_16px] self-stretch w-full max-w-[1344px] mx-auto">
          <div className="flex items-center gap-2 flex-1">
            {socialIcons.map((icon, index) => (
              <a
                key={index}
                href="#"
                className="hover:opacity-80 transition-opacity"
              >
                <img
                  className="w-[29.21px] h-[29.21px]"
                  alt={icon.alt}
                  src={icon.src}
                />
              </a>
            ))}
          </div>

          <p className="flex-1 font-inter-samll-14 font-[number:var(--inter-samll-14-font-weight)] text-grey-dark-k text-[length:var(--inter-samll-14-font-size)] text-right tracking-[var(--inter-samll-14-letter-spacing)] leading-[var(--inter-samll-14-line-height)] [font-style:var(--inter-samll-14-font-style)]">
            Copyright © 2025 Kateřina Válková
          </p>
        </div>
      </div>
    </footer>
  );
};
