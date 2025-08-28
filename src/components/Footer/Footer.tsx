"use client";

import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");
  const h = useTranslations("Header");

  return (
    <footer className="bg-white/50 text-white py-8">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <h4 className="font-bold">{t("emailAddress")}</h4>
          <p className="text-blue-400">{t("email")}</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">{h("brand")}</h2>
        </div>
      </div>
    </footer>
  );
}
