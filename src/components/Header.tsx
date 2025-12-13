import { Menu, Search, CalendarPlus } from 'lucide-react';

interface HeaderProps {
  onCalendarClick: () => void;
}

function Header({ onCalendarClick }: HeaderProps) {
  return (
    <header className="bg-white px-4 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold">TRIPLE</h1>
      <div className="flex items-center gap-4">
        <button
          onClick={onCalendarClick}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <CalendarPlus className="w-6 h-6" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Search className="w-6 h-6" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
          <Menu className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
