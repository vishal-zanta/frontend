import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PhoneIcon, MailIcon } from "./Icons";
import { content } from "./content";
import biharLogo from "@/assets/sahyog-variants/1/bihar-logo.webp";

const Footer = () => {
  const { t } = useLanguage();

  const addressLines = t(
    content.footer.addressLines.en,
    content.footer.addressLines.hi,
  );

  return (
    <footer className="bg-[#09294b] text-[#d1dce8]">
      <div className="max-w-[1240px] mx-auto px-3 xs:px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-[1fr_1.35fr_1fr] gap-7 xs:gap-8 md:gap-12 py-8 xs:py-10 md:py-14">
          <div className="flex items-center gap-3 xs:gap-4 xs:col-span-2 lg:col-span-1">
            <img
              src={biharLogo}
              alt="Government of Bihar"
              className="w-11 xs:w-12 sm:w-[54px] h-auto object-contain bg-white p-1 rounded shrink-0"
            />
            <div>
              <h2 className="text-base xs:text-lg sm:text-xl font-bold text-white leading-snug">
                {t(
                  content.footer.brandTitleLine1.en,
                  content.footer.brandTitleLine1.hi,
                )}
                <br />
                {t(
                  content.footer.brandTitleLine2.en,
                  content.footer.brandTitleLine2.hi,
                )}
              </h2>
              <span className="text-xs text-[#adc3d8] block mt-0.5 font-medium">
                {t(
                  content.footer.brandSubtitle.en,
                  content.footer.brandSubtitle.hi,
                )}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs xs:text-sm sm:text-base font-bold text-white mb-2.5 xs:mb-3 tracking-wide">
              {t(
                content.footer.contactTitle.en,
                content.footer.contactTitle.hi,
              )}
            </h3>
            <div className="space-y-1.5 xs:space-y-2">
              <a
                href="tel:1100"
                className="flex items-center gap-2 xs:gap-2.5 text-xs sm:text-sm text-[#d1dce8] hover:text-[#ffb65a] transition-colors"
              >
                <PhoneIcon className="w-3.5 xs:w-4 h-3.5 xs:h-4 text-[#ffb65a] shrink-0" />
                <span>
                  {t(
                    content.footer.tollFreeLabel.en,
                    content.footer.tollFreeLabel.hi,
                  )}
                </span>
              </a>
              <a
                href={`mailto:${content.footer.email}`}
                className="flex items-center gap-2 xs:gap-2.5 text-xs sm:text-sm text-[#d1dce8] hover:text-[#ffb65a] transition-colors break-all"
              >
                <MailIcon className="w-3.5 xs:w-4 h-3.5 xs:h-4 text-[#ffb65a] shrink-0" />
                <span>{content.footer.email}</span>
              </a>
              <p className="text-xs sm:text-sm text-[#adc3d8] pt-0.5 xs:pt-1">
                {t(
                  content.footer.workingHours.en,
                  content.footer.workingHours.hi,
                )}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs xs:text-sm sm:text-base font-bold text-white mb-2.5 xs:mb-3 tracking-wide">
              {t(
                content.footer.addressTitle.en,
                content.footer.addressTitle.hi,
              )}
            </h3>
            <p className="text-xs sm:text-sm text-[#adc3d8] leading-relaxed">
              {addressLines.map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < addressLines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-xs text-[#9fb4c9] text-center sm:text-left">
          <span>
            {t(content.footer.copyright.en, content.footer.copyright.hi)}
          </span>
          <span>
            {t(
              content.footer.beltronCredit.en,
              content.footer.beltronCredit.hi,
            )}{" "}
            <b className="text-white font-semibold">
              {content.footer.beltronOrg}
            </b>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
