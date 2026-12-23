export interface StudioConfig {
  name: string;
  shortName: string;
  tagline: string;
  founderName: string;
  founderRole: string;
  cities: string[];
  address: {
    line1: string;
    line2: string;
    country: string;
  };
  email: string;
  phone: string;
  phoneAlt: string;
  whatsapp: string;
  instagram: string;
  instagramHandle: string;
  hours: string;
  formEndpoint: string;
  aboutHeadline: string;
  aboutBio: string[];
  disciplines: string[];
}
