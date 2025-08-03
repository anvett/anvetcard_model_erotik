"use client";

import React from "react";
import ProfileCard from "@/components/profile/ProfileCard/ProfileCard";
import ContactMethods from "@/components/profile/ContactMethods/ContactMethods";
import SocialMediaLinks from "@/components/profile/SocialMediaLinks/SocialMediaLinks";
import GalleryWithModal from "@/components/cardContent/GalleryWithModal/GalleryWithModal";
import Slider from "@/components/cardContent/Slider/Slider";
import EducationExperience from "@/components/cardContent/EducationExperience/EducationExperience";
import BankInfo from "@/components/cardContent/PaymentInfo/PaymentInfo";
import QRDisplay from "@/components/cardContent/QRDisplay/QRDisplay";
import CallToAction from "@/components/cardContent/cta/cta";
import SimpleYouTubeEmbed from "@/components/cardContent/VideoPlayer/SimpleYouTubeEmbed";
import GalleryImagesSlider from "@/components/cardContent/GalleyImageSlider/GalleryImageSlider";

import { servicesItems } from "@/data/products";
import { educationEntries } from "@/data/education";
import { slidesData } from "@/data/slides";
import { banksData } from "@/data/banks";
import { contactsData } from "@/data/contact";
import { socialLinks } from "@/data/socialLinks";
import { profileData } from "@/data/profile";
import { galleryItems } from "@/data/gallery";
import { testimonialsData } from "@/data/testimonial";

export default function TemplateCard() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-light">
      {/* Perfil */}
      <section id="inicio" className="w-full bg-gradient-primary text-light">
        <ProfileCard
          profile={profileData}
          layoutOptions={{
            bgColor: "bg-transparent",
            textColor: "text-light",
            borderColor: "border-accent",
            nameSize: "text-size-6 sm:text-size-9",
            titleSize: "text-size-3 sm:text-size-4",
            descriptionSize: "text-size-2 sm:text-size-3",
          }}
          imageOptions={{
            width: 300,
            height: 300,
            size: "w-[300px] h-[300px] sm:w-[400px] sm:h-[400px]",
            rounded: "rounded-full",
            shadow: "shadow-md shadow-accent",
          }}
          animationOptions={{ duration: 0.8 }}
          buttonOptions={{
            type: "btn-solid",
            bgColor: "bg-dark shadow-md shadow-primary",
            textColor: "text-light",
            textSize: "text-size-2 sm:text-3",
            saveLabel: "Guardar Contacto",
            whatsappLabel1: "Contáctanos",
            vcfLink: "/assets/vcards/erotik.vcf",
            whatsappMessage1: "Hola, deseo más información sobre sus productos 😉",
          }}
          useSliderAsProfile={false}
        />
        <ContactMethods
          contacts={contactsData}
          variant="with-text"
          layoutOptions={{
            bgColor: "bg-transparent",
            gap: "gap-4",
            padding: "pt-spacing-4 pb-spacing-2",
          }}
          buttonOptions={{
            buttonType: "btn-rounded",
            bgColor: "bg-dark shadow-md shadow-primary",
            textColor: "text-light",
            textSize: "text-size-2",
            iconSize: "w-9 h-9 sm:w-12 sm:h-12",
          }}
        />
        <SocialMediaLinks
          socialLinks={socialLinks}
          variant="icon-only"
          layoutOptions={{
            layout: "row",
            gap: "gap-2",
            componentBgColor: "bg-transparent",
            padding: "p-4 pb-spacing-3",
          }}
          buttonOptions={{
            buttonType: "btn-rounded",
            bgColor: "bg-dark shadow-md shadow-primary",
            hoverColor: "hover:bg-dark hover:text-light",
            iconSize: "w-9 h-9 sm:w-12 sm:h-12",
          }}
          animate={true}
        />
      </section>

      {/* Galería principal */}
      <section className="bg-gradient-secondary py-spacing-2">
        <GalleryImagesSlider
          items={galleryItems}
          titleOptions={{
            text: "Así Se Vive el Placer",
            color: "text-light",
            size: "text-size-5 sm:text-size-7",
            alignment: "text-center",
            margin: "mb-spacing-3",
          }}
          carouselOptions={{
            transitionDuration: 1500,
            delay: 4000,
            stopAtEnd: false,
            restartOnClick: true,
          }}
          itemOptions={{
            width: "w-[85vw] sm:w-[28rem] md:w-[30rem] lg:w-[35rem]",
            height: "aspect-[800/800]",
            rounded: "rounded-2xl",
            shadow: "shadow-xl shadow-secondary",
            objectFit: "object-cover",
          }}
          overlayOptions={{
            showOverlay: true,
            overlayTextSize: "text-size-2 sm:text-size-3",
            overlayTextColor: "text-light",
            overlayFont: "font-primary",
            overlayBg: "bg-dark bg-opacity-60",
          }}
          indicatorOptions={{
            showIndicators: true,
            indicatorSize: "w-3 h-3",
            activeColor: "bg-red-500",
            inactiveColor: "bg-gray-300",
            gap: "gap-3",
          }}
        />
      </section>

      {/* Beneficios */}
      <section className="bg-gradient-dark">
        <EducationExperience
          entries={educationEntries}
          componentTitle="¿Por qué elegirnos?"
          titleOptions={{
            text: "Discreción, Variedad y Satisfacción Garantizada",
            color: "text-primary",
            size: "text-size-5 sm:text-size-7",
          }}
          blockOptions={{ gap: "gap-6", bgColor: "bg-transparent" }}
          accordionOptions={{
            bgColor: "bg-light",
            borderColor: "border border-gray-300",
            contentBgColor: "bg-gradient-secondary",
          }}
          textOptions={{
            titleColor: "text-primary",
            titleSize: "text-size-2 sm:text-3",
            detailColor: "text-light",
            detailSize: "text-size-1 sm:text-2",
          }}
          behaviorOptions={{ useBulletPoints: true, animate: true }}
        />
      </section>

      {/* Servicios */}
      <section id="services" className="bg-gradient-secondary">
        <GalleryWithModal
          items={servicesItems}
          whatsappNumber="593963173403"
          titleOptions={{
            text: "Nuestros Productos",
            color: "text-light",
            size: "text-size-5 sm:text-size-7",
            subtitle:
              "Juguetes, lencería y mucho más. Haz click en cada imagen para ver más detalles.",
          }}
          galleryOptions={{
            bgColor: "bg-transparent",
            itemBg: "bg-light shadow-lg shadow-dark",
            titleColor: "text-light",
            titleSize: "text-size-2 sm:text-3",
          }}
          modalOptions={{
            bgColor: "bg-gradient-secondary",
            titleColor: "text-light",
            titleSize: "text-size-4 sm:text-size-5",
            descriptionColor: "text-light",
            descriptionSize: "text-base sm:text-lg",
            highlightColor: "text-light",
            highlightSize: "text-size-4 sm:text-size-5 ",
            aspectRatio: "4/3",
          }}
          buttonOptions={{
            text: "Quiero saber más",
            type: "btn-rounded",
            size: "text-base sm:text-lg",
            bgColor: "bg-dark shadow-md shadow-light",
            textColor: "text-light",
            hoverColor: "hover:bg-dark hover:text-light",
          }}
        />
      </section>

      {/* Slider de momentos */}
      <section id="galeria" className="bg-gradient-dark">
        <Slider
          slides={slidesData}
          titleOptions={{
            text: "Momentos Erotik",
            color: "text-primary",
            size: "text-size-5 sm:text-size-7",
            weight: "font-semibold",
          }}
          carouselOptions={{
            bgColor: "bg-transparent",
            borderColor: "border border-light",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl",
            imageSize: "w-3/4 sm:w-1/2",
            gap: "gap-6",
          }}
          buttonOptions={{
            bgColor: "bg-dark",
            textColor: "text-light",
            hoverColor: "hover:bg-light hover:text-dark",
            activeBgColor: "bg-primary",
            activeTextColor: "text-light",
          }}
          behaviorOptions={{
            animationSpeed: 1.0,
            loop: true,
            autoplay: true,
            autoplaySpeed: 4000,
            showIndicators: false,
          }}
        />
      </section>

      {/* Información de Pago */}
      <section id="info_pago" className="bg-gradient-subtle">
        <BankInfo
          banks={banksData}
          titleOptions={{
            text: "Formas de Pago",
            color: "text-light",
            size: "text-size-4 sm:text-size-5",
          }}
          layoutOptions={{
            bgColor: "bg-transparent",
            layout: "row",
            iconSize: 100,
            borderColor: "border border-accent",
          }}
          modalOptions={{
            bgColor: "bg-gradient-secondary",
            titleColor: "text-light",
            textColor: "text-light",
            buttonType: "btn-rounded",
            buttonBgColor: "bg-dark shadow-md shadow-primary",
            buttonTextColor: "text-light",
            copyButtonText: "Copiar",
            closeButtonText: "Cerrar",
          }}
        />
      </section>

      {/* Código QR */}
      {/* <section className="bg-gradient-contrast">
        <QRDisplay
          titleOptions={{
            text: "Escanea y contáctanos",
            color: "text-dark",
            size: "text-size-4 sm:text-size-5",
            weight: "font-semibold",
          }}
          qrOptions={{
            image: "/assets/images/qrcode.png",
            size: "w-52 h-52",
            alt: "Código QR para contacto",
            borderColor: "border border-dark",
            borderRadius: "rounded-xl",
            shadow: "shadow-lg shadow-dark",
            bgColor: "bg-gradient-primary",
            gap: "gap-6",
          }}
        />
      </section> */}

      {/* CTA */}
      <section className="bg-gradient-dark">
        <CallToAction
          titleOptions={{
            text: "Explora tu placer sin límites",
            color: "text-light",
            size: "text-3xl sm:text-4xl",
            weight: "font-extrabold",
          }}
          buttonOptions={{
            text: "Escríbenos por WhatsApp",
            phoneNumber: "+593963173403",
            type: "btn-rounded",
            bgColor: "bg-dark shadow-sm shadow-primary",
            textColor: "text-light",
            hoverColor: "hover:bg-dark hover:text-light",
            borderColor: "border border-transparent",
            textSize: "text-lg sm:text-xl",
          }}
          layoutOptions={{
            bgColor: "bg-transparent",
            borderColor: "border-none",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl",
            backgroundImage: "/assets/images/cta-back.jpg",
          }}
        />
      </section>
    </main>
  );
}
