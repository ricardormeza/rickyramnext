import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ContactRound, Mail, MessageCircle, Phone } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { ShareCard } from "./share-card";
import { TrackedVCard } from "./tracked-vcard";

const name = "Ricardo Ramírez Meza";
const jobTitle = "Software Developer & Marketing Specialist";
const photo = "/images/ricardo-ramirez-meza.webp";
const url = `${siteConfig.siteUrl}/ricardo-ramirez-meza`;
const description = `${jobTitle} en ${siteConfig.name}. Guarda mi contacto o escríbeme por WhatsApp o correo.`;
const { email, socials, whatsapp, whatsappDisplay } = siteConfig;
const telephone = `+52${whatsappDisplay.replaceAll(" ", "")}`;

export const metadata: Metadata = {
  title: name,
  description,
  alternates: { canonical: url },
  openGraph: { type: "profile", title: name, description, url, images: [photo] },
  twitter: { card: "summary", title: name, description, images: [photo] },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  jobTitle,
  telephone,
  email,
  url,
  image: siteConfig.siteUrl + photo,
  worksFor: { "@type": "Organization", name: siteConfig.name, url: siteConfig.siteUrl },
  sameAs: Object.values(socials),
};

export default function RicardoPage() {
  return (
    <main className="grid min-h-svh place-items-center bg-gradient-to-b from-primary/15 to-background px-3 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <TrackedVCard>
        <div className="absolute right-3 top-3">
          <ThemeToggle />
        </div>
        <Image
          src={photo}
          alt=""
          width={128}
          height={128}
          priority
          className="mx-auto size-32 rounded-full object-cover object-[center_25%] ring-4 ring-primary/20"
        />
        <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">{name}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{jobTitle}</p>
        <Link id="vcard-website" href="/" className="inline-block py-2 font-semibold text-blue-700 hover:underline dark:text-blue-400">
          {siteConfig.name}
        </Link>
        <div className="my-4 flex flex-col gap-1">
          <a id="vcard-phone-text" href={`tel:${telephone}`} className="text-lg font-medium hover:underline">+52 {whatsappDisplay}</a>
          <a id="vcard-email-text" href={`mailto:${email}`} className="hover:underline">{email}</a>
        </div>
        <Button asChild className="h-12 w-full bg-blue-700 text-white hover:bg-blue-800">
          <a id="vcard-save" href="/ricardo-ramirez-meza.vcf" type="text/vcard">
            <ContactRound size={20} /> Guardar en contactos
          </a>
        </Button>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Button asChild variant="outline" className="px-2">
            <a id="vcard-call" href={`tel:${telephone}`}><Phone size={17} /> Llamar</a>
          </Button>
          <Button asChild variant="outline" className="px-2">
            <a id="vcard-whatsapp" href={whatsapp}><MessageCircle size={17} /> WhatsApp</a>
          </Button>
          <Button asChild variant="outline" className="col-span-2">
            <a id="vcard-email" href={`mailto:${email}`}><Mail size={17} /> Enviar correo</a>
          </Button>
        </div>
        <nav aria-label="Redes sociales" className="mt-6 flex flex-wrap justify-center gap-x-4 border-t pt-2 text-sm font-medium">
          {Object.entries({ LinkedIn: socials.linkedin, Instagram: socials.instagram, Facebook: socials.facebook }).map(([label, href]) => (
            <a key={label} id={`vcard-${label.toLowerCase()}`} href={href} target="_blank" rel="noopener noreferrer" className="py-3 hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <Button asChild variant="secondary" className="mt-2 w-full">
          <Link id="vcard-portfolio" href="/portafolio">Ver portafolio <ArrowUpRight size={17} /></Link>
        </Button>
        <section className="mt-6 border-t pt-5">
          <h2 className="font-semibold">Comparte mi tarjeta</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Escanea el código QR o comparte el enlace.
          </p>
          <Image
            src="/ricardo-ramirez-qr.webp"
            alt="Código QR de la tarjeta de Ricardo Ramírez Meza"
            width={224}
            height={224}
            unoptimized
            className="mx-auto my-4 rounded-xl bg-white p-3"
          />
          <ShareCard url={url} name={name} />
        </section>
      </TrackedVCard>
    </main>
  );
}
