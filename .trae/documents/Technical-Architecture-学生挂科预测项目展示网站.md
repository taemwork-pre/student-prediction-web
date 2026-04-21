# 学生挂科预测项目展示网站 - 技术架构文档

## 1. Architecture Design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[Local Model Integration]
    C --> D[Trained Ridge Model Coefficients]
    B --> E[Static Assets]
    E --> F[Visualization Images]
    E --> G[Code Snippets]

    subgraph "Frontend Layer"
        B
    end

    subgraph "Model Layer"
        C
        D
    end

    subgraph "Asset Layer"
        E
        F
        G
    end
```

## 2. Technology Description

- **Frontend**: React@18 + TypeScript@5 + Tailwind CSS@3 + Vite@5
- **Initialization Tool**: vite-init
- **UI Components**: shadcn/ui + Radix UI primitives
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **Code Highlighting**: Prism.js or react-syntax-highlighter
- **Backend**: None (纯前端实现，模型系数内嵌)

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| / | 首页 - 项目概述、核心指标展示 |
| /data | 数据探索 - 数据集介绍、特征分布可视化 |
| /training | 模型训练 - 算法介绍、代码展示 |
| /results | 结果分析 - 模型对比、可视化图表 |
| /predict | 交互预测 - 真实模型预测界面 |

## 4. Model Integration Strategy

### 4.1 Ridge Model Implementation

由于本项目是静态展示网站，无需后端服务，采用以下策略集成训练好的Ridge模型：

**方案**: 将Ridge模型的系数和截距直接嵌入前端代码

```typescript
// model/ridgeModel.ts
export interface StudentFeatures {
  gender: number;                    // 0: female, 1: male
  raceEthnicity: number;             // 0-4: Group A-E
  parentalEducation: number;         // 0-5: 高中到硕士
  lunch: number;                     // 0: free/reduced, 1: standard
  testPreparation: number;           // 0: none, 1: completed
  readingScore: number;              // 0-100
  writingScore: number;              // 0-100
}

export class RidgePredictor {
  // 标准化参数（来自训练数据）
  private means = [/* 各特征均值 */];
  private stds = [/* 各特征标准差 */];
  
  // Ridge模型系数（从Python模型导出）
  private coefficients = [/* 7个特征的系数 */];
  private intercept = /* 截距值 */;
  
  predict(features: StudentFeatures): number {
    // 1. 编码分类特征
    // 2. 标准化数值特征
    // 3. 计算预测值
    // 4. 返回数学成绩预测值
  }
}
```

### 4.2 模型参数导出

从Python notebook中提取以下参数：

```python
# 从训练好的Ridge模型导出参数
ridge_model = Ridge(alpha=1, max_iter=1000)
# ... 训练代码 ...

# 导出系数
coefficients = ridge_model.coef_
intercept = ridge_model.intercept_

# 导出标准化参数
means = scaler.mean_
stds = scaler.scale_

# 保存为JSON供前端使用
import json
model_params = {
    "coefficients": coefficients.tolist(),
    "intercept": float(intercept),
    "means": means.tolist(),
    "stds": stds.tolist()
}
```

## 5. Component Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx          # 左侧导航栏
│   │   ├── Header.tsx           # 顶部标题栏
│   │   └── PageContainer.tsx    # 页面容器
│   ├── home/
│   │   ├── HeroSection.tsx      # 首页Hero区域
│   │   ├── StatsCards.tsx       # 统计卡片
│   │   └── TeamSection.tsx      # 团队介绍
│   ├── data/
│   │   ├── DatasetInfo.tsx      # 数据集信息
│   │   ├── FeatureCharts.tsx    # 特征分布图表
│   │   └── ScoreDistribution.tsx # 成绩分布
│   ├── training/
│   │   ├── ModelCards.tsx       # 模型介绍卡片
│   │   └── CodeDisplay.tsx      # 代码展示组件
│   ├── results/
│   │   ├── ModelComparison.tsx  # 模型对比表格
│   │   ├── FeatureImportance.tsx # 特征重要性
│   │   └── ImageGallery.tsx     # 可视化图片画廊
│   └── predict/
│       ├── PredictionForm.tsx   # 预测表单
│       └── ResultDisplay.tsx    # 结果展示
├── model/
│   └── ridgePredictor.ts        # Ridge预测器实现
├── data/
│   ├── modelResults.ts          # 模型结果数据
│   └── visualizations.ts        # 可视化资源路径
├── pages/
│   ├── Home.tsx
│   ├── DataExploration.tsx
│   ├── ModelTraining.tsx
│   ├── Results.tsx
│   └── Prediction.tsx
├── App.tsx
└── main.tsx
```

## 6. State Management

使用React Hooks进行状态管理：

```typescript
// 预测页面状态
interface PredictionState {
  features: StudentFeatures;
  prediction: number | null;
  isLoading: boolean;
  error: string | null;
}

// 使用useReducer管理复杂状态
const predictionReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_FEATURE':
      return { ...state, features: { ...state.features, ...action.payload } };
    case 'PREDICT':
      return { ...state, prediction: action.payload };
    // ...
  }
};
```

## 7. File Organization

```
项目根目录/
├── public/
│   └── images/
│       ├── feature-importance.png
│       ├── pca-clustering.png
│       ├── shap-global.png
│       ├── shap-case.png
│       ├── roi-curve.png
│       ├── math-score-importance.png
│       ├── reading-score-importance.png
│       └── writing-score-importance.png
├── src/
│   ├── assets/
│   │   └── code-snippets/
│   │       ├── data-preprocessing.py
│   │       ├── model-training.py
│   │       └── evaluation.py
│   └── ...（见Component Structure）
├── .trae/
│   └── documents/
│       ├── PRD-学生挂科预测项目展示网站.md
│       └── Technical-Architecture-学生挂科预测项目展示网站.md
└── package.json
```

## 8. Key Implementation Details

### 8.1 模型预测实现

```typescript
// 预测逻辑
const predictMathScore = (features: StudentFeatures): number => {
  const predictor = new RidgePredictor();
  const prediction = predictor.predict(features);
  
  // 限制在0-100范围内
  return Math.max(0, Math.min(100, prediction));
};

// 挂科风险判断
const getRiskLevel = (score: number): 'low' | 'medium' | 'high' => {
  if (score >= 60) return 'low';
  if (score >= 40) return 'medium';
  return 'high';
};
```

### 8.2 响应式设计

```css
/* Tailwind配置 */
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#1e3a5f',
        accent: '#2dd4bf',
        warning: '#f59e0b',
        background: '#0f172a',
        text: '#e2e8f0',
      },
      screens: {
        'presentation': '1280px',
        'laptop': '1024px',
        'tablet': '768px',
      }
    }
  }
}
```

### 8.3 性能优化

- 图片懒加载（React.lazy + Suspense）
- 代码分割（按路由分割）
- 静态资源CDN部署（可选）
- 预测计算使用Web Worker（避免UI阻塞）

## 9. Development Commands

```bash
# 初始化项目
npm create vite@latest student-prediction-web -- --template react-ts

# 安装依赖
cd student-prediction-web
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 安装UI组件库
npm install framer-motion lucide-react recharts
npm install -D @types/node

# 开发服务器
npm run dev

# 构建
npm run build

# 预览
npm run preview
```

## 10. Deployment

- **静态托管**: GitHub Pages / Vercel / Netlify
- **构建输出**: `dist/` 目录
- **基础路径**: 根据部署平台配置 `base` 参数
