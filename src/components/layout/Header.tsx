import { Github, BookOpen } from 'lucide-react'

export default function Header() {
  return (
    <header className="h-16 bg-surface/80 backdrop-blur-md border-b border-surface-light/50 flex items-center justify-between px-8 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <span className="text-sm text-text-muted">Python数据分析课程项目</span>
      </div>
      
      <div className="flex items-center gap-4">
        <a 
          href="#" 
          className="flex items-center gap-2 text-text-muted hover:text-white transition-colors"
          title="项目文档"
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-sm hidden md:inline">文档</span>
        </a>
        <a 
          href="#" 
          className="flex items-center gap-2 text-text-muted hover:text-white transition-colors"
          title="GitHub仓库"
        >
          <Github className="w-5 h-5" />
          <span className="text-sm hidden md:inline">源码</span>
        </a>
        <div className="h-4 w-px bg-surface-light"></div>
        <span className="text-sm text-text-muted">小组作业展示</span>
      </div>
    </header>
  )
}
