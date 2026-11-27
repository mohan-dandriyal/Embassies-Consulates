
import templateData from "@/data/template.json";

const data = templateData.categories.WedBliss.sections;


export const HeaderData = data.Header.variants.WedBlissHeader2;
const hero = data.Hero.variants.WedBlissHero2;
export const HeroData = {
    ...hero,
    tagline: hero.subtitle,
    title: hero.title1,
    highlightTitle: hero.title2,
    backgroundImage: hero.image1,
};

const about = data.AboutUs.variants.WedBlissAboutUs2;
export const AboutData = { ...about, title: about.title1, description: about.description1, image: about.imageMain };

const services = data.Services.variants.WedBlissServices2;
export const ServicesData = { ...services, title: services.title1, items: services.services };
const embassies = data.Embassies.variants.WedBlissEmbassies2;

function toCoordinates([latitude, longitude]: number[]): [number, number] {
    return [latitude, longitude];
}

export const EmbassiesData = {
    ...embassies,
    map: {
        ...embassies.map,
        center: toCoordinates([
            embassies.map.location.latitude,
            embassies.map.location.longitude,
        ]),
    },
    items: embassies.items.map((mission) => ({
        ...mission,
        coordinates: toCoordinates(mission.coordinates),
    })),
};

export type EmbassyItem = (typeof EmbassiesData.items)[number];

const whatWeDo = data.WhatWeDo.variants.WedBlissWhatWeDo2;
export const WhatWeDoData = { ...whatWeDo, title: whatWeDo.title1, items: whatWeDo.features };

const testimonials = data.Testimonials.variants.WedBlissTestimonials2;
export const TestimonialsData = {
    ...testimonials,
    title: testimonials.title1,
    items: testimonials.testimonials.map((item) => ({
        id: item.id,
        name: item.name,
        designation: item.location,
        description: item.quote,
        image: item.avatar,
    })),
};

const faq = data.Faq.variants.WedBlissFaq2;
export const FaqData = { ...faq, title: faq.title1, items: faq.faqs };

const contact = data.Contact.variants.WedBlissContact2;
export const ContactData = { ...contact, title: contact.title1 };

const footer = templateData.common.Footer;
export const FooterDate = {
    ...footer,
    logo: footer.logoImage,
    copyright: footer.copyrightText,
    contact: footer.contactInfo,
    socialLinks: footer.socialLinks.map((link) => ({ ...link, href: link.url })),
    quickLinks: {
        title: footer.quickLinksTitle,
        items: footer.quickLinks.map(({ label, url }) => ({ label, href: url })),
    },
    services: {
        title: footer.servicesTitle,
        items: footer.servicesLinks.map(({ label, url }) => ({ label, href: url })),
    },
};
export type FooterDate = typeof FooterDate;




export type HeaderType = typeof HeaderData;
export type HeroType = typeof HeroData;
export type AboutType = typeof AboutData;
export type ServicesType = typeof ServicesData;
export type EmbassiesType = typeof EmbassiesData;
export type WhatWeDoType = typeof WhatWeDoData;
export type TestimonialsType = typeof TestimonialsData;
export type FaqType = typeof FaqData;
export type ContactType = typeof ContactData;
