import {
  Scissors,
  Sparkles,
  Brush,
  Eye,
  Palette,
  Wind,
  Crown,
} from "lucide-react";

export const SALON = {
  name: "Stúdio Alan Nicolau",
  tagline: "hairstyle e makeup",
  phone: "(35) 99922-2463",
  phoneRaw: "5535999222463",
  whatsappMessage:
    "Olá! Gostaria de agendar um horário no Stúdio Alan Nicolau.",
  address: "Rua Eng. Célso Goulart Viléla, 97",
  city: "Pouso Alegre - MG",
  instagram: "studioalannicolau",
  instagramUrl:
    "https://www.instagram.com/studioalannicolau?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  facebook: "Alannicolau",
  facebookUrl: "https://facebook.com/Alannicolau",
  hours: "Atendimento com horário agendado • Abre às 09:00",
  rating: "4,9",
  reviews: "+280",
};

// Direct WhatsApp link shared by the salon (bio link)
export const WA_URL =
  "https://api.whatsapp.com/message/HA4G5ZO5FAIOB1?autoload=1&app_absent=0&utm_source=site";

export const waLink = () => WA_URL;

export const SERVICES = [
  {
    icon: Scissors,
    title: "Corte de Cabelo",
    desc: "Cortes modernos e personalizados que valorizam seu estilo e formato de rosto.",
  },
  {
    icon: Sparkles,
    title: "Penteados",
    desc: "Produções impecáveis para eventos, festas ou momentos especiais.",
  },
  {
    icon: Brush,
    title: "Maquiagem Profissional",
    desc: "Realce sua beleza com técnicas que valorizam seus traços com elegância.",
  },
  {
    icon: Eye,
    title: "Design de Sobrancelhas",
    desc: "Sobrancelhas desenhadas com precisão para harmonizar seu rosto.",
  },
  {
    icon: Palette,
    title: "Coloração & Mechas",
    desc: "Loiros iluminados, morenas iluminadas e ruivas marcantes com cor saudável.",
  },
  {
    icon: Wind,
    title: "Apliques de Cabelo",
    desc: "Mais volume, comprimento e transformação com naturalidade.",
  },
  {
    icon: Crown,
    title: "Serviços para Noivas",
    desc: "Produção completa para o seu grande dia, com atenção a cada detalhe.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Me senti renovada! Atendimento maravilhoso e resultado impecável. Saí do estúdio radiante.",
    name: "Beatriz M.",
    service: "Maquiagem & Cabelo",
  },
  {
    quote:
      "Profissional extremamente dedicado. O ambiente te faz se sentir incrível do começo ao fim.",
    name: "Letícia R.",
    service: "Corte & Finalização",
  },
  {
    quote:
      "Especialista em ruivas! Fiquei apaixonada pelo resultado. Cor vibrante e cabelo saudável.",
    name: "Amanda S.",
    service: "Coloração",
  },
];

// Real client transformations from the studio
export const GALLERY = [
  {
    src: "https://customer-assets.emergentagent.com/job_alan-nicolau-salon/artifacts/kjxdr1p0_Um%20cabelo%20iluminado%20pra%20essa%20maravilhosa%20%21%20%40palomabianque%20%281%29.jpg",
    alt: "Loiro iluminado com ondas naturais",
    span: "tall",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_alan-nicolau-salon/artifacts/69oaxi03_Um%20cabelo%20iluminado%20pra%20essa%20maravilhosa%20%21%20%40palomabianque.jpg",
    alt: "Loiro sofisticado com acabamento liso",
    span: "short",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_alan-nicolau-salon/artifacts/v55gzc2g_Enrolando%20ou%20liso%20%20Qual%20vcs%20preferem%20.jpg",
    alt: "Morena iluminada com ondas marcadas",
    span: "short",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_alan-nicolau-salon/artifacts/fr9bd3tf_Enrolando%20ou%20liso%20%20Qual%20vcs%20preferem%20%20%281%29.jpg",
    alt: "Morena iluminada com cachos volumosos",
    span: "tall",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_alan-nicolau-salon/artifacts/lzc1mseu_Olha%20s%C3%B3%20esse%20cabelo%20Brasil%20%21%20Apaixonado%20por%20esse%20resultado%20%21Pra%20%40anapaulaaraboni%20%281%29.jpg",
    alt: "Mechas iluminadas com ondas suaves",
    span: "short",
  },
];
