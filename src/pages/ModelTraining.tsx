import { motion } from 'framer-motion'
import { 
  Brain, 
  Code2, 
  GitBranch,
  Layers,
  Zap,
  Target,
  Cpu,
  GitCompare,
  AlertCircle,
  CheckCircle2,
  BarChart3
} from 'lucide-react'
import { modelResults, codeSnippets } from '../data/modelResults'
import { useEffect, useRef } from 'react'
import Prism from 'prismjs'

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

const modelIcons: Record<string, React.ReactNode> = {
  linear: <Target className="w-6 h-6" />,
  ensemble: <Layers className="w-6 h-6" />,
  svm: <Cpu className="w-6 h-6" />
}

const modelColors: Record<string, string> = {
  linear: 'from-blue-500 to-cyan-500',
  ensemble: 'from-purple-500 to-pink-500',
  svm: 'from-orange-500 to-red-500'
}

function CodeBlock({ code, language, title }: { code: string; language: string; title: string }) {
  const codeRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current)
    }
  }, [code])

  return (
    <div className="code-block">
      <div className="code-header">
        <span className="text-sm text-text-muted">{title}</span>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-danger"></div>
          <div className="w-3 h-3 rounded-full bg-warning"></div>
          <div className="w-3 h-3 rounded-full bg-success"></div>
        </div>
      </div>
      <div className="code-content">
        <pre className="!bg-transparent !m-0 !p-0">
          <code ref={codeRef} className={`language-${language}`}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  )
}

export default function ModelTraining() {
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
          <Brain className="w-8 h-8 text-accent" />
          模型训练
        </h1>
        <p className="section-subtitle">
          双任务并行架构、多模型对比与交叉验证
        </p>
      </motion.div>

      {/* 两阶段建模说明 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <GitCompare className="w-5 h-5 text-accent" />
          两阶段建模架构
        </h2>
        
        {/* 第一阶段 */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold">1</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">第一阶段：成绩回归预测</h3>
              <p className="text-text-muted text-sm">连续分数预测</p>
            </div>
          </div>
          
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6 mb-4">
            <p className="text-text-muted text-sm mb-4">
              先进行连续分数预测，分别预测数学、阅读、写作三科成绩。使用7种模型进行对比，
              评估指标包括MAE、RMSE、R²，采用5折交叉验证保证结果可靠。
            </p>
            
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-surface-light/30 rounded-lg p-3 text-center">
                <div className="text-accent font-semibold">数学预测</div>
                <div className="text-xs text-text-muted">R²≈0.87, RMSE≈5.37</div>
              </div>
              <div className="bg-surface-light/30 rounded-lg p-3 text-center">
                <div className="text-accent font-semibold">阅读预测</div>
                <div className="text-xs text-text-muted">R²≈0.92, RMSE≈4.10</div>
              </div>
              <div className="bg-surface-light/30 rounded-lg p-3 text-center">
                <div className="text-accent font-semibold">写作预测</div>
                <div className="text-xs text-text-muted">R²≈0.94, RMSE≈3.54</div>
              </div>
            </div>
            
            <div className="bg-warning/10 border border-warning/30 rounded-lg p-4">
              <p className="text-sm text-text-muted">
                <strong className="text-warning">⚠️ 关键问题：</strong>发现数据泄露！
                因为我们把阅读、写作成绩放进特征预测数学，现实中这些都是未知信息，模型不可落地。
              </p>
            </div>
          </div>
          
          <div className="bg-success/10 border border-success/30 rounded-lg p-4">
            <p className="text-sm text-text-muted">
              <strong className="text-success">✓ 优化方案：</strong>
              只保留学生背景特征，删除所有科目分数，重新建模。优化后R²降到0.24，
              这才是真实、可落地的预测效果。
            </p>
          </div>
        </div>
        
        {/* 第二阶段 */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold">2</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">第二阶段：挂科风险分类</h3>
              <p className="text-text-muted text-sm">风险预警模型</p>
            </div>
          </div>
          
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-6">
            <p className="text-text-muted text-sm mb-4">
              回归预测分数不够实用，我们转向教育真正需要的任务：挂科预警。
              定义挂科为&lt;60分记为1，及格记为0。任务升级为：任意一科挂科就算风险，更贴合学校管理需求。
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-surface-light/30 rounded-lg p-3">
                <div className="text-white font-semibold mb-2">基础结果</div>
                <ul className="text-xs text-text-muted space-y-1">
                  <li>• 准确率≈65%-66%</li>
                  <li>• AUC≈0.63-0.66</li>
                  <li>• 但召回率偏低，只有40%左右</li>
                </ul>
              </div>
              <div className="bg-surface-light/30 rounded-lg p-3">
                <div className="text-white font-semibold mb-2">优化措施</div>
                <ul className="text-xs text-text-muted space-y-1">
                  <li>• 设置类别权重，关注挂科样本</li>
                  <li>• 降低分类阈值，从0.5调到0.35</li>
                  <li>• 挂科召回率从42%提升到86%</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
              <p className="text-sm text-text-muted">
                <strong className="text-accent">✓ 优化效果：</strong>
                宁可多预警，不错放过一个高风险学生。这才是教育预警场景需要的模型。
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 特征编码方案 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-accent" />
          特征编码方案
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-5">
            <h4 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              不推荐：LabelEncoder
            </h4>
            <p className="text-sm text-text-muted">
              会人为制造大小关系，例如 "male=1，female=0" 或 "group A=0，group B=1，group C=2" 并不符合真实含义
            </p>
          </div>
          <div className="bg-success/10 border border-success/30 rounded-lg p-5">
            <h4 className="font-semibold text-success mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              推荐：OneHotEncoder
            </h4>
            <p className="text-sm text-text-muted">
              把每个类别展开为独立的 0/1 特征，更适合逻辑回归、随机森林和 XGBoost 等模型
            </p>
          </div>
        </div>
      </motion.section>

      {/* Model Cards */}
      <motion.section variants={itemVariants}>
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-accent" />
          算法选择（7种模型对比）
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modelResults.map((model, index) => (
            <motion.div
              key={model.name}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className={`glass-card p-5 relative overflow-hidden group ${
                index === 0 ? 'border-accent/50' : ''
              }`}
            >
              {index === 0 && (
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 bg-success/20 text-success text-xs rounded-full font-medium">
                    最佳
                  </span>
                </div>
              )}
              
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${modelColors[model.type]} flex items-center justify-center text-white`}>
                  {modelIcons[model.type]}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{model.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    model.type === 'linear' 
                      ? 'bg-blue-500/20 text-blue-400' 
                      : model.type === 'ensemble'
                      ? 'bg-purple-500/20 text-purple-400'
                      : 'bg-orange-500/20 text-orange-400'
                  }`}>
                    {model.type === 'linear' ? '线性模型' : model.type === 'ensemble' ? '集成学习' : '支持向量机'}
                  </span>
                </div>
              </div>
              
              <p className="text-sm text-text-muted mb-4">{model.description}</p>
              
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-surface-light/30 rounded p-2">
                  <div className="text-accent font-semibold">{model.r2.toFixed(2)}</div>
                  <div className="text-xs text-text-muted">R² Score</div>
                </div>
                <div className="bg-surface-light/30 rounded p-2">
                  <div className="text-accent font-semibold">{model.mae.toFixed(2)}</div>
                  <div className="text-xs text-text-muted">MAE</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 三类模型对比说明 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <GitCompare className="w-5 h-5 text-accent" />
          三类模型对比
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-5">
            <div className="text-3xl mb-3">📈</div>
            <h4 className="font-semibold text-white mb-2">逻辑回归 / Ridge / Lasso</h4>
            <p className="text-sm text-text-muted mb-3">代表可解释性较强的线性模型，适合需要解释决策依据的场景</p>
            <div className="text-xs text-accent">✨ 可解释性高、训练快</div>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-5">
            <div className="text-3xl mb-3">🌲</div>
            <h4 className="font-semibold text-white mb-2">随机森林 / XGBoost / CatBoost</h4>
            <p className="text-sm text-text-muted mb-3">代表非线性集成模型，鲁棒性强，适合处理复杂特征关系</p>
            <div className="text-xs text-purple-400">✨ 抗过拟合、鲁棒性强</div>
          </div>
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-5">
            <div className="text-3xl mb-3">🎯</div>
            <h4 className="font-semibold text-white mb-2">SVR</h4>
            <p className="text-sm text-text-muted mb-3">代表支持向量机模型，适合非线性关系建模</p>
            <div className="text-xs text-orange-400">✨ 适合非线性数据</div>
          </div>
        </div>
      </motion.section>

      {/* Cross Validation */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-accent" />
          交叉验证策略
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-white mb-3">5折交叉验证</h3>
            <p className="text-text-muted text-sm mb-4">
              为了评估模型的泛化能力并减少过拟合风险，我们采用5折交叉验证（5-Fold Cross Validation）。
              数据集被分成5个子集，每次使用4个子集训练，1个子集验证，重复5次确保每个子集都作为验证集一次。
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-text-muted">减少模型方差，提高稳定性</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-text-muted">更可靠的性能评估</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-text-muted">充分利用有限数据</span>
              </div>
            </div>
          </div>
          <div className="bg-surface-light/20 rounded-lg p-4">
            <h3 className="font-semibold text-white mb-3">评估指标</h3>
            <div className="space-y-3">
              <div className="p-3 bg-surface-light/30 rounded">
                <div className="font-medium text-white">MAE - 平均绝对误差</div>
                <div className="text-xs text-text-muted">预测值与真实值差值的绝对值平均</div>
              </div>
              <div className="p-3 bg-surface-light/30 rounded">
                <div className="font-medium text-white">MSE - 均方误差</div>
                <div className="text-xs text-text-muted">预测值与真实值差值平方的平均</div>
              </div>
              <div className="p-3 bg-surface-light/30 rounded">
                <div className="font-medium text-white">RMSE - 均方根误差</div>
                <div className="text-xs text-text-muted">MSE的平方根，与目标变量同量纲</div>
              </div>
              <div className="p-3 bg-surface-light/30 rounded">
                <div className="font-medium text-white">R² Score - 决定系数</div>
                <div className="text-xs text-text-muted">模型解释数据方差的比例，越接近1越好</div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 关键评估指标说明 */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-accent" />
          关键评估指标（分类任务）
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-5 text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-2">Recall</div>
            <div className="text-sm text-white font-medium">召回率</div>
            <p className="text-xs text-text-muted mt-2">模型能抓住多少真正有风险学生</p>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-5 text-center">
            <div className="text-2xl font-bold text-purple-400 mb-2">F1</div>
            <div className="text-sm text-white font-medium">F1 分数</div>
            <p className="text-xs text-text-muted mt-2">平衡 Recall 与 Precision，选最终模型</p>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-5 text-center">
            <div className="text-2xl font-bold text-blue-400 mb-2">ROC_AUC</div>
            <div className="text-sm text-white font-medium">ROC AUC</div>
            <p className="text-xs text-text-muted mt-2">反映模型区分正负类的能力</p>
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-5 text-center">
            <div className="text-2xl font-bold text-green-400 mb-2">PR_AUC</div>
            <div className="text-sm text-white font-medium">PR AUC</div>
            <p className="text-xs text-text-muted mt-2">适合不平衡数据，评估预警任务</p>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-surface-light/30 rounded-lg">
          <p className="text-sm text-text-muted">
            <strong className="text-accent">💡 说明：</strong>在预警系统中，Accuracy 往往不是最重要指标。真正关键的是 Recall 和 F1，
            原因是如果正类比例本来就较低，模型即便总是预测"不挂科"，也可能得到不算低的 Accuracy，但这对业务没有帮助。
          </p>
        </div>
      </motion.section>

      {/* Code Snippets */}
      <motion.section variants={itemVariants}>
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-accent" />
          核心代码
        </h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-white mb-3">1. 数据预处理</h3>
            <CodeBlock 
              code={codeSnippets.dataPreprocessing}
              language="python"
              title="data_preprocessing.py"
            />
          </div>

          <div>
            <h3 className="text-lg font-medium text-white mb-3">2. 模型训练</h3>
            <CodeBlock 
              code={codeSnippets.modelTraining}
              language="python"
              title="model_training.py"
            />
          </div>

          <div>
            <h3 className="text-lg font-medium text-white mb-3">3. 模型评估</h3>
            <CodeBlock 
              code={codeSnippets.evaluation}
              language="python"
              title="evaluation.py"
            />
          </div>

          <div>
            <h3 className="text-lg font-medium text-white mb-3">4. 多目标变量训练</h3>
            <CodeBlock 
              code={codeSnippets.multiTarget}
              language="python"
              title="multi_target_training.py"
            />
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}
