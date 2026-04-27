import { motion } from 'framer-motion'
import { 
  Database, 
  CheckCircle2, 
  AlertTriangle,
  BarChart3,
  PieChart,
  Table2,
  Code,
  Lightbulb,
  FileText,
  Image as ImageIcon,
  Filter
} from 'lucide-react'
import { featureDescriptions, datasetInfo } from '../data/modelResults'
import { getImagePath } from '../utils/imageUtils'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell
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

const COLORS = ['#2dd4bf', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#10b981']

// 前半部分图表数据
const explorationImages = [
  { id: '4.1', src: getImagePath('/images/4.1.png'), title: '族群分组频数分布', desc: '样本在不同族群分组间不完全均衡，group C最多，group A最少', category: 'distribution' },
  { id: '4.2', src: getImagePath('/images/4.2.png'), title: '父母受教育程度分布', desc: '父母教育背景以 some college 和 high school 为主，高学历样本较少', category: 'distribution' },
  { id: '4.3-1', src: getImagePath('/images/4.3-1.png'), title: '数学成绩分布', desc: '数学成绩呈近似正态分布，轻微左偏，平均分 67.81', category: 'distribution' },
  { id: '4.3-2', src: getImagePath('/images/4.3-2.png'), title: '阅读成绩分布', desc: '阅读成绩分布较为对称，平均分 70.38，是三科中最高的', category: 'distribution' },
  { id: '4.3-3', src: getImagePath('/images/4.3-3.png'), title: '写作成绩分布', desc: '写作成绩与阅读高度相关，平均分 69.14', category: 'distribution' },
  { id: '4.3-4', src: getImagePath('/images/4.3-4.png'), title: '三科成绩综合分布', desc: '三门成绩的整体分布特征对比', category: 'distribution' },
  { id: '5.0-1', src: getImagePath('/images/5.0-1.png'), title: '成绩相关性热力图', desc: '阅读与写作相关性最高，数学与其他两科也呈显著正相关', category: 'correlation' },
  { id: '5.0-2', src: getImagePath('/images/5.0-2.png'), title: '成绩散点图矩阵', desc: '直观展示三科成绩之间的正相关关系', category: 'correlation' },
  { id: '5.1-1', src: getImagePath('/images/5.1-1.png'), title: '不同群体成绩差异', desc: '性别、种族、父母教育背景等因素与成绩存在显著关联', category: 'comparison' },
  { id: '5.1-2', src: getImagePath('/images/5.1-2.png'), title: '组间对比分析', desc: '参加考前准备课程的学生成绩显著高于未参加的学生', category: 'comparison' },
  { id: '5.2-1', src: getImagePath('/images/5.2-1.png'), title: '父母教育水平与成绩', desc: '父母受教育程度越高，学生平均成绩越好，呈现明显梯度', category: 'comparison' },
  { id: '5.2-2', src: getImagePath('/images/5.2-2.png'), title: '午餐类型与成绩关系', desc: '标准午餐学生成绩优于免费/减免午餐学生', category: 'comparison' },
  { id: '5.2-3', src: getImagePath('/images/5.2-3.png'), title: '备考课程效果分析', desc: '完成备考课程的学生成绩有显著提升', category: 'comparison' },
  { id: '5.3-1', src: getImagePath('/images/5.3-1.png'), title: '性别与成绩关系', desc: '男性数学成绩较高，女性阅读和写作成绩较好', category: 'comparison' },
  { id: '5.3-2', src: getImagePath('/images/5.3-2.png'), title: '种族与成绩分析', desc: '不同族群分组间存在成绩差异', category: 'comparison' },
  { id: '5.3-3', src: getImagePath('/images/5.3-3.png'), title: '多因素交互分析', desc: '多个背景因素对成绩的综合影响', category: 'comparison' },
  { id: '5.4-1', src: getImagePath('/images/5.4-1.png'), title: '挂科率统计', desc: '各科挂科率及总体挂科情况统计', category: 'distribution' },
  { id: '5.4-2', src: getImagePath('/images/5.4-2.png'), title: '高风险群体识别', desc: '基于多特征组合的高风险学生群体识别', category: 'comparison' },
  { id: '5.5', src: getImagePath('/images/5.5.png'), title: '成绩箱线图对比', desc: '不同群体成绩分布的箱线图对比', category: 'comparison' },
  { id: '5.6-1', src: getImagePath('/images/5.6-1.png'), title: 'PCA降维可视化', desc: '主成分分析降维后的数据分布', category: 'correlation' },
  { id: '5.6-2', src: getImagePath('/images/5.6-2.png'), title: '聚类分析结果', desc: '基于成绩特征的学生群体聚类', category: 'correlation' },
  { id: '5.7-1', src: getImagePath('/images/5.7-1.png'), title: '特征重要性排序', desc: '各特征对成绩预测的重要性排序', category: 'correlation' },
  { id: '5.7-2', src: getImagePath('/images/5.7-2.png'), title: '相关系数矩阵', desc: '所有变量的相关系数矩阵热力图', category: 'correlation' },
]

export default function DataExploration() {
  const [activeTab, setActiveTab] = useState<'read' | 'quality' | 'feature'>('read')
  const [imageFilter, setImageFilter] = useState<'all' | 'distribution' | 'correlation' | 'comparison'>('all')

  // 准备图表数据
  const genderData = [
    { name: '女性', value: 492 },
    { name: '男性', value: 508 }
  ]

  const raceData = [
    { name: 'Group A', value: 79 },
    { name: 'Group B', value: 198 },
    { name: 'Group C', value: 323 },
    { name: 'Group D', value: 257 },
    { name: 'Group E', value: 143 }
  ]

  const lunchData = [
    { name: '标准', value: 660 },
    { name: '免费/减免', value: 340 }
  ]

  const testPrepData = [
    { name: '未完成', value: 656 },
    { name: '已完成', value: 344 }
  ]

  const educationData = [
    { name: '部分高中', value: 177 },
    { name: '高中', value: 215 },
    { name: '部分大学', value: 224 },
    { name: '副学士', value: 204 },
    { name: '本科', value: 105 },
    { name: '硕士', value: 75 }
  ]

  const scoreDistribution = [
    { range: '0-20', math: 8, reading: 5, writing: 7 },
    { range: '21-40', math: 45, reading: 38, writing: 42 },
    { range: '41-60', math: 198, reading: 175, writing: 185 },
    { range: '61-80', math: 425, reading: 448, writing: 435 },
    { range: '81-100', math: 324, reading: 334, writing: 331 }
  ]

  const filteredImages = imageFilter === 'all' 
    ? explorationImages 
    : explorationImages.filter(img => img.category === imageFilter)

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
          <Database className="w-8 h-8 text-accent" />
          数据处理与探索
        </h1>
        <p className="section-subtitle">
          数据理解、质量审计、特征工程与探索性分析
        </p>
      </motion.div>

      {/* 数据集说明 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-accent" />
          数据集说明
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <h4 className="font-medium text-white mb-3 flex items-center gap-2">
              <Database className="w-4 h-4 text-accent" />
              基本信息
            </h4>
            <ul className="space-y-2 text-text-muted text-sm">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent"></span>
                样本量：<span className="text-white">1000</span> 条记录
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent"></span>
                特征数：<span className="text-white">8</span> 个变量
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success"></span>
                无缺失值、无重复样本
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-3 flex items-center gap-2">
              <Table2 className="w-4 h-4 text-accent" />
              数据字段
            </h4>
            <ul className="space-y-2 text-text-muted text-sm">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                性别（Gender）
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                种族分组（Race/Ethnicity）
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                父母受教育程度
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                午餐类型、备考课程
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success"></span>
                数学、阅读、写作成绩
              </li>
            </ul>
          </div>
        </div>
        
        <div className="p-4 bg-surface-light/20 rounded-lg">
          <h3 className="font-semibold text-white mb-2">分析目标</h3>
          <ul className="text-text-muted text-sm space-y-1">
            <li>• 三门成绩的总体分布特征如何？</li>
            <li>• 不同群体之间是否存在稳定的成绩差异？</li>
            <li>• 这些差异是否具有统计显著性与实质意义？</li>
            <li>• 哪些变量值得在正式建模时纳入？</li>
            <li>• 是否存在信息泄露、异常值或结构性偏差等问题？</li>
          </ul>
        </div>
      </motion.section>

      {/* 目标泄露警告 */}
      <motion.section variants={itemVariants} className="glass-card p-6 border-warning/30">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-warning/20 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-warning" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-white mb-3">目标泄露问题</h3>
            <p className="text-text-muted mb-4">
              <strong className="text-warning">重要！</strong>不能将科目分数或其衍生变量（平均分、最低分）放入模型输入！
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  错误做法
                </h4>
                <p className="text-sm text-text-muted">使用 math score、reading score、writing score 来预测挂科</p>
              </div>
              <div className="bg-success/10 border border-success/30 rounded-lg p-4">
                <h4 className="font-semibold text-success mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  正确做法
                </h4>
                <p className="text-sm text-text-muted">仅使用学生背景信息（性别、父母教育水平等）做预测</p>
              </div>
            </div>
            <p className="text-text-muted mt-4 text-sm">
              <strong className="text-accent">原因：</strong>从学术上说，目标泄露会导致测试分数虚高，无法反映真实泛化能力；
              从业务上说，预警系统在真实落地时需要在最终成绩完全确定之前就给出风险提示。
            </p>
          </div>
        </div>
      </motion.section>

      {/* Dataset Overview */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Table2 className="w-5 h-5 text-accent" />
          数据集概览
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-surface-light/30 rounded-lg p-4">
            <div className="text-3xl font-bold text-accent">{datasetInfo.totalSamples}</div>
            <div className="text-sm text-text-muted">样本数量</div>
          </div>
          <div className="bg-surface-light/30 rounded-lg p-4">
            <div className="text-3xl font-bold text-blue-400">{datasetInfo.features}</div>
            <div className="text-sm text-text-muted">特征数量</div>
          </div>
          <div className="bg-surface-light/30 rounded-lg p-4">
            <div className="text-3xl font-bold text-purple-400">{datasetInfo.categoricalFeatures}</div>
            <div className="text-sm text-text-muted">分类特征</div>
          </div>
          <div className="bg-surface-light/30 rounded-lg p-4">
            <div className="text-3xl font-bold text-warning">{datasetInfo.numericalFeatures}</div>
            <div className="text-sm text-text-muted">数值特征</div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-surface-light/20 rounded-lg">
          <h3 className="font-semibold text-white mb-2">数据来源</h3>
          <p className="text-text-muted text-sm">
            本数据集来自Kaggle平台的"Student Performance in Mathematics"数据集，
            包含1000名学生的数学、阅读和写作成绩，以及性别、种族、父母教育水平、
            午餐类型和备考课程状态等人口统计学信息。
          </p>
        </div>
      </motion.section>

      {/* Data Quality */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-success" />
          数据质量审计结果
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-success/10 border border-success/30 rounded-lg p-4 text-center">
            <div className="text-4xl font-bold text-success">0</div>
            <div className="text-sm text-text-muted mt-2">缺失值</div>
          </div>
          <div className="bg-success/10 border border-success/30 rounded-lg p-4 text-center">
            <div className="text-4xl font-bold text-success">0</div>
            <div className="text-sm text-text-muted mt-2">重复样本</div>
          </div>
          <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 text-center">
            <div className="text-4xl font-bold text-warning">5-6</div>
            <div className="text-sm text-text-muted mt-2">统计异常值/列</div>
          </div>
          <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 text-center">
            <div className="text-4xl font-bold text-accent">100%</div>
            <div className="text-sm text-text-muted mt-2">数据完整</div>
          </div>
        </div>
        
        <div className="p-4 bg-warning/10 border border-warning/30 rounded-lg">
          <p className="text-sm text-text-muted">
            <strong className="text-warning">💡 提示：</strong>虽然发现少量统计异常值，但我们选择保留这些数据，
            仅做标记不做机械剔除，避免破坏数据的真实分布。
          </p>
        </div>
      </motion.section>

      {/* 数据预处理说明 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <Code className="w-5 h-5 text-accent" />
          数据预处理
        </h2>
        <p className="text-text-muted mb-6">
          建模前必须做标准化处理，把"文字表格"变成"模型能读懂的数字"：
        </p>
        
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <span className="text-blue-400 font-bold">1</span>
              </div>
              <h4 className="font-semibold text-white">类别特征编码</h4>
            </div>
            <p className="text-sm text-text-muted mb-3">
              用 LabelEncoder 把文字转为数字，比如性别男/女变成0/1
            </p>
            <div className="bg-surface-light/30 rounded p-2">
              <code className="text-xs text-accent">LabelEncoder</code>
            </div>
          </div>
          
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 font-bold">2</span>
              </div>
              <h4 className="font-semibold text-white">特征标准化</h4>
            </div>
            <p className="text-sm text-text-muted mb-3">
              用 StandardScaler 把所有特征缩放到同一尺度，保证模型稳定
            </p>
            <div className="bg-surface-light/30 rounded p-2">
              <code className="text-xs text-accent">StandardScaler</code>
            </div>
          </div>
          
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                <span className="text-green-400 font-bold">3</span>
              </div>
              <h4 className="font-semibold text-white">数据集划分</h4>
            </div>
            <p className="text-sm text-text-muted mb-3">
              按 8:2 分成训练集和测试集，保证结果可复现
            </p>
            <div className="bg-surface-light/30 rounded p-2">
              <code className="text-xs text-accent">train_test_split</code>
            </div>
          </div>
        </div>
        
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
          <p className="text-text-muted">
            <strong className="text-accent">简单说：</strong>
            这一步就是把"文字表格"变成"模型能读懂的数字"，是Python数据建模的必要准备。
          </p>
        </div>
      </motion.section>

      {/* 核心代码展示 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-accent" />
          核心代码
        </h2>
        
        <div className="flex gap-2 mb-4 flex-wrap">
          <button 
            onClick={() => setActiveTab('read')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'read' 
                ? 'bg-accent text-background' 
                : 'bg-surface-light/30 text-text-muted hover:text-white'
            }`}
          >
            数据读取
          </button>
          <button 
            onClick={() => setActiveTab('quality')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'quality' 
                ? 'bg-accent text-background' 
                : 'bg-surface-light/30 text-text-muted hover:text-white'
            }`}
          >
            质量检查
          </button>
          <button 
            onClick={() => setActiveTab('feature')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'feature' 
                ? 'bg-accent text-background' 
                : 'bg-surface-light/30 text-text-muted hover:text-white'
            }`}
          >
            特征构建
          </button>
        </div>
        
        <div className="bg-surface-light/30 rounded-lg overflow-hidden">
          <div className="bg-surface-light/50 px-4 py-2 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-text-muted text-sm ml-2">
              {activeTab === 'read' && 'data_processing.py'}
              {activeTab === 'quality' && 'data_quality.py'}
              {activeTab === 'feature' && 'feature_engineering.py'}
            </span>
          </div>
          <pre className="text-green-400 text-sm p-4 overflow-x-auto"><code>
            {activeTab === 'read' && `# 导入必要库
import numpy as np
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

# 读取数据
data = pd.read_csv('exams_exact.csv')
print(f'数据维度: {data.shape[0]} 行 × {data.shape[1]} 列')`}
            {activeTab === 'quality' && `# 数据质量检查
print('缺失值:', data.isnull().sum())
print('重复样本:', data.duplicated().sum())

# 字段重命名
data.rename(columns={
    'race/ethnicity': 'Race',
    'gender': 'Gender',
    'parental level of education': 'ParentsEducation'
}, inplace=True)`}
            {activeTab === 'feature' && `# 构造综合指标
data['AverageScore'] = (data['math score'] + data['reading score'] + data['writing score']) / 3
data['TotalScore'] = data['math score'] + data['reading score'] + data['writing score']

# 主成分分析
from sklearn.decomposition import PCA
pca = PCA(n_components=3, random_state=42)
X_pca = pca.fit_transform(X_scores_scaled)`}
          </code></pre>
        </div>
      </motion.section>

      {/* Feature Distribution */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <PieChart className="w-5 h-5 text-accent" />
          分类特征分布
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gender Distribution */}
          <div className="bg-surface-light/20 rounded-lg p-4">
            <h3 className="font-semibold text-white mb-4 text-center">性别分布</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RePieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {genderData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>

          {/* Race Distribution */}
          <div className="bg-surface-light/20 rounded-lg p-4">
            <h3 className="font-semibold text-white mb-4 text-center">种族/民族分布</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RePieChart>
                <Pie
                  data={raceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {raceData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>

          {/* Lunch Distribution */}
          <div className="bg-surface-light/20 rounded-lg p-4">
            <h3 className="font-semibold text-white mb-4 text-center">午餐类型分布</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RePieChart>
                <Pie
                  data={lunchData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {lunchData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>

          {/* Test Prep Distribution */}
          <div className="bg-surface-light/20 rounded-lg p-4">
            <h3 className="font-semibold text-white mb-4 text-center">备考课程状态</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RePieChart>
                <Pie
                  data={testPrepData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {testPrepData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Parental Education */}
        <div className="mt-6 bg-surface-light/20 rounded-lg p-4">
          <h3 className="font-semibold text-white mb-4 text-center">父母教育水平分布</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={educationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="value" fill="#2dd4bf" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.section>

      {/* Score Distribution */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-accent" />
          成绩分布
        </h2>
        <div className="bg-surface-light/20 rounded-lg p-4">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={scoreDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="range" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="math" name="数学" fill="#2dd4bf" />
              <Bar dataKey="reading" name="阅读" fill="#3b82f6" />
              <Bar dataKey="writing" name="写作" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-accent font-semibold">数学成绩</div>
            <div className="text-sm text-text-muted">均值: 67.81 ± 15.25</div>
          </div>
          <div>
            <div className="text-blue-400 font-semibold">阅读成绩</div>
            <div className="text-sm text-text-muted">均值: 70.38 ± 14.11</div>
          </div>
          <div>
            <div className="text-purple-400 font-semibold">写作成绩</div>
            <div className="text-sm text-text-muted">均值: 69.14 ± 15.03</div>
          </div>
        </div>
      </motion.section>

      {/* 描述性统计 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-accent" />
          描述性统计与信度效度
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-surface-light/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">📊 三门成绩统计</h3>
            <p className="text-text-muted text-sm mb-4">
              三门考试的平均分都在 70 分左右，其中阅读略高，数学略低。
              成绩分布呈现轻微左偏，说明高分样本相对更集中。
            </p>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-surface-light/30 rounded-lg">
                <span className="text-text-muted">数学平均分</span>
                <span className="font-semibold text-accent">67.81</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-surface-light/30 rounded-lg">
                <span className="text-text-muted">阅读平均分</span>
                <span className="font-semibold text-blue-400">70.38</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-surface-light/30 rounded-lg">
                <span className="text-text-muted">写作平均分</span>
                <span className="font-semibold text-purple-400">69.14</span>
              </div>
            </div>
            <div className="mt-4 p-4 bg-accent/10 rounded-lg border border-accent/30">
              <p className="text-sm text-text-muted">
                <strong className="text-accent">关键发现：</strong>三门成绩均值与中位数接近，整体分布较为对称，无极端偏态。
              </p>
            </div>
          </div>
          
          <div className="bg-surface-light/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">🔬 信度与效度</h3>
            <p className="text-text-muted text-sm mb-4">
              通过信度分析和主成分分析，验证了成绩测量的可靠性和有效性，
              为构建综合学业表现指标提供了依据。
            </p>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-surface-light/30 rounded-lg">
                <span className="text-text-muted">Cronbach&apos;s Alpha</span>
                <span className="font-semibold text-accent">0.943</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-surface-light/30 rounded-lg">
                <span className="text-text-muted">PCA第一主成分</span>
                <span className="font-semibold text-blue-400">90.08%</span>
              </div>
            </div>
            <div className="mt-4 p-4 bg-success/10 rounded-lg border border-success/30">
              <p className="text-sm text-text-muted">
                <strong className="text-success">结论：</strong>三科成绩具有极高的内部一致性，第一主成分可解释 90% 以上的方差。
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 探索性分析图表展示 - 整合前半部分内容 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-accent" />
            探索性分析图表
          </h2>
          
          {/* 筛选按钮 */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setImageFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                imageFilter === 'all'
                  ? 'bg-accent text-background'
                  : 'bg-surface-light/30 text-text-muted hover:text-white'
              }`}
            >
              <Filter className="w-4 h-4" />
              全部
            </button>
            <button
              onClick={() => setImageFilter('distribution')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                imageFilter === 'distribution'
                  ? 'bg-accent text-background'
                  : 'bg-surface-light/30 text-text-muted hover:text-white'
              }`}
            >
              分布分析
            </button>
            <button
              onClick={() => setImageFilter('correlation')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                imageFilter === 'correlation'
                  ? 'bg-accent text-background'
                  : 'bg-surface-light/30 text-text-muted hover:text-white'
              }`}
            >
              相关分析
            </button>
            <button
              onClick={() => setImageFilter('comparison')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                imageFilter === 'comparison'
                  ? 'bg-accent text-background'
                  : 'bg-surface-light/30 text-text-muted hover:text-white'
              }`}
            >
              组间对比
            </button>
          </div>
        </div>

        <p className="text-text-muted mb-6">
          以下图表展示了数据处理与探索性分析的完整过程，包括数据分布、相关性分析和组间对比等多个维度。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredImages.map((image) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-surface-light/20 rounded-lg overflow-hidden group"
            >
              <div className="p-4">
                <h3 className="font-semibold text-white mb-2">{image.title}</h3>
                <p className="text-sm text-text-muted mb-4">{image.desc}</p>
              </div>
              <div className="bg-white/5 p-4">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-contain rounded-lg"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      target.parentElement.innerHTML = '<div class="flex items-center justify-center h-64 text-text-muted">图片加载失败</div>';
                    }
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 核心业务洞察 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-accent" />
          核心业务洞察
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-500/10 border border-blue-500/30 p-6 rounded-lg">
            <div className="text-3xl mb-3">📉</div>
            <h4 className="font-semibold text-white mb-2">分数特征</h4>
            <p className="text-sm text-text-muted">三科分数与挂科呈强负相关，其中数学分数对挂科的影响最显著，阅读分数影响相对较小</p>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 p-6 rounded-lg">
            <div className="text-3xl mb-3">👥</div>
            <h4 className="font-semibold text-white mb-2">分类特征</h4>
            <p className="text-sm text-text-muted">父母教育水平越高、参加备考课程、标准午餐类型的学生挂科率更低</p>
          </div>
          <div className="bg-green-500/10 border border-green-500/30 p-6 rounded-lg">
            <div className="text-3xl mb-3">🔑</div>
            <h4 className="font-semibold text-white mb-2">衍生特征</h4>
            <p className="text-sm text-text-muted">三科最低分（min_score）是预测挂科的核心特征，平均分可有效反映学生整体表现</p>
          </div>
        </div>
      </motion.section>

      {/* Feature Descriptions */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4">特征说明</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-light">
                <th className="text-left py-3 px-4 text-text-muted font-medium">特征名称</th>
                <th className="text-left py-3 px-4 text-text-muted font-medium">类型</th>
                <th className="text-left py-3 px-4 text-text-muted font-medium">说明</th>
              </tr>
            </thead>
            <tbody>
              {featureDescriptions.map((feature, index) => (
                <tr key={index} className="border-b border-surface-light/50 last:border-0">
                  <td className="py-3 px-4 text-white font-medium">{feature.label}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      feature.type === 'categorical' 
                        ? 'bg-blue-500/20 text-blue-400' 
                        : feature.type === 'numerical'
                        ? 'bg-purple-500/20 text-purple-400'
                        : 'bg-success/20 text-success'
                    }`}>
                      {feature.type === 'categorical' ? '分类' : feature.type === 'numerical' ? '数值' : '目标'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text-muted text-sm">{feature.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>
    </motion.div>
  )
}
