import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import FooterAddMap from "./FooterAddMap";

const Footer = () => {
  const { lang, isHindi, t } = useLanguage();
  const isEnglish = !isHindi && lang !== "hi";

  return (
    <footer>
      <svg className="symbols" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <symbol id="phone1" viewBox="0 0 24 24">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
          </symbol>
          <symbol id="mail" viewBox="0 0 24 24">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 6 10 7 10-7" />
          </symbol>
        </defs>
      </svg>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img
            src="/bihar-logo.png"
            alt={t("Government of Bihar", "बिहार सरकार")}
          />
          <h2 data-en="Bihar Sahyog<br>Helpline">
            {isEnglish ? (
              <>
                Bihar Sahyog
                <br />
                Helpline
              </>
            ) : (
              <>
                बिहार सहयोग
                <br />
                हेल्पलाइन
              </>
            )}
          </h2>
          <span data-en="Government of Bihar">
            {t("Government of Bihar", "बिहार सरकार")}
          </span>
        </div>

        <div>
          <h3 data-en="Contact us">{t("Contact us", "संपर्क करें")}</h3>
          <a className="footer-phone" href="tel:1100">
            <svg>
              <use href="#phone1" />
            </svg>
            <span data-en="Toll-free: 1100">
              {t("Toll-free: 1100", "टोल-फ्री: 1100")}
            </span>
          </a>
          <a className="footer-mail" href="mailto:sahyoghelpline@bihar.gov.in">
            <svg>
              <use href="#mail" />
            </svg>
            <span>sahyoghelpline@bihar.gov.in</span>
          </a>
          <p data-en="24×7 / 365 days State Call Centre">
            {t(
              "24×7 / 365 days State Call Centre",
              "24×7 / 365 दिन राज्य कॉल सेंटर",
            )}
          </p>
        </div>

        <div>
          <h3 data-en="Official address">
            {t("Official address", "आधिकारिक पता")}
          </h3>
          <p data-en="Sahyog Helpline<br>11th Floor, Biscomaun Tower<br>West Gandhi Maidan<br>Patna, Bihar – 800001">
            {isEnglish ? (
              <>
                Sahyog Helpline
                <br />
                11th Floor, Biscomaun Tower
                <br />
                West Gandhi Maidan
                <br />
                Patna, Bihar – 800001
              </>
            ) : (
              <>
                सहयोग हेल्पलाइन
                <br />
                11वीं मंजिल, बिस्कोमान टॉवर
                <br />
                पश्चिम गांधी मैदान
                <br />
                पटना, बिहार - 800001
              </>
            )}
          </p>
          <FooterAddMap />
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span data-en="© Government of Bihar | All rights reserved">
          {t(
            "© Government of Bihar | All rights reserved",
            "© बिहार सरकार | सर्वाधिकार सुरक्षित",
          )}
        </span>
        <span data-en="Original portal designed & developed by BSEDC (BELTRON)">
          {isEnglish ? (
            <>
              Original portal designed &amp; developed by <b>BSEDC (BELTRON)</b>
            </>
          ) : (
            <>
              मूल पोर्टल द्वारा डिज़ाइन एवं विकसित <b>BSEDC (BELTRON)</b>
            </>
          )}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
