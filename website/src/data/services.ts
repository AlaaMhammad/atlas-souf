export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerHour: number;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "welding",
    title: "أعمال الحدادة العامة",
    description: "تصليح وتركيب الأبواب، الشبابيك، الدرابزين وجميع أعمال الحديد",
    icon: "Wrench",
    basePrice: 100,
    pricePerHour: 80,
    image: "welding metalwork",
    features: [
      "تركيب وصيانة الأبواب الحديدية",
      "صناعة وتركيب الشبابيك",
      "تركيب الدرابزين والسلالم",
      "لحام وإصلاح جميع الأعمال الحديدية",
    ],
  },
  {
    id: "carpentry",
    title: "أعمال النجارة العامة",
    description: "تصنيع وتركيب الأثاث الخشبي، الأبواب، والديكورات الخشبية",
    icon: "Hammer",
    basePrice: 120,
    pricePerHour: 90,
    image: "carpenter woodwork",
    features: [
      "تصنيع الأثاث حسب الطلب",
      "تركيب الأبواب الخشبية",
      "صناعة الديكورات الخشبية",
      "صيانة وترميم الأثاث القديم",
    ],
  },
  {
    id: "gates",
    title: "أبواب ودرابزين",
    description: "تصنيع وتركيب البوابات الحديدية والدرابزين بتصاميم عصرية",
    icon: "DoorOpen",
    basePrice: 150,
    pricePerHour: 100,
    image: "metal gates iron door",
    features: [
      "تصميم بوابات حديثة وكلاسيكية",
      "تركيب درابزين السلالم والشرفات",
      "أعمال الليزر والزخرفة",
      "ضمان على جميع الأعمال",
    ],
  },
  {
    id: "furniture",
    title: "صناعة الأثاث المخصص",
    description: "تصميم وتصنيع أثاث خشبي فاخر حسب مواصفاتك الخاصة",
    icon: "Sofa",
    basePrice: 200,
    pricePerHour: 120,
    image: "custom furniture wooden",
    features: [
      "تصميم حسب المساحة والذوق",
      "خامات عالية الجودة",
      "تشطيبات فاخرة ودهانات",
      "توصيل وتركيب مجاني",
    ],
  },
  {
    id: "emergency",
    title: "خدمة الطوارئ السريعة",
    description: "حدادة ونجارة فورية لإصلاح الأعطال الطارئة",
    icon: "Zap",
    basePrice: 80,
    pricePerHour: 150,
    image: "emergency repair",
    features: [
      "استجابة فورية خلال ساعة",
      "متوفر 24/7 طوال الأسبوع",
      "إصلاح سريع للأعطال",
      "خدمة مثالية للطوارئ",
    ],
  },
];
