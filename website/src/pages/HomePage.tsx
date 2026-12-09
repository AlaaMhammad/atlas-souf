import { Link } from "react-router";
import { Wrench, Star, TrendingUp, Award, Bell, Search, ChevronLeft, Hammer, DoorOpen, Sofa, User } from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HomePage() {
  const user = getCurrentUser();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white">
        <div className="max-w-md mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">Atlas souf</h1>
              <p className="text-emerald-100">حداد / نجار عند الطلب 🔨</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🔨</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <p className="text-emerald-100 text-sm mb-1">مرحباً،</p>
            <p className="text-xl font-semibold">{user?.name}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-md mx-auto px-4 -mt-6 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">4.9</p>
            <p className="text-xs text-gray-500">التقييم</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">500+</p>
            <p className="text-xs text-gray-500">حجز ناجح</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">100%</p>
            <p className="text-xs text-gray-500">موثوق</p>
          </div>
        </div>
      </div>

      {/* Quick Access Services */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <Link 
          to="/app/booking"
          className="flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <Wrench className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="font-bold">احجز خدمة الآن</p>
            <p className="text-sm text-emerald-100">حداد / نجار محترف</p>
          </div>
          <ChevronLeft className="w-5 h-5 transform rotate-180" />
        </Link>
      </div>

      {/* Popular Services */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">الخدمات الأكثر طلباً</h2>
          <Link to="/booking" className="text-green-600 text-sm font-medium flex items-center gap-1 hover:text-green-700">
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4 transform rotate-180" />
          </Link>
        </div>

        <div className="space-y-3">
          <Link
            to="/booking/welding"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow border border-transparent hover:border-green-200"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Wrench className="w-7 h-7 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">أعمال الحدادة العامة</h3>
              <p className="text-sm text-gray-600">تصليح وتركيب جميع أعمال الحديد</p>
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-500">من</p>
              <p className="font-bold text-green-600">100 ريال</p>
            </div>
          </Link>

          <Link
            to="/booking/carpentry"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow border border-transparent hover:border-amber-200"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Hammer className="w-7 h-7 text-amber-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">أعمال النجارة العامة</h3>
              <p className="text-sm text-gray-600">تصنيع وتركيب الأثاث والديكور</p>
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-500">من</p>
              <p className="font-bold text-amber-600">120 ريال</p>
            </div>
          </Link>

          <Link
            to="/booking/gates"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow border border-transparent hover:border-teal-200"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <DoorOpen className="w-7 h-7 text-teal-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">أبواب ودرابزين</h3>
              <p className="text-sm text-gray-600">بوابات حديدية بتصاميم عصرية</p>
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-500">من</p>
              <p className="font-bold text-teal-600">150 ريال</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Features Banner */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 rounded-2xl p-6 text-white shadow-xl">
          <h3 className="text-xl font-bold mb-2">لماذا Atlas souf؟</h3>
          <p className="text-emerald-100 mb-4 text-sm">
            نوفر لك أفضل خدمات الحدادة والنجارة مع ضمان الجودة والاحترافية
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
              <p className="font-bold mb-1">24/7</p>
              <p className="text-xs text-emerald-100">خدمة على مدار الساعة</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
              <p className="font-bold mb-1">معتمدون</p>
              <p className="text-xs text-emerald-100">حرفيون مدربون ومرخصون</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
              <p className="font-bold mb-1">سريع</p>
              <p className="text-xs text-emerald-100">استجابة فورية</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
              <p className="font-bold mb-1">موثوق</p>
              <p className="text-xs text-emerald-100">ضمان الجودة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}