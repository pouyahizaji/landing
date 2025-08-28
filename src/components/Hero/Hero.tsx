"use client";

import { useTranslations } from "next-intl";
import Button from "../Button/Button";
import Image from "next/image";
import { useState } from "react";

export default function Hero() {
  const t = useTranslations("Hero");
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <section className="relative h-screen flex items-center justify-start text-white">
      {!imageError ? (
        <Image
          src={"/images/Hero.jpeg"}
          alt="Dog"
          fill
          style={{ objectFit: "cover" }}
          className="z-0"
          onError={handleImageError}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 z-0" />
      )}
      <div className="relative z-10 p-8 md:p-20">
        <h2 className="text-5xl font-bold">
          {t("title1")}
          <br />
          <span className="text-red-500 text-5xl/snug">{t("title2")}</span>
          <br />
          {t("title3")}
        </h2>
        <p className="mt-4 text-xl">
          {t("subtitle1")}
          <br />
          {t("subtitle2")}
        </p>
        <Button className="mt-8 border border-white text-white hover:bg-white hover:text-black">
          {t("joinUs")}
        </Button>
      </div>
    </section>
  );
}
