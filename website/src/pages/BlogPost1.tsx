import { Link } from "react-router";
import { Calendar, Clock, ArrowRight, Home, ExternalLink, Share2, Facebook, Twitter, Linkedin } from "lucide-react";

export function BlogPost1() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Link 
              to="/"
              className="flex items-center gap-2 text-emerald-100 hover:text-white transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>الرئيسية</span>
            </Link>
            <span className="text-emerald-200">/</span>
            <Link 
              to="/blog"
              className="flex items-center gap-2 text-emerald-100 hover:text-white transition-colors"
            >
              <span>المدونة</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Article Header */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
          <div className="mb-6">
            <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-bold mb-4">
              تطوير الويب
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              بناء تطبيقات الويب الحديثة باستخدام React و TypeScript
            </h1>
            <div className="flex items-center gap-6 text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-600" />
                <span>27 يناير 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-600" />
                <span>10 دقائق قراءة</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="rounded-2xl overflow-hidden mb-8">
            <img
              src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop"
              alt="React و TypeScript"
              className="w-full h-auto"
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              في عالم تطوير الويب المتسارع، أصبح استخدام React مع TypeScript هو المعيار الذهبي لبناء تطبيقات ويب قوية وقابلة للتوسع. في هذا المقال الشامل، سنستكشف كيف يمكن للمطورين الاستفادة من هذه التقنيات القوية لبناء تطبيقات احترافية.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">ما هو React ولماذا هو مهم؟</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              React هي مكتبة JavaScript تم تطويرها بواسطة فيسبوك (Meta الآن) وأصبحت واحدة من أكثر الأدوات شعبية في تطوير واجهات المستخدم. تعتمد React على مفهوم المكونات (Components) القابلة لإعادة الاستخدام، مما يجعل الكود أكثر تنظيماً وسهولة في الصيانة.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              من خلال استخدام Virtual DOM، تقدم React أداءً عالياً من خلال تحديث فقط الأجزاء المتغيرة من واجهة المستخدم بدلاً من إعادة تحميل الصفحة بالكامل. هذا يجعلها مثالية لبناء تطبيقات تفاعلية وسريعة الاستجابة.
            </p>

            <div className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-2xl p-8 my-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">💡 نصيحة من الخبراء</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-600 font-bold hover:text-green-700 underline">Hoska Dev</a>، نستخدم React و TypeScript في جميع مشاريعنا الحديثة. هذا المزيج يوفر لنا القدرة على بناء تطبيقات قوية مع تقليل الأخطاء البرمجية بشكل كبير.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">لماذا TypeScript؟</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              TypeScript هي لغة برمجة مفتوحة المصدر طورتها مايكروسوفت، وهي في الأساس JavaScript مع إضافة نظام الأنواع (Types). هذا النظام يساعد المطورين على اكتشاف الأخطاء في وقت مبكر أثناء الكتابة، قبل تشغيل الكود.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              عندما تعمل على مشاريع كبيرة، يصبح TypeScript ضرورياً لعدة أسباب:
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>الكشف المبكر عن الأخطاء:</strong> يمنع TypeScript العديد من الأخطاء الشائعة قبل تشغيل البرنامج</li>
              <li><strong>الإكمال التلقائي المتقدم:</strong> توفر بيئات التطوير اقتراحات أفضل عند استخدام TypeScript</li>
              <li><strong>وثائق ذاتية:</strong> الأنواع تعمل كوثائق توضح ما يتوقعه كل دالة أو مكون</li>
              <li><strong>إعادة هيكلة آمنة:</strong> يمكنك تغيير الكود بثقة أكبر</li>
              <li><strong>تحسين العمل الجماعي:</strong> يسهل على الفرق فهم الكود والعمل معاً</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">البدء مع React و TypeScript</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              لبدء مشروع React مع TypeScript، هناك عدة طرق. أبسطها هو استخدام أدوات مثل Vite أو Create React App. في السنوات الأخيرة، أصبح Vite الخيار المفضل نظراً لسرعته الفائقة.
            </p>

            <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 my-8 overflow-x-auto">
              <pre className="text-sm">
                <code>{`# إنشاء مشروع جديد باستخدام Vite
npm create vite@latest my-app -- --template react-ts

# الانتقال إلى المجلد
cd my-app

# تثبيت الحزم
npm install

# تشغيل المشروع
npm run dev`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">مثال عملي: بناء مكون React مع TypeScript</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              دعونا نرى مثالاً بسيطاً لمكون React مكتوب بـ TypeScript. سننشئ مكون بطاقة (Card) يمكن إعادة استخدامه في أي مكان في التطبيق:
            </p>

            <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 my-8 overflow-x-auto">
              <pre className="text-sm">
                <code>{`interface CardProps {
  title: string;
  description: string;
  imageUrl?: string;
  onClick?: () => void;
}

export function Card({ title, description, imageUrl, onClick }: CardProps) {
  return (
    <div 
      className="bg-white rounded-lg shadow-lg p-6 cursor-pointer hover:shadow-xl transition-shadow"
      onClick={onClick}
    >
      {imageUrl && (
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover rounded-lg mb-4" />
      )}
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}`}</code>
              </pre>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              في هذا المثال، نرى كيف يساعد TypeScript في تحديد الأنواع المتوقعة للخصائص (Props). لاحظ استخدام <code className="bg-gray-100 px-2 py-1 rounded text-green-600">interface</code> لتعريف شكل البيانات المتوقعة، مع علامة الاستفهام (?) للإشارة إلى أن بعض الخصائص اختيارية.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">أفضل الممارسات</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              عند العمل مع React و TypeScript، هناك بعض أفضل الممارسات التي يجب اتباعها:
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. استخدم Hooks بشكل صحيح</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              React Hooks مثل useState و useEffect تحتاج إلى تعريف أنواع صحيحة. TypeScript ذكي بما يكفي لاستنتاج الأنواع في معظم الحالات، لكن من الأفضل أن تكون واضحاً عند الحاجة:
            </p>

            <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 my-8 overflow-x-auto">
              <pre className="text-sm">
                <code>{`// TypeScript يستنتج النوع تلقائياً
const [count, setCount] = useState(0);

// تحديد النوع بشكل واضح عند الحاجة
const [user, setUser] = useState<User | null>(null);

// مصفوفة من الكائنات
const [items, setItems] = useState<Item[]>([]);`}</code>
              </pre>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. تنظيم الملفات بشكل منطقي</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-600 font-bold hover:text-green-700 underline">Hoska Dev</a>، نتبع هيكلة واضحة للملفات. نضع الأنواع والواجهات في ملفات منفصلة (types.ts)، والمكونات في مجلد components، والصفحات في مجلد pages. هذا يجعل المشروع أسهل في الصيانة والتطوير.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. استخدم Tailwind CSS للتصميم</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Tailwind CSS هو إطار عمل CSS يتكامل بشكل مثالي مع React و TypeScript. يوفر طريقة سريعة ومرنة لتصميم واجهات المستخدم دون الحاجة لكتابة CSS مخصص. تطبيق Atlas souf الذي تقرأ عنه الآن تم بناؤه باستخدام هذه التقنيات بالضبط!
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">إدارة الحالة (State Management)</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              عندما يكبر تطبيقك، ستحتاج إلى طريقة فعالة لإدارة الحالة (State). هناك عدة خيارات متاحة:
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>Context API:</strong> حل مدمج في React، مناسب للتطبيقات المتوسطة</li>
              <li><strong>Redux Toolkit:</strong> الحل الأكثر شعبية للتطبيقات الكبيرة</li>
              <li><strong>Zustand:</strong> مكتبة خفيفة وسهلة الاستخدام</li>
              <li><strong>Jotai:</strong> نهج ذري لإدارة الحالة</li>
            </ul>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-8 my-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🚀 خدمات Hoska Dev</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                هل تحتاج إلى تطوير تطبيق ويب احترافي؟ <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold hover:text-blue-700 underline">Hoska Dev</a> متخصصة في بناء تطبيقات الويب والموبايل باستخدام أحدث التقنيات. فريقنا من المطورين المحترفين جاهز لتحويل أفكارك إلى واقع.
              </p>
              <div className="flex flex-wrap gap-4 mt-6">
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                >
                  <span>زيارة موقعنا</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.facebook.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white border-2 border-blue-500 text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-all"
                >
                  <Facebook className="w-5 h-5" />
                  <span>تابعنا على فيسبوك</span>
                </a>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الاختبار (Testing)</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              الاختبار جزء أساسي من عملية التطوير الاحترافية. مع TypeScript، تصبح كتابة الاختبارات أسهل وأكثر أماناً. أشهر أدوات الاختبار في عالم React هي:
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>Vitest:</strong> أداة اختبار سريعة جداً ومتوافقة مع Vite</li>
              <li><strong>React Testing Library:</strong> لاختبار المكونات من منظور المستخدم</li>
              <li><strong>Cypress:</strong> للاختبارات الشاملة (E2E Testing)</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الأداء والتحسين</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              لضمان أن تطبيقك يعمل بسلاسة، هناك عدة تقنيات يمكن استخدامها:
            </p>
            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>React.memo:</strong> لمنع إعادة رسم المكونات غير الضرورية</li>
              <li><strong>useMemo و useCallback:</strong> لتخزين القيم والدوال المكلفة</li>
              <li><strong>Lazy Loading:</strong> لتحميل المكونات فقط عند الحاجة</li>
              <li><strong>Code Splitting:</strong> لتقسيم الكود إلى حزم أصغر</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الخلاصة</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              بناء تطبيقات الويب الحديثة باستخدام React و TypeScript هو مهارة أساسية لأي مطور ويب في 2025. هذا المزيج يوفر الأدوات اللازمة لبناء تطبيقات قوية، قابلة للتوسع، وسهلة الصيانة.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              سواء كنت تبني تطبيق صغير أو منصة كبيرة مثل Atlas souf، فإن React و TypeScript سيساعدانك على تحقيق أهدافك. تذكر أن التعلم المستمر هو مفتاح النجاح في عالم البرمجة المتغير باستمرار.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              هل تريد معرفة المزيد عن خدماتنا في تطوير التطبيقات؟ تواصل مع فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-600 font-bold hover:text-green-700 underline">Hoska Dev</a> اليوم ودعنا نساعدك في تحويل فكرتك إلى تطبيق ناجح!
            </p>
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t-2 border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">شارك المقال</h3>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
                <Facebook className="w-5 h-5" />
                <span>فيسبوك</span>
              </button>
              <button className="flex items-center gap-2 bg-sky-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-sky-600 transition-all">
                <Twitter className="w-5 h-5" />
                <span>تويتر</span>
              </button>
              <button className="flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-800 transition-all">
                <Linkedin className="w-5 h-5" />
                <span>لينكدإن</span>
              </button>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 rounded-3xl p-8 md:p-12 text-white text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">هل أعجبك المقال؟</h2>
          <p className="text-xl text-emerald-100 mb-8">
            تابع مدونتنا للحصول على المزيد من المقالات التقنية المفيدة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/blog"
              className="bg-white text-green-600 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all"
            >
              المزيد من المقالات
            </Link>
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-emerald-800 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all border-2 border-white/30"
            >
              زيارة Hoska Dev
            </a>
          </div>
        </div>

        {/* Back to Blog */}
        <div className="text-center">
          <Link 
            to="/blog"
            className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-bold text-lg transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة إلى المدونة</span>
          </Link>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Atlas souf. جميع الحقوق محفوظة
            </p>
            <p className="text-gray-400 text-sm">
              تطوير بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 font-bold">Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
