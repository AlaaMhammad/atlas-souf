import { Link } from "react-router";
import { Home, Mail, Phone, MapPin, Send, Clock, Facebook, Twitter, Instagram, Linkedin, CheckCircle } from "lucide-react";
import { useState } from "react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would normally send the data to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-emerald-100 hover:text-white mb-6 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>العودة للرئيسية</span>
          </Link>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">📧</span>
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">تواصل معنا</h1>
              <p className="text-emerald-100 text-lg">نحن هنا للإجابة على جميع استفساراتك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Contact Cards */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">اتصل بنا</h3>
            <p className="text-gray-600 mb-4">تواصل معنا مباشرة عبر الهاتف</p>
            <a href="tel:+966501234567" className="text-green-600 font-bold hover:text-green-700 transition-colors">
              +966 50 123 4567
            </a>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">البريد الإلكتروني</h3>
            <p className="text-gray-600 mb-4">راسلنا في أي وقت</p>
            <a href="mailto:info@atlassouf.shop" className="text-green-600 font-bold hover:text-green-700 transition-colors">
              info@atlassouf.shop
            </a>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">الموقع</h3>
            <p className="text-gray-600 mb-4">زورنا في مقرنا</p>
            <p className="text-green-600 font-bold">الرياض، المملكة العربية السعودية</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">أرسل لنا رسالة</h2>
            <p className="text-gray-600 mb-8">
              املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن
            </p>

            {submitted ? (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">تم الإرسال بنجاح!</h3>
                <p className="text-gray-600">
                  شكراً لتواصلك معنا. سنرد عليك قريباً.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                      البريد الإلكتروني *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-2">
                      رقم الجوال *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
                      placeholder="05xxxxxxxx"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-bold text-gray-900 mb-2">
                    الموضوع *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
                  >
                    <option value="">اختر الموضوع</option>
                    <option value="service">استفسار عن الخدمات</option>
                    <option value="booking">مساعدة في الحجز</option>
                    <option value="complaint">شكوى</option>
                    <option value="suggestion">اقتراح</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2">
                    الرسالة *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5" />
                  <span>إرسال الرسالة</span>
                </button>
              </form>
            )}
          </div>

          {/* Additional Info */}
          <div className="space-y-6">
            {/* Working Hours */}
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-3xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">ساعات العمل</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-green-200">
                  <span className="font-bold text-gray-900">السبت - الخميس</span>
                  <span className="text-gray-700">8:00 ص - 10:00 م</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-green-200">
                  <span className="font-bold text-gray-900">الجمعة</span>
                  <span className="text-gray-700">2:00 م - 10:00 م</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-bold text-gray-900">خدمة الطوارئ</span>
                  <span className="text-green-600 font-bold">24/7</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">تابعنا على</h3>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://www.facebook.com/atlassouf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-3 rounded-xl font-bold transition-all"
                >
                  <Facebook className="w-5 h-5" />
                  <span>فيسبوك</span>
                </a>
                <a
                  href="https://twitter.com/atlassouf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-sky-50 hover:bg-sky-100 text-sky-600 px-4 py-3 rounded-xl font-bold transition-all"
                >
                  <Twitter className="w-5 h-5" />
                  <span>تويتر</span>
                </a>
                <a
                  href="https://www.instagram.com/atlassouf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-pink-50 hover:bg-pink-100 text-pink-600 px-4 py-3 rounded-xl font-bold transition-all"
                >
                  <Instagram className="w-5 h-5" />
                  <span>إنستغرام</span>
                </a>
                <a
                  href="https://www.linkedin.com/company/atlassouf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-3 rounded-xl font-bold transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                  <span>لينكدإن</span>
                </a>
              </div>
            </div>

            {/* Developed By */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 rounded-3xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">تطوير التطبيق</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                تم تطوير هذا التطبيق بواسطة <strong>Hoska Dev</strong>، شركة متخصصة في تطوير التطبيقات والمواقع الإلكترونية.
              </p>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                <span>زيارة موقع Hoska Dev</span>
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">الأسئلة الشائعة</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6">
              <h4 className="font-bold text-gray-900 mb-3">كم يستغرق الرد على الرسائل؟</h4>
              <p className="text-gray-700">نرد على جميع الرسائل خلال 24 ساعة كحد أقصى في أيام العمل.</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-6">
              <h4 className="font-bold text-gray-900 mb-3">هل يمكنني حجز خدمة عبر الهاتف؟</h4>
              <p className="text-gray-700">نعم، يمكنك الاتصال بنا مباشرة أو استخدام التطبيق للحجز السريع.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-6">
              <h4 className="font-bold text-gray-900 mb-3">هل تقدمون خدمات طوارئ؟</h4>
              <p className="text-gray-700">نعم، لدينا خدمة طوارئ متاحة على مدار الساعة طوال أيام الأسبوع.</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl p-6">
              <h4 className="font-bold text-gray-900 mb-3">ما هي مناطق التغطية؟</h4>
              <p className="text-gray-700">نغطي جميع أحياء الرياض وضواحيها.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
