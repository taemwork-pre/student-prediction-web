import { motion } from 'framer-motion'
import { 
  Database, 
  Brain, 
  TrendingUp, 
  Calculator,
  ArrowRight,
  Users,
  Target,
  BarChart3,
  BookOpen,
  AlertTriangle,
  Lightbulb,
  GraduationCap,
  Code
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { modelResults, datasetInfo } from '../data/modelResults'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function Home() {
  const bestModel = modelResults[0]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Hero Section */}
      <motion.section variants={itemVariants} className="relative overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-surface"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-20"></div>
        <div className="relative px-8 py-16 md:py-24">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 mb-6"
            >
              <Brain className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Python课程项目</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
            >
              基于Python的
              <span className="block gradient-text">学生挂科风险预警系统</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-text-muted mb-8 max-w-2xl"
            >
              利用Kaggle学生成绩数据集，通过分析性别、种族、父母教育水平、经济状况等特征，
              构建高精度预测模型，实现"是否挂科"风险分类与"成绩分数"回归预测，为教育干预提供数据支持。
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/predict" className="btn-accent inline-flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                体验预测
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/data" className="btn-primary inline-flex items-center gap-2">
                <Database className="w-5 h-5" />
                探索数据
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 项目背景 */}
      <motion.section variants={itemVariants}>
        <h2 className="section-title flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-accent" />
          项目背景
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">现实问题</h3>
            </div>
            <p className="text-text-muted leading-relaxed mb-4">
              大学生课程挂科现象普遍，挂科率在 <span className="text-accent font-semibold">10%~25%</span> 之间，
              部分理工科、数学类、编程类等难度较高的专业课程挂科率甚至超过 <span className="text-accent font-semibold">30%</span>。
            </p>
            <p className="text-text-muted leading-relaxed">
              大量学生因课程挂科需要重修、补考，不仅影响个人绩点、评奖评优、保研资格与就业竞争力，
              也显著增加了学校的教学资源压力与管理成本。
            </p>
          </div>
          
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">技术方案</h3>
            </div>
            <p className="text-text-muted leading-relaxed mb-4">
              传统的学业监控方式多依赖于教师的主观判断和期末成绩统计，具有明显的滞后性。
              往往要等到期末考试结束、成绩公布后，才能确定哪些学生存在学业困难。
            </p>
            <p className="text-text-muted leading-relaxed">
              基于以上现实需求与技术背景，本小组选择以 Python 为主要开发工具，
              设计并实现一套学生课程挂科风险预警系统。
            </p>
          </div>
        </div>
      </motion.section>

      {/* 项目创新点 */}
      <motion.section variants={itemVariants} className="glass-card p-8">
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <Code className="w-5 h-5 text-accent" />
          项目创新点
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-light/20 rounded-lg p-5">
            <div className="text-3xl mb-3">🎯</div>
            <h4 className="font-semibold text-white mb-2">分类 + 回归双任务</h4>
            <p className="text-sm text-text-muted">第一阶段成绩回归预测，第二阶段挂科风险分类，实现完整预测体系</p>
          </div>
          <div className="bg-surface-light/20 rounded-lg p-5">
            <div className="text-3xl mb-3">🚫</div>
            <h4 className="font-semibold text-white mb-2">主动发现并修正数据泄露</h4>
            <p className="text-sm text-text-muted">发现使用其他科目成绩预测会导致数据泄露，修正后保证模型可落地</p>
          </div>
          <div className="bg-surface-light/20 rounded-lg p-5">
            <div className="text-3xl mb-3">⚖️</div>
            <h4 className="font-semibold text-white mb-2">多模型对比择优</h4>
            <p className="text-sm text-text-muted">同步训练7种模型，5折交叉验证，Ridge回归表现最佳</p>
          </div>
          <div className="bg-surface-light/20 rounded-lg p-5">
            <div className="text-3xl mb-3">📊</div>
            <h4 className="font-semibold text-white mb-2">深度分析闭环</h4>
            <p className="text-sm text-text-muted">聚类找人群、因果找方法、优化算预算，形成完整决策支持</p>
          </div>
        </div>
      </motion.section>

      {/* Stats Cards */}
      <motion.section variants={itemVariants}>
        <h2 className="section-title flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-accent" />
          项目概览
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="metric-card">
            <div className="flex items-center justify-between mb-4">
              <Database className="w-8 h-8 text-accent" />
              <span className="text-xs text-text-muted">数据集</span>
            </div>
            <div className="metric-value">{datasetInfo.totalSamples}</div>
            <div className="metric-label">学生样本数量</div>
          </div>
          
          <div className="metric-card">
            <div className="flex items-center justify-between mb-4">
              <BarChart3 className="w-8 h-8 text-blue-400" />
              <span className="text-xs text-text-muted">特征</span>
            </div>
            <div className="metric-value">{datasetInfo.features}</div>
            <div className="metric-label">分析特征数量</div>
          </div>
          
          <div className="metric-card">
            <div className="flex items-center justify-between mb-4">
              <Brain className="w-8 h-8 text-purple-400" />
              <span className="text-xs text-text-muted">模型</span>
            </div>
            <div className="metric-value">7</div>
            <div className="metric-label">训练模型数量</div>
          </div>
          
          <div className="metric-card border-accent/30">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-success" />
              <span className="text-xs text-success">最佳</span>
            </div>
            <div className="metric-value">{bestModel.r2.toFixed(2)}</div>
            <div className="metric-label">最佳模型 R² Score</div>
          </div>
        </div>
      </motion.section>

      {/* 挂科率统计 */}
      <motion.section variants={itemVariants} className="glass-card p-8 border-warning/30">
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-warning" />
          挂科标签定义（基于60分及格线）
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-red-400">28.5%</div>
            <div className="text-sm text-text-muted mt-1">数学挂科率</div>
            <div className="text-xs text-red-400 mt-1">（最高）</div>
          </div>
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-orange-400">22.3%</div>
            <div className="text-sm text-text-muted mt-1">阅读挂科率</div>
            <div className="text-xs text-orange-400 mt-1">（最低）</div>
          </div>
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-orange-400">25.0%</div>
            <div className="text-sm text-text-muted mt-1">写作挂科率</div>
          </div>
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-red-400">36.5%</div>
            <div className="text-sm text-text-muted mt-1">至少一门挂科</div>
          </div>
        </div>
      </motion.section>

      {/* Best Model Highlight */}
      <motion.section variants={itemVariants} className="glass-card p-8">
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-accent flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">最佳模型：Ridge回归</h3>
                <p className="text-text-muted">L2正则化线性回归模型</p>
              </div>
            </div>
            
            <p className="text-text-muted mb-6">
              经过5折交叉验证，Ridge回归模型在7种算法中表现最佳，
              R² Score达到0.87，能够解释87%的成绩方差，
              平均绝对误差仅为4.47分，预测精度高且模型稳定。
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-surface-light/30 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-accent">{bestModel.r2.toFixed(2)}</div>
                <div className="text-xs text-text-muted">R² Score</div>
              </div>
              <div className="bg-surface-light/30 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-accent">{bestModel.mae.toFixed(2)}</div>
                <div className="text-xs text-text-muted">MAE</div>
              </div>
              <div className="bg-surface-light/30 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-accent">{bestModel.rmse.toFixed(2)}</div>
                <div className="text-xs text-text-muted">RMSE</div>
              </div>
              <div className="bg-surface-light/30 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-accent">{bestModel.mse.toFixed(2)}</div>
                <div className="text-xs text-text-muted">MSE</div>
              </div>
            </div>
          </div>
          
          <div className="flex-1 w-full lg:w-auto">
            <Link 
              to="/predict" 
              className="block glass-card p-6 hover:bg-surface-light/40 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <Calculator className="w-10 h-10 text-accent" />
                <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-accent transition-colors" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">交互式预测</h4>
              <p className="text-text-muted text-sm">
                使用训练好的Ridge模型，输入学生特征即可预测数学成绩，
                体验真实的Python数据建模预测功能。
              </p>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* 分析流程 */}
      <motion.section variants={itemVariants}>
        <h2 className="section-title flex items-center gap-2">
          <Code className="w-6 h-6 text-accent" />
          分析流程
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/data" className="glass-card p-6 hover:bg-surface-light/40 transition-all group">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-white mb-3">数据理解与处理</h3>
            <p className="text-text-muted text-sm mb-4">深入理解数据集结构，进行质量审计、特征工程与数据预处理</p>
            <div className="flex items-center text-accent text-sm">
              <span>查看详情</span>
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
          
          <Link to="/training" className="glass-card p-6 hover:bg-surface-light/40 transition-all group">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-white mb-3">探索性分析</h3>
            <p className="text-text-muted text-sm mb-4">描述性统计、信度效度分析、核心业务洞察与可视化展示</p>
            <div className="flex items-center text-accent text-sm">
              <span>查看详情</span>
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
          
          <Link to="/results" className="glass-card p-6 hover:bg-surface-light/40 transition-all group">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold text-white mb-3">模型训练与评估</h3>
            <p className="text-text-muted text-sm mb-4">双任务并行架构、多模型对比、交叉验证与性能评估</p>
            <div className="flex items-center text-accent text-sm">
              <span>查看详情</span>
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </motion.section>

      {/* 项目价值与总结 */}
      <motion.section variants={itemVariants} className="glass-card p-8">
        <h2 className="section-title flex items-center gap-2 mb-6">
          <Lightbulb className="w-6 h-6 text-accent" />
          项目价值与总结
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-accent font-bold">1</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">完整流程</h4>
                <p className="text-sm text-text-muted">从数据下载到建模、优化、决策支持全链路覆盖</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-accent font-bold">2</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">问题意识</h4>
                <p className="text-sm text-text-muted">主动发现并修正数据泄露，保证模型可信可落地</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-accent font-bold">3</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">业务导向</h4>
                <p className="text-sm text-text-muted">从预测分数升级为挂科预警，更贴合教育场景需求</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-accent font-bold">4</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">决策落地</h4>
                <p className="text-sm text-text-muted">聚类找人群、因果找方法、优化算预算，形成完整闭环</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 p-4 bg-accent/10 border border-accent/30 rounded-lg">
          <p className="text-text-muted">
            <strong className="text-accent">核心价值：</strong>本模型不仅能预测成绩，更能提前识别风险、科学分配资源、精准帮扶学生，具备很强的现实意义。
          </p>
        </div>
      </motion.section>

      {/* 项目总结与反思 */}
      <motion.section variants={itemVariants} className="glass-card p-8">
        <h2 className="section-title flex items-center gap-2 mb-6">
          <BookOpen className="w-6 h-6 text-accent" />
          项目总结与反思
        </h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">🎯 项目收获</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-surface-light/20 rounded-lg p-4">
                <h4 className="font-medium text-accent mb-2">技术能力提升</h4>
                <p className="text-sm text-text-muted">
                  通过本项目，我们深入掌握了Python数据分析全流程，包括数据清洗、特征工程、模型训练与评估等核心技能，
                  熟练运用pandas、scikit-learn等工具库。
                </p>
              </div>
              <div className="bg-surface-light/20 rounded-lg p-4">
                <h4 className="font-medium text-accent mb-2">工程思维培养</h4>
                <p className="text-sm text-text-muted">
                  从原始数据到可落地模型的完整实践，让我们理解了数据泄露、过拟合等实际问题的重要性，
                  培养了严谨的工程思维。
                </p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">💡 关键反思</h3>
            <div className="bg-surface-light/20 rounded-lg p-5">
              <ul className="space-y-3 text-text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span><strong className="text-white">数据质量至关重要：</strong>本项目数据较为理想（无缺失值），但真实场景往往更复杂，需要更细致的数据清洗策略。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span><strong className="text-white">模型可落地性优先：</strong>高准确率不等于好模型，我们主动发现并修正数据泄露问题，确保模型在真实场景可用。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span><strong className="text-white">业务理解指导技术：</strong>从分数预测转向挂科预警，体现了业务需求对技术方案的指导作用。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span><strong className="text-white">团队协作价值：</strong>前后半部分的整合让我们体会到良好分工和文档规范的重要性。</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">🚀 未来展望</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">📊</div>
                <h4 className="font-medium text-white text-sm">更多数据源</h4>
                <p className="text-xs text-text-muted mt-1">整合学习行为、作业成绩等时序数据</p>
              </div>
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🔄</div>
                <h4 className="font-medium text-white text-sm">实时预警</h4>
                <p className="text-xs text-text-muted mt-1">构建实时数据 pipeline，实现动态风险评估</p>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🎓</div>
                <h4 className="font-medium text-white text-sm">干预效果追踪</h4>
                <p className="text-xs text-text-muted mt-1">建立反馈机制，持续优化模型和策略</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-accent/10 border border-accent/30 rounded-lg">
          <p className="text-text-muted text-center">
            <strong className="text-accent">结语：</strong>
            本项目不仅是一次Python技术的实践，更是将数据科学应用于教育领域的有益尝试。
            我们相信，数据驱动的教育决策将帮助更多学生获得及时有效的支持。
          </p>
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section variants={itemVariants}>
        <h2 className="section-title flex items-center gap-2">
          <Users className="w-6 h-6 text-accent" />
          项目团队
        </h2>
        <div className="glass-card p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">小组作业展示</h3>
              <p className="text-text-muted">Python数据分析与建模课程</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-light/20 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">项目周期</h4>
              <p className="text-sm text-text-muted">数据探索 → 特征工程 → 模型训练 → 评估优化</p>
            </div>
            <div className="bg-surface-light/20 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">技术栈</h4>
              <p className="text-sm text-text-muted">Python, scikit-learn, CatBoost, XGBoost, Pandas</p>
            </div>
            <div className="bg-surface-light/20 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">展示形式</h4>
              <p className="text-sm text-text-muted">React + TypeScript + Tailwind CSS 交互式网页</p>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}
