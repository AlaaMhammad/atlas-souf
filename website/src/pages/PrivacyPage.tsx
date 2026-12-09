import { useNavigate } from "react-router";
import { Shield, ChevronRight, Lock } from "lucide-react";

export function PrivacyPage() {
  const navigate = useNavigate();

  const sections = [
    {
      title: "1. المعلومات التي نجمعها",
      content: "نجمع المعلومات التي تقدمها عند التسجيل في التطبيق، بما في ذلك: الاسم، البريد الإلكتروني، رقم الهاتف، والعنوان. كما نجمع معلومات عن استخدامك للتطبيق مثل الحجوزات والخدمات المطلوبة."
    },
    {
      title: "2. كيف نستخدم معلوماتك",
      content: "نستخدم معلوماتك لتوفير وتحسين خدماتنا، معالجة الحجوزات، التواصل معك بشأن طلباتك، وإرسال إشعارات مهمة. كما نستخدمها لتحليل استخدام التطبيق وتحسين تجربة المستخدم."
    },
    {
      title: "3. مشاركة المعلومات",
      content: "نشارك معلوماتك مع الحرفيين المعتمدين فقط لإتمام الخدمة المطلوبة. لن نبيع أو نشارك معلوماتك الشخصية مع أطراف ثالثة لأغراض تسويقية دون موافقتك الصريحة."
    },
    {
      title: "4. أمن البيانات",
      content: "نستخدم تدابير أمنية متقدمة لحماية بياناتك من الوصول غير المصرح به أو التعديل أو الإفشاء. جميع البيانات الحساسة يتم تشفيرها أثناء النقل والتخزين."
    },
    {
      title: "5. الاحتفاظ بالبيانات",
      content: "نحتفظ ببياناتك الشخصية طالما كان حسابك نشطاً أو حسب الحاجة لتوفير الخدمات. يمكنك طلب حذف حسابك وبياناتك في أي وقت من خلال إعدادات التطبيق."
    },
    {
      title: "6. حقوقك",
      content: "لديك الحق في الوصول إلى بياناتك الشخصية وتصحيحها أو حذفها. يمكنك أيضاً الاعتراض على معالجة بياناتك أو طلب نقلها إلى خدمة أخرى. للممارسة أي من هذه الحقوق، يرجى التواصل معنا."
    },
    {
      title: "7. ملفات تعريف الارتباط",
      content: "نستخدم ملفات تعريف الارتباط (Cookies) لتحسين تجربتك في التطبيق وتذكر تفضيلاتك. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك."
    },
    {
      title: "8. خصوصية الأطفال",
      content: "خدماتنا غير موجهة للأطفال دون سن 18 عاماً. لا نجمع عن عمد معلومات شخصية من الأطفال. إذا علمنا أننا جمعنا معلومات من طفل، سنتخذ خطوات لحذفها."
    },
    {
      title: "9. التغييرات على السياسة",
      content: "قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال إشعار في التطبيق."
    },
    {
      title: "10. اتصل بنا",
      content: "إذا كان لديك أي أسئلة أو مخاوف بشأن سياسة الخصوصية هذه، يرجى التواصل معنا عبر: privacy@atlassouf.shop أو الاتصال على 800-ATLAS (28527)."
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
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1">سياسة الخصوصية</h1>
              <p className="text-emerald-100 text-sm">كيف نحمي بياناتك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <Lock className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700 leading-relaxed">
              نحن في Atlas souf ملتزمون بحماية خصوصيتك وأمن بياناتك الشخصية. هذه السياسة توضح كيف نجمع ونستخدم ونحمي معلوماتك.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-5"
            >
              <h3 className="font-bold text-gray-900 mb-3 text-lg">
                {section.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-5 text-center">
          <p className="text-sm text-gray-600 mb-2">
            آخر تحديث: 25 يناير 2026
          </p>
          <p className="text-xs text-gray-500">
            © 2026 Atlas souf. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </div>
  );
}
