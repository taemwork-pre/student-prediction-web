import { motion } from 'framer-motion'
import { 
  BarChart3, 
  Trophy,
  TrendingUp,
  Image as ImageIcon,
  Lightbulb,
  Bug
} from 'lucide-react'
import { 
  mathModelResults,
  readingModelResults,
  writingModelResults,
  visualizationImages,
  exploratoryFindings,
  codeFixes
} from '../data/modelResults'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts'
import { useState } from 'react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function Results() {
  const [activeTab, setActiveTab] = useState<'math' | 'reading' | 'writing'>('math')
  
  const modelResults = {
    math: mathModelResults,
    reading: readingModelResults,
    writing: writingModelResults
  }
  
  const currentResults = modelResults[activeTab]
  const sortedModels = [...currentResults].sort((a, b) => b.r2 - a.r2)
  const bestModel = sortedModels[0]

  const subjectNames = {
    math: '数学',
    reading: '阅读',
    writing: '写作'
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="section-title flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-accent" />
          结果分析
        </h1>
        <p className="section-subtitle">
          模型性能对比、特征重要性分析和可视化结果展示
        </p>
      </motion.div>

      {/* Subject Tabs */}
      <motion.div variants={itemVariants} className="flex gap-2">
        {(['math', 'reading', 'writing'] as const).map((subject) => (
          <button
            key={subject}
            onClick={() => setActiveTab(subject)}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === subject
                ? 'bg-accent text-background'
                : 'bg-surface-light/30 text-text-muted hover:text-white'
            }`}
          >
            {subjectNames[subject]}成绩预测
          </button>
        ))}
      </motion.div>

      {/* Best Model Highlight */}
      <motion.section variants={itemVariants} className="glass-card p-6 border-accent/30">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-success to-accent flex items-center justify-center">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">
              {subjectNames[activeTab]}最佳模型：{bestModel.name}
            </h2>
            <p className="text-text-muted">
              在7种算法中表现最优，R² Score达到{bestModel.r2.toFixed(2)}
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-surface-light/30 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-success">{bestModel.r2.toFixed(2)}</div>
            <div className="text-sm text-text-muted">R² Score</div>
            <div className="text-xs text-success mt-1">解释{(bestModel.r2 * 100).toFixed(0)}%方差</div>
          </div>
          <div className="bg-surface-light/30 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-accent">{bestModel.mae.toFixed(2)}</div>
            <div className="text-sm text-text-muted">MAE</div>
            <div className="text-xs text-accent mt-1">平均误差{bestModel.mae.toFixed(2)}分</div>
          </div>
          <div className="bg-surface-light/30 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-400">{bestModel.rmse.toFixed(2)}</div>
            <div className="text-sm text-text-muted">RMSE</div>
            <div className="text-xs text-blue-400 mt-1">均方根误差</div>
          </div>
          <div className="bg-surface-light/30 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-purple-400">{bestModel.mse.toFixed(2)}</div>
            <div className="text-sm text-text-muted">MSE</div>
            <div className="text-xs text-purple-400 mt-1">均方误差</div>
          </div>
        </div>
      </motion.section>

      {/* Model Comparison Table */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-accent" />
          {subjectNames[activeTab]}模型性能对比
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-light">
                <th className="text-left py-3 px-4 text-text-muted font-medium">排名</th>
                <th className="text-left py-3 px-4 text-text-muted font-medium">模型</th>
                <th className="text-left py-3 px-4 text-text-muted font-medium">类型</th>
                <th className="text-right py-3 px-4 text-text-muted font-medium">R² Score</th>
                <th className="text-right py-3 px-4 text-text-muted font-medium">MAE</th>
                <th className="text-right py-3 px-4 text-text-muted font-medium">RMSE</th>
                <th className="text-right py-3 px-4 text-text-muted font-medium">MSE</th>
              </tr>
            </thead>
            <tbody>
              {sortedModels.map((model, index) => (
                <tr 
                  key={model.name} 
                  className={`border-b border-surface-light/50 last:border-0 ${
                    index === 0 ? 'bg-success/5' : ''
                  }`}
                >
                  <td className="py-3 px-4">
                    {index === 0 ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-success/20 text-success rounded text-xs font-medium">
                        <Trophy className="w-3 h-3" />
                        1
                      </span>
                    ) : (
                      <span className="text-text-muted">{index + 1}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-white font-medium">{model.name}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      model.type === 'linear' 
                        ? 'bg-blue-500/20 text-blue-400' 
                        : model.type === 'ensemble'
                        ? 'bg-purple-500/20 text-purple-400'
                        : 'bg-orange-500/20 text-orange-400'
                    }`}>
                      {model.type === 'linear' ? '线性' : model.type === 'ensemble' ? '集成' : 'SVM'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-accent">{model.r2.toFixed(2)}</td>
                  <td className="py-3 px-4 text-right text-text-muted">{model.mae.toFixed(2)}</td>
                  <td className="py-3 px-4 text-right text-text-muted">{model.rmse.toFixed(2)}</td>
                  <td className="py-3 px-4 text-right text-text-muted">{model.mse.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Model Comparison Charts */}
      <motion.section variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">R² Score 对比</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sortedModels} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" domain={[0, 1]} stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" width={100} stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="r2" fill="#2dd4bf" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">MAE 对比（越低越好）</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={[...sortedModels].sort((a, b) => a.mae - b.mae)} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" width={100} stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="mae" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.section>

      {/* Exploratory Findings */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-accent" />
          探索性分析发现
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exploratoryFindings.map((finding, index) => (
            <div key={index} className="bg-surface-light/20 rounded-lg p-4">
              <h3 className="font-semibold text-white mb-2">{finding.title}</h3>
              <p className="text-sm text-text-muted mb-2">{finding.finding}</p>
              <p className="text-xs text-accent">{finding.implication}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 深度分析：聚类、因果、资源优化 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-accent" />
          深度分析：聚类、因果、资源优化
        </h2>
        <p className="text-text-muted mb-6">
          在预测模型基础上，我们做了三层深度分析，从"预测"走向"决策"：
        </p>
        
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-5">
            <div className="text-3xl mb-3">👥</div>
            <h4 className="font-semibold text-white mb-2">K-Means 聚类</h4>
            <p className="text-sm text-text-muted mb-3">
              把学生分成3类群体，实现精准画像，明确"谁最需要帮扶"。
            </p>
            <div className="text-xs text-accent">
              聚类结果可直接用于分层教学和资源分配
            </div>
          </div>
          
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-5">
            <div className="text-3xl mb-3">🔗</div>
            <h4 className="font-semibold text-white mb-2">倾向性得分匹配（PSM）</h4>
            <p className="text-sm text-text-muted mb-3">
              因果推断控制背景差异后得出结论：完成备考课程，平均提升数学成绩1.97分。
            </p>
            <div className="text-xs text-purple-400">
              证明备考课真实有效，为决策提供因果依据
            </div>
          </div>
          
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-5">
            <div className="text-3xl mb-3">💰</div>
            <h4 className="font-semibold text-white mb-2">运筹优化与资源投放</h4>
            <p className="text-sm text-text-muted mb-3">
              计算得出：优先辅导前30人性价比最高，预算有限时效益最大。
            </p>
            <div className="text-xs text-green-400">
              让资源投放从"凭经验"变成"数据驱动"
            </div>
          </div>
        </div>
        
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
          <p className="text-text-muted">
            <strong className="text-accent">核心洞察：</strong>
            通过聚类找人群、因果找方法、优化算预算，形成完整的决策支持闭环，
            让教育资源投放更加科学高效。
          </p>
        </div>
      </motion.section>

      {/* Code Fixes */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Bug className="w-5 h-5 text-warning" />
          代码修复记录
        </h2>
        <div className="space-y-4">
          {codeFixes.map((fix, index) => (
            <div key={index} className="bg-warning/10 border border-warning/30 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-warning/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-warning text-xs font-bold">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">{fix.issue}</h3>
                  <p className="text-sm text-text-muted mb-2">{fix.description}</p>
                  <div className="bg-surface-light/30 rounded p-2 mb-2">
                    <code className="text-xs text-accent">{fix.fix}</code>
                  </div>
                  <p className="text-xs text-success">{fix.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Visualizations */}
      <motion.section variants={itemVariants}>
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-accent" />
          可视化分析
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Feature Importance */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">特征重要性可视化</h3>
              <span className="text-xs text-text-muted bg-surface-light px-2 py-1 rounded">Ridge/Lasso</span>
            </div>
            <div className="bg-surface-light/20 rounded-lg overflow-hidden">
              <img 
                src={visualizationImages.featureImportance} 
                alt="特征重要性可视化"
                className="w-full h-64 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="flex items-center justify-center h-64 text-text-muted">图片加载失败</div>';
                }}
              />
            </div>
            <p className="text-sm text-text-muted mt-3">
              通过Ridge和Lasso模型的系数分析，展示各特征对预测的贡献度。
            </p>
          </div>

          {/* Subject-specific Importance */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">{subjectNames[activeTab]}成绩特征重要性</h3>
              <span className="text-xs text-text-muted bg-surface-light px-2 py-1 rounded">详细分析</span>
            </div>
            <div className="bg-surface-light/20 rounded-lg overflow-hidden">
              <img 
                src={activeTab === 'math' ? visualizationImages.mathImportance : 
                     activeTab === 'reading' ? visualizationImages.readingImportance : 
                     visualizationImages.writingImportance}
                alt={`${subjectNames[activeTab]}特征重要性`}
                className="w-full h-64 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="flex items-center justify-center h-64 text-text-muted">图片加载失败</div>';
                }}
              />
            </div>
            <p className="text-sm text-text-muted mt-3">
              {subjectNames[activeTab]}成绩预测中各特征的相对重要性排序。
            </p>
          </div>

          {/* PCA Clustering */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">PCA 学生群体聚类</h3>
              <span className="text-xs text-text-muted bg-surface-light px-2 py-1 rounded">降维分析</span>
            </div>
            <div className="bg-surface-light/20 rounded-lg overflow-hidden">
              <img 
                src={visualizationImages.pcaClustering}
                alt="PCA聚类"
                className="w-full h-64 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="flex items-center justify-center h-64 text-text-muted">图片加载失败</div>';
                }}
              />
            </div>
            <p className="text-sm text-text-muted mt-3">
              PCA降维后的可视化展示了不同特征组合下学生群体的聚类分布情况。
            </p>
          </div>

          {/* SHAP Analysis */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">SHAP 全局特征影响</h3>
              <span className="text-xs text-text-muted bg-surface-light px-2 py-1 rounded">可解释性</span>
            </div>
            <div className="bg-surface-light/20 rounded-lg overflow-hidden">
              <img 
                src={visualizationImages.shapGlobal}
                alt="SHAP分析"
                className="w-full h-64 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="flex items-center justify-center h-64 text-text-muted">图片加载失败</div>';
                }}
              />
            </div>
            <p className="text-sm text-text-muted mt-3">
              SHAP分析揭示了各特征如何影响模型预测，帮助理解模型的决策过程。
            </p>
          </div>

          {/* ROI Curve */}
          <div className="glass-card p-6 md:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">资源投入产出曲线</h3>
              <span className="text-xs text-text-muted bg-surface-light px-2 py-1 rounded">ROI分析</span>
            </div>
            <div className="bg-surface-light/20 rounded-lg overflow-hidden">
              <img 
                src={visualizationImages.roiCurve}
                alt="ROI曲线"
                className="w-full h-64 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="flex items-center justify-center h-64 text-text-muted">图片加载失败</div>';
                }}
              />
            </div>
            <p className="text-sm text-text-muted mt-3">
              ROI分析帮助教育者了解不同干预措施的成本效益，优化资源分配。
            </p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}
