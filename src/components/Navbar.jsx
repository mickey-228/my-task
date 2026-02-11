import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-gray-900">
            我的作品集<span className="text-tomato-500">🍅</span>
          </Link>

          {/* 导航链接 */}
          <div className="flex gap-8">
            <Link
              to="/"
              className="text-gray-600 hover:text-tomato-500 transition"
            >
              首页
            </Link>
            <Link
              to="/about"
              className="text-gray-600 hover:text-tomato-500 transition"
            >
              关于
            </Link>
            <Link
              to="/projects"
              className="text-gray-600 hover:text-tomato-500 transition"
            >
              项目
            </Link>
            <Link
              to="/contact"
              className="text-gray-600 hover:text-tomato-500 transition"
            >
              联系
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
