import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-tomato-50">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          你好，我是<span className="text-tomato-500"> 张裕惠</span>
          <span className="ml-2">🍅</span>
        </h1>
        <p className="text-xl text-gray-600 mb-2">正在学习前端开发</p>

        <p className="text-gray-500 mb-8">正在探索 Web 开发的无限可能</p>

        <Link
          to="/projects"
          className="bg-tomato-500 text-white px-8 py-3 rounded-lg hover:bg-tomato-600 transition inline-block"
        >
          开始探索
        </Link>
      </div>
    </div>
  );
}
