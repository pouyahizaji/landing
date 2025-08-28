"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

export default function MissingPets() {
  const t = useTranslations("MissingPets");
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <section className="relative h-[90vh] flex items-center justify-center text-white text-center">
      {!imageError ? (
        <Image
          src={"/images/MissingPets.jpeg"}
          alt="Sad dog"
          fill
          style={{ objectFit: "cover" }}
          className="z-0 object-bottom"
          onError={handleImageError}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-800 z-0" />
      )}
      <div className="relative z-10 p-8 bg-black/55 rounded-lg max-w-2xl">
        <p className="text-2xl">
          <span className="text-red-500 font-bold">
            {t("line1").split(" ").slice(0, 3).join(" ")}
          </span>{" "}
          {t("line1").split(" ").slice(3).join(" ")}
        </p>
        <p className="text-2xl mt-4">{t("line2")}</p>
        <p className="text-xl mt-4 italic">— {t("line3")}</p>
      </div>
    </section>
  );
}
