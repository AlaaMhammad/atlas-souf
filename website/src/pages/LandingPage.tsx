import { Link } from "react-router";
import { 
  Hammer, 
  Wrench, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle,
  Clock,
  Shield,
  Award,
  Users,
  TrendingUp,
  Smartphone,
  Download,
  ArrowLeft,
  Menu,
  X,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const testimonials = [
    {
      name: "أحمد الغامدي",
      role: "صاحب فيلا",
      rating: 5,
      text: "خدمة ممتازة وسريعة! تم إصلاح باب الحديد في نفس اليوم. الحداد كان محترف جداً والأسعار معقولة.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    },
    {
      name: "فاطمة العتيبي",
      role: "صاحبة محل تجاري",
      rating: 5,
      text: "صنعوا لي أثاث مخصص لمحلي التجاري بجودة عالية. التصميم رائع والتنفيذ احترافي. أنصح بهم بشدة!",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    },
    {
      name: "محمد السليمان",
      role: "مهندس معماري",
      rating: 5,
      text: "تعاونت معهم في عدة مشاريع. دائماً يلتزمون بالمواعيد والجودة ممتازة. فريق عمل محترف.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
    },
    {
      name: "نورة الدوسري",
      role: "ربة منزل",
      rating: 5,
      text: "خدمة الطوارئ رائعة! اتصلت بهم في وقت متأخر وجاء الحداد خلال ساعة. حل المشكلة بسرعة واحترافية.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
    }
  ];
  
  const stats = [
    { icon: Users, value: "5000+", label: "عميل راضٍ" },
    { icon: CheckCircle, value: "10000+", label: "مشروع مكتمل" },
    { icon: Award, value: "15+", label: "سنة خبرة" },
    { icon: Star, value: "4.9", label: "تقييم العملاء" }
  ];
  
  const features = [
    {
      icon: Clock,
      title: "خدمة سريعة",
      description: "نصل إليك في أسرع وقت ممكن مع خدمة طوارئ متاحة 24/7"
    },
    {
      icon: Shield,
      title: "جودة مضمونة",
      description: "نستخدم أفضل المواد ونضمن جودة العمل بنسبة 100%"
    },
    {
      icon: Award,
      title: "حرفيون محترفون",
      description: "فريق من الحرفيين المهرة مع سنوات من الخبرة"
    },
    {
      icon: TrendingUp,
      title: "أسعار تنافسية",
      description: "أفضل الأسعار في السوق مع شفافية كاملة"
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🔨</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Atlas souf</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                الرئيسية
              </a>
              <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                المميزات
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                آراء العملاء
              </a>
              <Link to="/blog" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                المدونة
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
                تواصل معنا
              </Link>
              <Link 
                to="/login"
                className="bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white px-6 py-2 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                تسجيل الدخول
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-900" />
              ) : (
                <Menu className="w-6 h-6 text-gray-900" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#home" className="block text-gray-700 hover:text-green-600 py-2 font-medium">
                الرئيسية
              </a>
              <a href="#features" className="block text-gray-700 hover:text-green-600 py-2 font-medium">
                المميزات
              </a>
              <a href="#testimonials" className="block text-gray-700 hover:text-green-600 py-2 font-medium">
                آراء العملاء
              </a>
              <Link to="/blog" className="block text-gray-700 hover:text-green-600 py-2 font-medium">
                المدونة
              </Link>
              <Link to="/contact" className="block text-gray-700 hover:text-green-600 py-2 font-medium">
                تواصل معنا
              </Link>
              <Link 
                to="/login"
                className="block bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white px-6 py-3 rounded-xl font-bold text-center"
              >
                تسجيل الدخول
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6">
                <Hammer className="w-4 h-4" />
                <span className="text-sm font-medium">خدمات الحدادة والنجارة عند الطلب</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                حداد ونجار
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">
                  في خدمتك
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احصل على أفضل خدمات الحدادة والنجارة بضغطة زر واحدة. حرفيون محترفون، أسعار تنافسية، وخدمة سريعة في جميع أنحاء المدينة.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href="#download"
                  className="bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Download className="w-6 h-6" />
                  حمّل التطبيق الآن
                </a>
                <a 
                  href="#features"
                  className="bg-white border-2 border-green-600 text-green-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-50 transition-all flex items-center justify-center gap-2"
                >
                  اكتشف المزيد
                  <ArrowLeft className="w-5 h-5" />
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl font-bold text-green-600">5000+</p>
                  <p className="text-sm text-gray-600">عميل راضٍ</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-600">10K+</p>
                  <p className="text-sm text-gray-600">مشروع</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-600">4.9★</p>
                  <p className="text-sm text-gray-600">تقييم</p>
                </div>
              </div>
            </div>

            {/* Right Content - App Preview */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1745448797901-2a4c9d9af1c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFja3NtaXRoJTIwbWV0YWx3b3JrZXIlMjB3ZWxkaW5nJTIwd29ya3Nob3B8ZW58MXx8fHwxNzY5NDk5NjI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="حداد يعمل"
                  className="rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">حجز مكتمل!</p>
                      <p className="text-sm text-gray-600">أعمال الحدادة</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Background Elements */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-green-200 rounded-full filter blur-3xl opacity-30 -z-0" />
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-200 rounded-full filter blur-3xl opacity-30 -z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              لماذا تختار Atlas souf؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم أفضل خدمات الحدادة والنجارة مع التزام كامل بالجودة والاحترافية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 hover:shadow-xl transition-all transform hover:scale-105 border-2 border-green-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      <Icon className="w-8 h-8" />
                    </div>
                  </div>
                  <p className="text-5xl font-bold mb-2">{stat.value}</p>
                  <p className="text-emerald-100 text-lg">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              ماذا يقول عملاؤنا؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              آراء حقيقية من عملاء راضين عن خدماتنا
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {testimonial.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8 items-center p-12">
              <div className="text-white">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  حمّل التطبيق الآن!
                </h2>
                <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
                  احصل على خدمات الحدادة والنجارة بضغطة زر واحدة. متاح الآن على جميع المنصات.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-3">
                    <Smartphone className="w-6 h-6" />
                    <div className="text-right">
                      <p className="text-xs text-gray-500">قريباً على</p>
                      <p className="text-sm font-bold">Google Play</p>
                    </div>
                  </button>
                  
                  <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-3">
                    <Smartphone className="w-6 h-6" />
                    <div className="text-right">
                      <p className="text-xs text-gray-500">قريباً على</p>
                      <p className="text-sm font-bold">App Store</p>
                    </div>
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex -space-x-4">
                    {testimonials.slice(0, 4).map((t, i) => (
                      <ImageWithFallback
                        key={i}
                        src={t.image}
                        alt={t.name}
                        className="w-10 h-10 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </div>
                  <div>
                    <p className="font-bold">أكثر من 5000 مستخدم</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm text-emerald-100">تقييم 4.9 من 5</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden md:flex justify-center">
                <div className="relative">
                  <div className="w-64 h-auto bg-white rounded-3xl shadow-2xl p-4">
                    <img
                      src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=600&fit=crop"
                      alt="App Screenshot"
                      className="w-full h-auto rounded-2xl"
                    />
                  </div>
                  <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full" />
                  <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-white/20 backdrop-blur-sm rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl">🔨</span>
                </div>
                <span className="text-xl font-bold">Atlas souf</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                منصة رائدة لخدمات الحدادة والنجارة عند الطلب في المملكة العربية السعودية
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
              <div className="space-y-2">
                <a href="#home" className="block text-gray-400 hover:text-green-400 transition-colors">
                  الرئيسية
                </a>
                <a href="#features" className="block text-gray-400 hover:text-green-400 transition-colors">
                  المميزات
                </a>
                <Link to="/blog" className="block text-gray-400 hover:text-green-400 transition-colors">
                  المدونة
                </Link>
                <Link to="/contact" className="block text-gray-400 hover:text-green-400 transition-colors">
                  تواصل معنا
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-4">تواصل معنا</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-green-400" />
                  <span className="text-gray-400">+966 50 123 4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-green-400" />
                  <span className="text-gray-400">info@atlassouf.shop</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-green-400" />
                  <span className="text-gray-400">الرياض، المملكة العربية السعودية</span>
                </div>
              </div>
            </div>

            {/* Developed By */}
            <div>
              <h3 className="font-bold text-lg mb-4">تطوير</h3>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-6 py-3 rounded-xl font-bold text-center transition-all transform hover:scale-105 shadow-lg mb-4"
              >
                Hoska Dev
              </a>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                شركة متخصصة في تطوير التطبيقات والمواقع الإلكترونية
              </p>
              <div className="flex gap-3">
                <a 
                  href="https://www.facebook.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-all"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://twitter.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-all"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.instagram.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/company/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                © 2025 Atlas souf. جميع الحقوق محفوظة
              </p>
              <p className="text-gray-400 text-sm">
                تطوير بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 font-bold">Hoska Dev</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}