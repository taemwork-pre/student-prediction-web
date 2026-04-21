import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calculator, 
  AlertCircle,
  CheckCircle2,
  Info,
  Sparkles
} from 'lucide-react'
import { 
  StudentFeatures, 
  RidgePredictor, 
  getRiskLevel, 
  getRiskColor,
  getRiskText,
  getRiskDescription
} from '../model/ridgePredictor'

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

export default function Prediction() {
  const [features, setFeatures] = useState<StudentFeatures>({
    gender: 'female',
    raceEthnicity: 'groupC',
    parentalEducation: 'someCollege',
    lunch: 'standard',
    testPreparation: 'none',
    readingScore: 70,
    writingScore: 70
  })
  
  const [prediction, setPrediction] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)

  const predictor = new RidgePredictor()

  const handlePredict = () => {
    const result = predictor.predict(features)
    setPrediction(result)
    setShowResult(true)
  }

  const handleReset = () => {
    setFeatures({
      gender: 'female',
      raceEthnicity: 'groupC',
      parentalEducation: 'someCollege',
      lunch: 'standard',
      testPreparation: 'none',
      readingScore: 70,
      writingScore: 70
    })
    setPrediction(null)
    setShowResult(false)
  }

  const riskLevel = prediction !== null ? getRiskLevel(prediction) : null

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
          <Calculator className="w-8 h-8 text-accent" />
          交互预测
        </h1>
        <p className="section-subtitle">
          使用训练好的Ridge模型预测学生数学成绩，体验真实的Python数据建模预测功能
        </p>
      </motion.div>

      {/* Info Banner */}
      <motion.div variants={itemVariants} className="glass-card p-4 border-accent/30">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-accent mt-0.5" />
          <div>
            <h3 className="font-semibold text-white mb-1">使用说明</h3>
            <p className="text-sm text-text-muted">
              在下方表单中输入学生的各项特征，系统将使用训练好的Ridge模型（准确率最高）
              预测该学生的数学成绩。若预测成绩低于60分，系统将提示挂科风险。
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <motion.section variants={itemVariants} className="glass-card p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            学生特征输入
          </h2>

          <div className="space-y-5">
            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                性别
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['female', 'male'].map((value) => (
                  <button
                    key={value}
                    onClick={() => setFeatures({ ...features, gender: value as 'female' | 'male' })}
                    className={`px-4 py-3 rounded-lg border transition-all ${
                      features.gender === value
                        ? 'border-accent bg-accent/20 text-white'
                        : 'border-surface-light bg-surface-light/30 text-text-muted hover:border-accent/50'
                    }`}
                  >
                    {value === 'female' ? '女性' : '男性'}
                  </button>
                ))}
              </div>
            </div>

            {/* Race/Ethnicity */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                种族/民族
              </label>
              <select
                value={features.raceEthnicity}
                onChange={(e) => setFeatures({ ...features, raceEthnicity: e.target.value as any })}
                className="w-full px-4 py-3 rounded-lg bg-surface-light/30 border border-surface-light text-white focus:border-accent focus:outline-none"
              >
                <option value="groupA">Group A</option>
                <option value="groupB">Group B</option>
                <option value="groupC">Group C</option>
                <option value="groupD">Group D</option>
                <option value="groupE">Group E</option>
              </select>
            </div>

            {/* Parental Education */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                父母教育水平
              </label>
              <select
                value={features.parentalEducation}
                onChange={(e) => setFeatures({ ...features, parentalEducation: e.target.value as any })}
                className="w-full px-4 py-3 rounded-lg bg-surface-light/30 border border-surface-light text-white focus:border-accent focus:outline-none"
              >
                <option value="someHighSchool">部分高中</option>
                <option value="highSchool">高中毕业</option>
                <option value="someCollege">部分大学</option>
                <option value="associate">副学士学位</option>
                <option value="bachelor">学士学位</option>
                <option value="master">硕士学位</option>
              </select>
            </div>

            {/* Lunch */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                午餐类型 <span className="text-text-muted text-xs">（反映经济状况）</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'standard', label: '标准' },
                  { value: 'freeReduced', label: '免费/减免' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFeatures({ ...features, lunch: option.value as any })}
                    className={`px-4 py-3 rounded-lg border transition-all ${
                      features.lunch === option.value
                        ? 'border-accent bg-accent/20 text-white'
                        : 'border-surface-light bg-surface-light/30 text-text-muted hover:border-accent/50'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Test Preparation */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                备考课程状态
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'none', label: '未完成' },
                  { value: 'completed', label: '已完成' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setFeatures({ ...features, testPreparation: option.value as any })}
                    className={`px-4 py-3 rounded-lg border transition-all ${
                      features.testPreparation === option.value
                        ? 'border-accent bg-accent/20 text-white'
                        : 'border-surface-light bg-surface-light/30 text-text-muted hover:border-accent/50'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Reading Score */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                阅读成绩: <span className="text-accent">{features.readingScore}</span> 分
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={features.readingScore}
                onChange={(e) => setFeatures({ ...features, readingScore: parseInt(e.target.value) })}
                className="w-full h-2 bg-surface-light rounded-lg appearance-none cursor-pointer accent-accent"
              />
              <div className="flex justify-between text-xs text-text-muted mt-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            {/* Writing Score */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                写作成绩: <span className="text-accent">{features.writingScore}</span> 分
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={features.writingScore}
                onChange={(e) => setFeatures({ ...features, writingScore: parseInt(e.target.value) })}
                className="w-full h-2 bg-surface-light rounded-lg appearance-none cursor-pointer accent-accent"
              />
              <div className="flex justify-between text-xs text-text-muted mt-1">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handlePredict}
                className="flex-1 btn-accent flex items-center justify-center gap-2"
              >
                <Calculator className="w-5 h-5" />
                预测成绩
              </button>
              <button
                onClick={handleReset}
                className="px-6 py-3 border border-surface-light rounded-lg text-text-muted hover:text-white hover:border-accent transition-all"
              >
                重置
              </button>
            </div>
          </div>
        </motion.section>

        {/* Result Display */}
        <motion.section variants={itemVariants}>
          {showResult && prediction !== null ? (
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-6">预测结果</h2>
              
              {/* Score Display */}
              <div className="text-center mb-8">
                <div className="text-6xl font-bold gradient-text mb-2">
                  {prediction}
                </div>
                <div className="text-text-muted">预测数学成绩</div>
              </div>

              {/* Risk Level */}
              <div className={`p-4 rounded-lg border mb-6 ${
                riskLevel === 'low' 
                  ? 'bg-success/10 border-success/30' 
                  : riskLevel === 'medium'
                  ? 'bg-warning/10 border-warning/30'
                  : 'bg-danger/10 border-danger/30'
              }`}>
                <div className="flex items-center gap-3 mb-2">
                  {riskLevel === 'low' ? (
                    <CheckCircle2 className="w-6 h-6 text-success" />
                  ) : (
                    <AlertCircle className={`w-6 h-6 ${
                      riskLevel === 'medium' ? 'text-warning' : 'text-danger'
                    }`} />
                  )}
                  <div>
                    <div className={`font-semibold ${
                      riskLevel === 'low' 
                        ? 'text-success' 
                        : riskLevel === 'medium'
                        ? 'text-warning'
                        : 'text-danger'
                    }`}>
                      挂科风险：{getRiskText(riskLevel!)}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-text-muted">
                  {getRiskDescription(riskLevel!)}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-text-muted">成绩分布</span>
                  <span className="text-white">{prediction}/100</span>
                </div>
                <div className="h-3 bg-surface-light rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${getRiskColor(riskLevel!)}`}
                    style={{ width: `${prediction}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-text-muted mt-2">
                  <span>0</span>
                  <span className="text-warning">60（及格线）</span>
                  <span>100</span>
                </div>
              </div>

              {/* Model Info */}
              <div className="p-4 bg-surface-light/20 rounded-lg">
                <h4 className="font-semibold text-white mb-2">模型信息</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-muted">算法</span>
                    <span className="text-white">Ridge回归</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">R² Score</span>
                    <span className="text-accent">0.87</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">MAE</span>
                    <span className="text-accent">4.47</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-6 h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-surface-light/50 flex items-center justify-center mb-4">
                <Calculator className="w-10 h-10 text-text-muted" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">等待预测</h3>
              <p className="text-text-muted max-w-xs">
                在左侧表单中输入学生特征，点击"预测成绩"按钮查看预测结果
              </p>
            </div>
          )}
        </motion.section>
      </div>

      {/* Feature Importance Note */}
      <motion.section variants={itemVariants} className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4">特征影响说明</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-surface-light/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-accent"></div>
              <span className="font-medium text-white">高影响特征</span>
            </div>
            <p className="text-sm text-text-muted">
              性别、午餐类型、备考课程状态对数学成绩预测影响最大
            </p>
          </div>
          <div className="p-4 bg-surface-light/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-blue-400"></div>
              <span className="font-medium text-white">中等影响特征</span>
            </div>
            <p className="text-sm text-text-muted">
              父母教育水平、种族/民族对成绩有一定影响
            </p>
          </div>
          <div className="p-4 bg-surface-light/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-purple-400"></div>
              <span className="font-medium text-white">辅助特征</span>
            </div>
            <p className="text-sm text-text-muted">
              阅读成绩和写作成绩作为相关学科成绩辅助预测
            </p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}
