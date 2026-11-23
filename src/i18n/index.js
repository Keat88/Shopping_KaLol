import { en } from "./translations/en";
import { km } from "./translations/km";
import { localizedDescriptions, localizedTestimonials } from "./localizedData";

export const translations = { en, km };
export const DEFAULT_LANGUAGE = "en";
export const LANGUAGES = [
  { code: "en", labelKey: "navbar.english", shortKey: "navbar.englishShort" },
  { code: "km", labelKey: "navbar.khmer", shortKey: "navbar.khmerShort" },
];

const badgeKeys = {
  "Best Seller": "badge.bestSeller",
  New: "badge.new",
  Sale: "badge.sale",
  Trending: "badge.trending",
  Popular: "badge.popular",
  Deal: "badge.deal",
  Hot: "badge.hot",
  "Kids Pick": "badge.kidsPick",
  Tech: "badge.tech",
  Style: "badge.style",
  Comfort: "badge.comfort",
};

const specLabelKeys = { Material: "product.spec.material", Fit: "product.spec.fit", Care: "product.spec.care" };

const specValueKeys = {
  "Linen blend": "specValue.linenBlend",
  Viscose: "specValue.viscose",
  "Vegan leather": "specValue.veganLeather",
  Cotton: "specValue.cotton",
  "Cotton jersey": "specValue.cottonJersey",
  Acetate: "specValue.acetate",
  "Cotton blend": "specValue.cottonBlend",
  "Matte plastic": "specValue.mattePlastic",
  Aluminum: "specValue.aluminum",
  Fleece: "specValue.fleece",
  Relaxed: "specValue.relaxed",
  Regular: "specValue.regular",
  Slim: "specValue.slim",
  "One size": "specValue.oneSize",
  "In-ear": "specValue.inEar",
  Adjustable: "specValue.adjustable",
  "Adjustable strap": "specValue.adjustableStrap",
  "Machine wash cold": "specValue.machineWashCold",
  "Hand wash": "specValue.handWash",
  "Wipe clean": "specValue.wipeClean",
  "Use case": "specValue.useCase",
  "Keep dry": "specValue.keepDry",
  "Machine wash": "specValue.machineWash",
};

const testimonialRoleKeys = {
  "Verified Buyer": "testimonial.role.buyer",
  "Frequent Shopper": "testimonial.role.shopper",
  "Style Enthusiast": "testimonial.role.enthusiast",
};

export function translate(language, key, values) {
  const dictionary = translations[language] || en;
  let result = dictionary[key] ?? en[key] ?? key;
  if (values) {
    Object.entries(values).forEach(([name, value]) => {
      result = result.replaceAll(`{${name}}`, String(value));
    });
  }
  return result;
}

export const badgeKey = (badge) => badgeKeys[badge];
export const categoryKey = (slug) => (en[`category.${slug}`] ? `category.${slug}` : null);
export const specLabelKey = (label) => specLabelKeys[label];
export const specValueKey = (value) => specValueKeys[value];
export const testimonialRoleKey = (role) => testimonialRoleKeys[role];

export function localizedDescription(product, language) {
  return language === "km" ? localizedDescriptions[product.id] || product.description : product.description;
}

export function localizedTestimonial(testimonial, language) {
  return {
    ...testimonial,
    text: language === "km" ? localizedTestimonials[testimonial.id] || testimonial.text : testimonial.text,
    role: language === "km" && testimonialRoleKeys[testimonial.role]
      ? translate("km", testimonialRoleKeys[testimonial.role])
      : testimonial.role,
  };
}
