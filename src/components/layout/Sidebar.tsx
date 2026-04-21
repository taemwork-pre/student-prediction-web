import { NavLink } from 'react-router-dom'
import { 
  Home, 
  Database, 
  Brain, 
  BarChart3, 
  Calculator,
  GraduationCap
} from 'lucide-react'

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/data', icon: Database, label: '数据探索' },
  { path: '/training', icon: Brain, label: '模型训练' },
  { path: '/results', icon: BarChart3, label: '结果分析' },
  { path: '/predict', icon: Calculator, label: '交互预测' },
]

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface border-r border-surface-light/50 flex flex-col z-50">
      <div className="p-6 border-b border-surface-light/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-white text-lg leading-tight">学生挂科预测</h1>
            <p className="text-xs text-text-muted">Python项目展示</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-surface-light/50">
        <div className="glass-card p-4">
          <p className="text-xs text-text-muted mb-2">最佳模型</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
            <span className="text-sm font-semibold text-white">Ridge回归</span>
          </div>
          <p className="text-xs text-accent mt-1">R² = 0.87</p>
        </div>
      </div>
    </aside>
  )
}
