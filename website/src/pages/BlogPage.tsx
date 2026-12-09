import { Link } from "react-router";
import { Calendar, Clock, ArrowLeft, Home } from "lucide-react";

export function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "بناء تطبيقات الويب الحديثة باستخدام React و TypeScript",
      excerpt: "دليل شامل لتطوير تطبيقات ويب احترافية باستخدام أحدث التقنيات في عالم البرمجة. تعرّف على كيفية استخدام React وTypeScript لبناء تطبيقات قوية وقابلة للتوسع.",
      date: "27 يناير 2025",
      readTime: "10 دقائق",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop",
      category: "تطوير الويب"
    },
    {
      id: 2,
      title: "تصميم واجهات المستخدم: من الفكرة إلى التطبيق",
      excerpt: "استكشف عملية تصميم وتطوير واجهات مستخدم جذابة وسهلة الاستخدام. تعلم أفضل الممارسات في تصميم UI/UX وكيفية تحويل التصاميم إلى كود برمجي.",
      date: "25 يناير 2025",
      readTime: "12 دقيقة",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&h=500&fit=crop",
      category: "تصميم UI/UX"
    },
    {
      id: 3,
      title: "أتمتة سير العمل: تحسين الإنتاجية في تطوير البرمجيات",
      excerpt: "اكتشف كيف يمكن لأدوات الأتمتة أن تحدث ثورة في طريقة عملك كمطور. من CI/CD إلى أدوات الاختبار الآلي، تعرف على كل ما تحتاجه لتحسين إنتاجيتك.",
      date: "22 يناير 2025",
      readTime: "15 دقيقة",
      image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=500&fit=crop",
      category: "أتمتة وإنتاجية"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-emerald-100 hover:text-white mb-6 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>العودة للرئيسية</span>
          </Link>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">📝</span>
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">مدونة التقنية</h1>
              <p className="text-emerald-100 text-lg">مقالات ونصائح في عالم البرمجة والتطوير</p>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-lg text-xs font-bold">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-3 leading-tight hover:text-green-600 transition-colors">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-green-600 font-bold text-sm">اقرأ المزيد</span>
                    <ArrowLeft className="w-5 h-5 text-green-600 transform rotate-180" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* About Section */}
        <div className="mt-16 bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-3xl p-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">عن المدونة</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              مدونة تقنية متخصصة في مشاركة المعرفة والخبرات في عالم تطوير البرمجيات والتطبيقات. 
              نقدم محتوى عربي عالي الجودة لمساعدة المطورين على تحسين مهاراتهم ومواكبة أحدث التقنيات.
            </p>
            <div className="flex justify-center">
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                زر موقع Hoska Dev
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
