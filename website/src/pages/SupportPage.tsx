import { useNavigate } from "react-router";
import { Phone, Mail, MessageCircle, ChevronRight, HelpCircle, Hammer } from "lucide-react";

export function SupportPage() {
  const navigate = useNavigate();

  const faqs = [
    {
      q: "كيف أحجز خدمة حداد أو نجار؟",
      a: "يمكنك حجز الخدمة من خلال الضغط على زر \"حجز\" في الشريط السفلي، ثم اختيار نوع الخدمة المناسبة وملء التفاصيل المطلوبة مثل التاريخ والمدة والعنوان."
    },
    {
      q: "ما هي أنواع الخدمات المتوفرة؟",
      a: "نوفر 5 أنواع من الخدمات: أعمال الحدادة العامة، أعمال النجارة العامة، تركيب الأبواب والدرابزين، صناعة الأثاث المخصص، وخدمة الطوارئ السريعة على مدار 24 ساعة."
    },
    {
      q: "هل يمكنني إلغاء الحجز؟",
      a: "نعم، يمكنك إلغاء الحجز قبل 24 ساعة من موعد الخدمة دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة."
    },
    {
      q: "ما هي طرق الدفع المتاحة؟",
      a: "حالياً نوفر الدفع النقدي عند بدء الخدمة. السعر النهائي يشمل الأدوات والمواد الأساسية وضريبة القيمة المضافة 15%."
    },
    {
      q: "كم تستغرق الخدمة؟",
      a: "مدة الخدمة تعتمد على نوع العمل المطلوب. يمكنك اختيار المدة عند الحجز (4، 8، 12، أو 24 ساعة)، وسيتم تحديد السعر بناءً على ذلك."
    },
    {
      q: "هل السعر يشمل المواد والأدوات؟",
      a: "السعر الأساسي يشمل الأدوات والمواد البسيطة. المواد الخاصة أو الكبيرة يتم الاتفاق عليها بشكل منفصل مع الحرفي."
    },
    {
      q: "هل الحرفيون معتمدون؟",
      a: "نعم، جميع الحدادين والنجارين لدينا معتمدون ولديهم خبرة واسعة في المجال. كما أنهم مؤمنون ضد الحوادث ويلتزمون بمعايير الجودة والسلامة."
    },
    {
      q: "هل يمكن طلب خدمة طارئة؟",
      a: "نعم، نوفر خدمة الطوارئ السريعة على مدار الساعة لحالات الطوارئ مثل إصلاح الأبواب المكسورة أو الأقفال العالقة."
    }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: "اتصل بنا",
      description: "800-ATLAS (28527)",
      color: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      description: "support@atlassouf.shop",
      color: "bg-emerald-50",
      iconColor: "text-emerald-600"
    },
    {
      icon: MessageCircle,
      title: "الدردشة المباشرة",
      description: "متاح 24/7",
      color: "bg-teal-50",
      iconColor: "text-teal-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/profile")}
            className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1">المساعدة والدعم</h1>
              <p className="text-emerald-100 text-sm">نحن هنا لمساعدتك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 -mt-6 mb-6">
        <div className="grid gap-3">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${method.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{method.title}</h3>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FAQs */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="flex items-center gap-2 mb-4">
          <Hammer className="w-6 h-6 text-green-600" />
          <h2 className="text-xl font-bold text-gray-900">الأسئلة الشائعة</h2>
        </div>
        
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-4"
            >
              <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        {/* App Info */}
        <div className="mt-8 bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-2xl p-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl flex items-center justify-center mx-auto mb-3 shadow-lg">
            <span className="text-3xl">🔨</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">Atlas souf</h3>
          <p className="text-gray-600 mb-2">حداد / نجار عند الطلب</p>
          <p className="text-xs text-gray-500">الإصدار 1.0.0</p>
        </div>
      </div>
    </div>
  );
}
