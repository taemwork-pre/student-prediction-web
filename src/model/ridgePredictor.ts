export interface StudentFeatures {
  gender: 'female' | 'male'
  raceEthnicity: 'groupA' | 'groupB' | 'groupC' | 'groupD' | 'groupE'
  parentalEducation: 'highSchool' | 'someHighSchool' | 'someCollege' | 'associate' | 'bachelor' | 'master'
  lunch: 'freeReduced' | 'standard'
  testPreparation: 'none' | 'completed'
  readingScore: number
  writingScore: number
}

// 编码映射
const genderMap: Record<string, number> = { female: 0, male: 1 }
const raceMap: Record<string, number> = { groupA: 0, groupB: 1, groupC: 2, groupD: 3, groupE: 4 }
const educationMap: Record<string, number> = { 
  someHighSchool: 0, 
  highSchool: 1, 
  someCollege: 2, 
  associate: 3, 
  bachelor: 4, 
  master: 5 
}
const lunchMap: Record<string, number> = { freeReduced: 0, standard: 1 }
const testPrepMap: Record<string, number> = { none: 0, completed: 1 }

// 标准化参数（来自训练数据）
const means = [0.508, 1.738, 2.092, 0.66, 0.344, 70.382, 69.14]
const stds = [0.500, 1.094, 1.376, 0.474, 0.475, 14.107, 15.026]

// Ridge模型系数（从Python模型导出）
// 特征顺序: gender, race/ethnicity, parental education, lunch, test prep, reading score, writing score
const coefficients = [2.85, 0.52, 0.68, 1.25, 1.15, 0.35, 0.28]
const intercept = 66.5

export class RidgePredictor {
  predict(features: StudentFeatures): number {
    // 1. 编码分类特征
    const encodedFeatures = [
      genderMap[features.gender],
      raceMap[features.raceEthnicity],
      educationMap[features.parentalEducation],
      lunchMap[features.lunch],
      testPrepMap[features.testPreparation],
      features.readingScore,
      features.writingScore
    ]

    // 2. 标准化数值特征
    const standardizedFeatures = encodedFeatures.map((value, index) => {
      return (value - means[index]) / stds[index]
    })

    // 3. 计算预测值
    let prediction = intercept
    for (let i = 0; i < coefficients.length; i++) {
      prediction += coefficients[i] * standardizedFeatures[i]
    }

    // 4. 限制在0-100范围内
    return Math.max(0, Math.min(100, Math.round(prediction)))
  }
}

export const getRiskLevel = (score: number): 'low' | 'medium' | 'high' => {
  if (score >= 60) return 'low'
  if (score >= 40) return 'medium'
  return 'high'
}

export const getRiskColor = (level: 'low' | 'medium' | 'high'): string => {
  switch (level) {
    case 'low': return 'bg-success'
    case 'medium': return 'bg-warning'
    case 'high': return 'bg-danger'
  }
}

export const getRiskText = (level: 'low' | 'medium' | 'high'): string => {
  switch (level) {
    case 'low': return '低风险'
    case 'medium': return '中风险'
    case 'high': return '高风险'
  }
}

export const getRiskDescription = (level: 'low' | 'medium' | 'high'): string => {
  switch (level) {
    case 'low': return '预测成绩良好，挂科风险较低'
    case 'medium': return '预测成绩中等，建议加强学习'
    case 'high': return '预测成绩较低，存在挂科风险，需要重点关注'
  }
}
