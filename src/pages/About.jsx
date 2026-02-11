export default function About() {
  return (
    <div className="min-h-screen bg-tomato-50 py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">关于我</h1>

        {/* 个人简介卡片 */}
        <div className="bg-white p-8 rounded-lg shadow-sm mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">个人简介</h2>
          <p className="text-gray-600 leading-relaxed">
            我是一名计算机专业的大二学生，目前正在学习前端开发。 对Web
            技术充满热情，喜欢通过代码创造有趣的东西。
          </p>
        </div>

        {/* 技能卡片 */}
        <div className="bg-white p-8 rounded-lg shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">技能</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <span className="text-tomato-500">●</span>
              <span className="text-gray-700">HTML / CSS / JavaScript</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-tomato-500">●</span>
              <span className="text-gray-700">React</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-tomato-500">●</span>
              <span className="text-gray-700">Tailwind CSS</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-tomato-500">●</span>
              <span className="text-gray-700">Git / GitHub</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
