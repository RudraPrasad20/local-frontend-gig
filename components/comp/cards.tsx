import { GraduationCap, Scale } from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image";
import Link from "next/link";

interface FeatureCardProps {
  version: string;
  title: string;
  description: string;
  buttonText: string;
  imageSrc: string;
  imageAlt: string;
  bgColorClass: string;
  link1Text?: string;
  link1Href?: string;
  link2Text?: string;
  link2Href?: string;
}

export function FeatureCard({
  version,
  title,
  description,
  buttonText,
  imageSrc,
  imageAlt,
  bgColorClass,
  link1Text,
  link1Href,
  link2Text,
  link2Href,
}: FeatureCardProps) {
  return (
    <div
      className={`relative flex flex-col md:flex-row items-center justify-between p-8 rounded-2xl shadow-xl overflow-hidden ${bgColorClass} w-full max-w-6xl`}
    >
      <div className="relative z-10 flex flex-col items-start text-left md:w-1/2">
        <div className="flex items-center gap-2 mb-2">
          <Scale className="w-5 h-5" />
          <span className="text-sm font-medium opacity-80">{version}</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
          {title}
        </h2>
        <div className="flex items-center gap-2 mb-6 justify-center">
          <GraduationCap className="w-5 h-5 shrink-0" />
          <p className="text-base md:text-lg opacity-90 text-pretty">
            {description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Button
            variant="secondary"
            className="text-blue-600 hover:text-blue-700 px-6 py-3 rounded-full"
          >
            {buttonText}
          </Button>
          {link1Text && link1Href && (
            <Link
              href={link1Href}
              className="opacity-90 hover:opacity-100 flex items-center gap-1"
            >
              {link1Text} <span aria-hidden="true">{"›"}</span>
            </Link>
          )}
          {link2Text && link2Href && (
            <Link
              href={link2Href}
              className=" opacity-90 hover:opacity-100 flex items-center gap-1"
            >
              {link2Text} <span aria-hidden="true">{"›"}</span>
            </Link>
          )}
        </div>
      </div>
      <div className="relative z-0 mt-8 md:mt-0 md:w-1/2 flex justify-center items-center">
        <Image
          src={imageSrc || "/placeholder.svg"}
          alt={imageAlt}
          width={300}
          height={300}
          className="object-contain dark:invert-0 invert"
        />
      </div>
    </div>
  );
}
