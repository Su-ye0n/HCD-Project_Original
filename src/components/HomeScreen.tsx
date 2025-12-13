import Header from './Header';
import { Plane, Hotel, FileText, Car } from 'lucide-react';

interface HomeScreenProps {
  onNavigateToRecommendation: () => void;
}

function HomeScreen({ onNavigateToRecommendation }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCalendarClick={onNavigateToRecommendation} />

      <div className="px-4 py-6">
        <div className="flex gap-4 overflow-x-auto pb-4">
          <CategoryCard icon={<Plane className="w-6 h-6 text-blue-500" />} label="항공권" />
          <CategoryCard icon={<Hotel className="w-6 h-6 text-green-500" />} label="숙소" />
          <CategoryCard icon={<FileText className="w-6 h-6 text-red-500" />} label="투어·티켓" />
          <CategoryCard icon={<Car className="w-6 h-6 text-purple-500" />} label="렌터카·보험" />
        </div>

        <div className="mt-6">
          <p className="text-sm text-blue-600 font-medium mb-2">94일 뒤 여행이 시작되네요!</p>
          <h2 className="text-2xl font-bold mb-4">이런 곳에 관심 있을 것 같아요</h2>

          <div className="space-y-4">
            <TravelCard
              image="https://images.pexels.com/photos/8892/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400"
              title="'사한지' 리뷰"
              subtitle="구마모토"
              author="노틴여우"
            />
            <TravelCard
              image="https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=400"
              title="쿠로카와 온천에서 만나는 전통 일본의 정취"
              subtitle="구마모토"
              author="석이MA 외 3명"
            />
          </div>

          <div className="mt-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg mb-1">대한항공 스카이샵 혜택</h3>
              <p className="text-sm text-gray-600">트리플 전용 면세 혜택 받으러 가기</p>
            </div>
            <div className="w-20 h-20 bg-sky-300 rounded-lg flex items-center justify-center">
              <Plane className="w-10 h-10 text-white" />
            </div>
          </div>

          <div className="mt-6 bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-2xl p-6 flex items-center justify-between text-white">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full overflow-hidden flex items-center justify-center">
                <Hotel className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-lg">구마모토 여행</h3>
                <p className="text-sm">D-94 | 3.2(월) - 3.4(수)</p>
              </div>
            </div>
            <button className="bg-white/20 px-4 py-2 rounded-lg text-sm font-medium">
              내 일정
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryCard({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-w-[80px] bg-white rounded-2xl p-4 shadow-sm">
      <div className="mb-2">{icon}</div>
      <span className="text-xs font-medium text-gray-700">{label}</span>
    </div>
  );
}

function TravelCard({ image, title, subtitle, author }: { image: string; title: string; subtitle: string; author: string }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <p className="text-xs text-gray-500 mb-1">{author}</p>
        <h3 className="font-bold mb-1">{title}</h3>
        <p className="text-sm text-gray-600">{subtitle}</p>
      </div>
    </div>
  );
}

export default HomeScreen;
