import { Booking } from "./booking";

// Create demo bookings for the demo account
export const createDemoBookings = (userId: string): Booking[] => {
  const today = new Date();
  const bookings: Booking[] = [
    {
      id: "BK1001",
      serviceId: "welding",
      serviceTitle: "أعمال الحدادة العامة",
      userId: userId,
      date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days from now
      duration: 4,
      address: "الرياض، حي النخيل، شارع الملك عبدالعزيز، مبنى رقم 123",
      notes: "تركيب باب حديدي رئيسي مع دهان",
      totalPrice: 420,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1002",
      serviceId: "carpentry",
      serviceTitle: "أعمال النجارة العامة",
      userId: userId,
      date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days from now
      duration: 8,
      address: "جدة، حي الروضة، فيلا رقم 45",
      notes: "تصنيع مكتبة خشبية كاملة للصالة",
      totalPrice: 840,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1003",
      serviceId: "gates",
      serviceTitle: "أبواب ودرابزين",
      userId: userId,
      date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days ago
      duration: 12,
      address: "الدمام، شارع الأمير محمد، فيلا الخليج",
      notes: "تم التركيب بنجاح - عمل ممتاز",
      totalPrice: 1350,
      status: "completed",
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1004",
      serviceId: "furniture",
      serviceTitle: "صناعة الأثاث المخصص",
      userId: userId,
      date: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // tomorrow
      duration: 10,
      address: "الرياض، حي الياسمين، شقة رقم 401",
      notes: "غرفة نوم كاملة بتصميم عصري",
      totalPrice: 1400,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1005",
      serviceId: "emergency",
      serviceTitle: "خدمة الطوارئ السريعة",
      userId: userId,
      date: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days ago
      duration: 2,
      address: "مكة المكرمة، حي العزيزية، شارع إبراهيم الخليل",
      notes: "إصلاح باب معطل - خدمة سريعة",
      totalPrice: 380,
      status: "completed",
      createdAt: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1006",
      serviceId: "welding",
      serviceTitle: "أعمال الحدادة العامة",
      userId: userId,
      date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 6,
      address: "المدينة المنورة، حي السلام، شارع الملك فهد",
      notes: "تركيب شبابيك حديدية للمنزل",
      totalPrice: 580,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1007",
      serviceId: "carpentry",
      serviceTitle: "أعمال النجارة العامة",
      userId: userId,
      date: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 5,
      address: "الخبر، كورنيش الخبر، برج البحر - شقة 12",
      notes: "صناعة أبواب خشبية داخلية",
      totalPrice: 570,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1008",
      serviceId: "gates",
      serviceTitle: "أبواب ودرابزين",
      userId: userId,
      date: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 8,
      address: "الرياض، شارع العليا، فيلا المروج",
      notes: "درابزين سلالم مع زخرفة ليزر",
      totalPrice: 950,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1009",
      serviceId: "furniture",
      serviceTitle: "صناعة الأثاث المخصص",
      userId: userId,
      date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 12,
      address: "جدة، حي الشاطئ، قصر الورود",
      notes: "مطبخ كامل بتصميم إيطالي - عمل رائع",
      totalPrice: 1640,
      status: "completed",
      createdAt: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1010",
      serviceId: "emergency",
      serviceTitle: "خدمة الطوارئ السريعة",
      userId: userId,
      date: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 3,
      address: "أبها، حي المنسك، شارع الجامعة",
      notes: "إصلاح درابزين معطل",
      totalPrice: 530,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    },
    {
      id: "BK1011",
      serviceId: "welding",
      serviceTitle: "أعمال الحدادة العامة",
      userId: userId,
      date: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 4,
      address: "الطائف، حي شهار، طريق الملك فيصل",
      notes: "",
      totalPrice: 420,
      status: "completed",
      createdAt: new Date(today.getTime() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1012",
      serviceId: "carpentry",
      serviceTitle: "أعمال النجارة العامة",
      userId: userId,
      date: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      duration: 7,
      address: "الرياض، حي السفارات، مبنى رقم 88",
      notes: "ديكور خشبي للمكتب - احترافية عالية",
      totalPrice: 750,
      status: "completed",
      createdAt: new Date(today.getTime() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return bookings;
};

export const initializeDemoData = (userId: string): void => {
  // Always create fresh demo bookings for demo account
  if (userId === "demo@atlassouf.shop") {
    const demoBookings = createDemoBookings(userId);
    localStorage.setItem("bookings", JSON.stringify(demoBookings));
  } else {
    // For new users, check if bookings exist
    const existingBookings = localStorage.getItem("bookings");
    if (!existingBookings || existingBookings === "[]") {
      const demoBookings = createDemoBookings(userId);
      localStorage.setItem("bookings", JSON.stringify(demoBookings));
    }
  }
};
