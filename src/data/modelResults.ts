import { getImagePath } from '../utils/imageUtils'

export interface ModelResult {
  name: string
  mae: number
  mse: number
  rmse: number
  r2: number
  type: 'linear' | 'ensemble' | 'svm'
  description: string
}

// 数学成绩预测模型结果
export const mathModelResults: ModelResult[] = [
  {
    name: 'Ridge',
    mae: 4.47,
    mse: 30.76,
    rmse: 5.54,
    r2: 0.87,
    type: 'linear',
    description: 'L2正则化线性回归，表现最佳'
  },
  {
    name: 'LinearRegression',
    mae: 4.26,
    mse: 28.86,
    rmse: 5.37,
    r2: 0.87,
    type: 'linear',
    description: '普通最小二乘线性回归'
  },
  {
    name: 'CatBoost',
    mae: 4.73,
    mse: 35.26,
    rmse: 5.94,
    r2: 0.85,
    type: 'ensemble',
    description: '梯度提升决策树，对分类特征处理优秀'
  },
  {
    name: 'Lasso',
    mae: 4.88,
    mse: 36.63,
    rmse: 6.05,
    r2: 0.84,
    type: 'linear',
    description: 'L1正则化线性回归，具有特征选择能力'
  },
  {
    name: 'RandomForest',
    mae: 4.84,
    mse: 36.98,
    rmse: 6.08,
    r2: 0.84,
    type: 'ensemble',
    description: '随机森林，集成学习方法'
  },
  {
    name: 'XGBoost',
    mae: 5.18,
    mse: 43.64,
    rmse: 6.61,
    r2: 0.81,
    type: 'ensemble',
    description: '极端梯度提升，高效灵活'
  },
  {
    name: 'SVR',
    mae: 5.37,
    mse: 49.52,
    rmse: 7.04,
    r2: 0.79,
    type: 'svm',
    description: '支持向量回归，适合非线性关系'
  }
]

// 阅读成绩预测模型结果
export const readingModelResults: ModelResult[] = [
  {
    name: 'Ridge',
    mae: 3.31,
    mse: 16.84,
    rmse: 4.10,
    r2: 0.92,
    type: 'linear',
    description: 'L2正则化线性回归，表现最佳'
  },
  {
    name: 'CatBoost',
    mae: 3.49,
    mse: 18.73,
    rmse: 4.33,
    r2: 0.91,
    type: 'ensemble',
    description: '梯度提升决策树'
  },
  {
    name: 'Lasso',
    mae: 3.49,
    mse: 18.94,
    rmse: 4.35,
    r2: 0.90,
    type: 'linear',
    description: 'L1正则化线性回归'
  },
  {
    name: 'RandomForest',
    mae: 3.61,
    mse: 19.85,
    rmse: 4.46,
    r2: 0.90,
    type: 'ensemble',
    description: '随机森林'
  },
  {
    name: 'XGBoost',
    mae: 3.94,
    mse: 23.58,
    rmse: 4.86,
    r2: 0.88,
    type: 'ensemble',
    description: '极端梯度提升'
  },
  {
    name: 'SVR',
    mae: 4.38,
    mse: 32.91,
    rmse: 5.74,
    r2: 0.83,
    type: 'svm',
    description: '支持向量回归'
  }
]

// 写作成绩预测模型结果
export const writingModelResults: ModelResult[] = [
  {
    name: 'Ridge',
    mae: 3.02,
    mse: 14.33,
    rmse: 3.78,
    r2: 0.94,
    type: 'linear',
    description: 'L2正则化线性回归，表现最佳'
  },
  {
    name: 'CatBoost',
    mae: 3.16,
    mse: 15.49,
    rmse: 3.94,
    r2: 0.93,
    type: 'ensemble',
    description: '梯度提升决策树'
  },
  {
    name: 'RandomForest',
    mae: 3.32,
    mse: 17.05,
    rmse: 4.13,
    r2: 0.92,
    type: 'ensemble',
    description: '随机森林'
  },
  {
    name: 'XGBoost',
    mae: 3.45,
    mse: 18.42,
    rmse: 4.29,
    r2: 0.92,
    type: 'ensemble',
    description: '极端梯度提升'
  },
  {
    name: 'Lasso',
    mae: 3.41,
    mse: 18.27,
    rmse: 4.27,
    r2: 0.92,
    type: 'linear',
    description: 'L1正则化线性回归'
  },
  {
    name: 'SVR',
    mae: 4.13,
    mse: 31.40,
    rmse: 5.60,
    r2: 0.86,
    type: 'svm',
    description: '支持向量回归'
  }
]

export const modelResults = mathModelResults

export const datasetInfo = {
  totalSamples: 1000,
  features: 8,
  categoricalFeatures: 5,
  numericalFeatures: 3,
  targetVariable: '数学/阅读/写作成绩',
  scoreRange: '0-100分'
}

export const featureDescriptions = [
  {
    name: 'gender',
    label: '性别',
    type: 'categorical',
    description: '学生性别（男/女）',
    distribution: { female: 492, male: 508 }
  },
  {
    name: 'race/ethnicity',
    label: '种族/民族',
    type: 'categorical',
    description: '学生种族分组（A-E组）',
    distribution: { groupA: 79, groupB: 198, groupC: 323, groupD: 257, groupE: 143 }
  },
  {
    name: 'parental education',
    label: '父母教育水平',
    type: 'categorical',
    description: '父母最高学历',
    distribution: { 
      someHighSchool: 177, 
      highSchool: 215, 
      someCollege: 224, 
      associate: 204, 
      bachelor: 105, 
      master: 75 
    }
  },
  {
    name: 'lunch',
    label: '午餐类型',
    type: 'categorical',
    description: '午餐费用类型（反映经济状况）',
    distribution: { freeReduced: 340, standard: 660 }
  },
  {
    name: 'test preparation',
    label: '备考课程',
    type: 'categorical',
    description: '是否完成备考课程',
    distribution: { none: 656, completed: 344 }
  },
  {
    name: 'reading score',
    label: '阅读成绩',
    type: 'numerical',
    description: '阅读考试成绩（0-100分）',
    stats: { mean: 70.38, std: 14.11, min: 25, max: 100 }
  },
  {
    name: 'writing score',
    label: '写作成绩',
    type: 'numerical',
    description: '写作考试成绩（0-100分）',
    stats: { mean: 69.14, std: 15.03, min: 15, max: 100 }
  },
  {
    name: 'math score',
    label: '数学成绩',
    type: 'target',
    description: '数学考试成绩（0-100分），目标变量',
    stats: { mean: 67.81, std: 15.25, min: 15, max: 100 }
  }
]

export const codeSnippets = {
  dataPreprocessing: `# 数据预处理流程
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.model_selection import train_test_split, KFold

# 加载数据
df = pd.read_csv('exams.csv')

# 数据质量检查
print(f"缺失值数量: {df.isna().sum().sum()}")  # 0
print(f"重复样本: {df.duplicated().sum()}")    # 0

# 类别特征编码
categ_col = df.select_dtypes(include=['object']).columns
for col in categ_col:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])

# 特征标准化
scaler = StandardScaler()
features = df.columns.drop('math score').tolist()
df[features] = scaler.fit_transform(df[features])

# 划分训练集和测试集
X = df.drop('math score', axis=1)
y = df['math score']
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, shuffle=True, random_state=67
)`,

  modelTraining: `# 模型训练 - 修复了RMSE计算bug
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.ensemble import RandomForestRegressor
from sklearn.svm import SVR
from catboost import CatBoostRegressor
from xgboost import XGBRegressor

# 定义模型
epoch = 1000
models = {
    "Ridge": Ridge(alpha=1, max_iter=epoch),
    "Lasso": Lasso(alpha=1, max_iter=epoch),
    "RandomForest": RandomForestRegressor(n_estimators=epoch),
    "CatBoost": CatBoostRegressor(verbose=0, iterations=epoch),
    "SVR": SVR(kernel='rbf'),
    "XGBoost": XGBRegressor()
}

# 5折交叉验证
n_splits = 5
kf = KFold(n_splits=n_splits, shuffle=True, random_state=67)
all_results = {}

for name in models:
    all_results[name] = {'mae': [], 'mse': [], 'rmse': [], 'r2': []}

# 训练和评估
for fold_idx, (train_idx, test_idx) in enumerate(kf.split(X)):
    print(f"\\nFold: {fold_idx + 1}/{n_splits}")
    X_train, X_test = X.iloc[train_idx], X.iloc[test_idx]
    y_train, y_test = y.iloc[train_idx], y.iloc[test_idx]

    for model_name, model in models.items():
        print(f"Training {model_name}")
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)

        fold_mae = mean_absolute_error(y_test, y_pred)
        fold_mse = mean_squared_error(y_test, y_pred)
        fold_rmse = np.sqrt(fold_mse)  # 修复：使用fold_mse而不是mse
        fold_r2 = r2_score(y_test, y_pred)

        all_results[model_name]['mae'].append(fold_mae)
        all_results[model_name]['mse'].append(fold_mse)
        all_results[model_name]['rmse'].append(fold_rmse)
        all_results[model_name]['r2'].append(fold_r2)`,

  evaluation: `# 模型评估指标计算
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# 计算指标
mae = mean_absolute_error(y_test, y_pred)
mse = mean_squared_error(y_test, y_pred)
rmse = np.sqrt(mse)
r2 = r2_score(y_test, y_pred)

print(f"MAE: {mae:.2f}")      # 平均绝对误差
print(f"MSE: {mse:.2f}")      # 均方误差  
print(f"RMSE: {rmse:.2f}")    # 均方根误差
print(f"R² Score: {r2:.2f}")  # 决定系数

# 打印各模型平均结果
for model_name in all_results:
    print(f"\\n{model_name}:")
    print(f"  MAE:  {np.mean(all_results[model_name]['mae']):.2f}")
    print(f"  MSE:  {np.mean(all_results[model_name]['mse']):.2f}")
    print(f"  RMSE: {np.mean(all_results[model_name]['rmse']):.2f}")
    print(f"  R2:    {np.mean(all_results[model_name]['r2']):.2f}")`,

  featureImportance: `# 特征重要性分析
import matplotlib.pyplot as plt

# 获取Ridge和Lasso的系数
coeffs = {}
coeffs['Lasso'] = models['Lasso'].coef_
coeffs['Ridge'] = models['Ridge'].coef_

# 绘制系数图
fig, axes = plt.subplots(1, 2, figsize=(15, 6))
axes = axes.flatten()
features = X.columns

for i, (model_name, coef) in enumerate(coeffs.items()):
    # 按绝对值排序
    absolute_coef = np.abs(coef)
    sorted_idx = np.argsort(absolute_coef)

    ax = axes[i]
    ax.barh(features[sorted_idx], coef[sorted_idx])
    ax.set_title(f"{model_name} Coefficients")
    ax.set_xlabel("Coefficient Value (Impact)")

plt.tight_layout()
plt.show()`,

  multiTarget: `# 多目标变量训练（数学、阅读、写作）
# 我们对三个科目分别进行了模型训练

targets = ['math score', 'reading score', 'writing score']
all_target_results = {}

for target in targets:
    print(f"\\n{'='*50}")
    print(f"训练目标: {target}")
    print(f"{'='*50}")
    
    X = df.drop(target, axis=1)
    y = df[target]
    
    # 重新标准化（因为特征会变化）
    features = X.columns.tolist()
    scaler = StandardScaler()
    X[features] = scaler.fit_transform(X[features])
    
    # 5折交叉验证
    kf = KFold(n_splits=5, shuffle=True, random_state=67)
    results = {}
    
    for model_name, model in models.items():
        mae_list, mse_list, rmse_list, r2_list = [], [], [], []
        
        for train_idx, test_idx in kf.split(X):
            X_train, X_test = X.iloc[train_idx], X.iloc[test_idx]
            y_train, y_test = y.iloc[train_idx], y.iloc[test_idx]
            
            model.fit(X_train, y_train)
            y_pred = model.predict(X_test)
            
            mae_list.append(mean_absolute_error(y_test, y_pred))
            mse_list.append(mean_squared_error(y_test, y_pred))
            rmse_list.append(np.sqrt(mse_list[-1]))
            r2_list.append(r2_score(y_test, y_pred))
        
        results[model_name] = {
            'mae': np.mean(mae_list),
            'mse': np.mean(mse_list),
            'rmse': np.mean(rmse_list),
            'r2': np.mean(r2_list)
        }
    
    all_target_results[target] = results
    
    # 打印最佳模型
    best_model = max(results.items(), key=lambda x: x[1]['r2'])
    print(f"\\n最佳模型: {best_model[0]}")
    print(f"  R²: {best_model[1]['r2']:.2f}")
    print(f"  MAE: {best_model[1]['mae']:.2f}")`
}

// 图片资源路径
export const visualizationImages = {
  featureImportance: getImagePath('/images/特征重要性可视化.png'),
  mathImportance: getImagePath('/images/数学成绩各特征重要性.png'),
  readingImportance: getImagePath('/images/阅读成绩各特征重要性.png'),
  writingImportance: getImagePath('/images/写作成绩各特征重要性.png'),
  pcaClustering: getImagePath('/images/PCA 降维后的学生群体聚类可视化.png'),
  shapGlobal: getImagePath('/images/SHAP 全局特征影响（挂科预测）.png'),
  roiCurve: getImagePath('/images/资源投入产出曲线（ROI）.png')
}

// 探索性分析发现
export const exploratoryFindings = [
  {
    title: '性别差异',
    finding: '男性学生在数学成绩上平均比女性高2.85分，而女性在阅读和写作上表现更好',
    implication: '性别是预测数学成绩的重要特征'
  },
  {
    title: '午餐类型影响',
    finding: '享受标准午餐（经济条件较好）的学生成绩普遍高于免费/减免午餐学生',
    implication: '经济状况对学业表现有显著影响，差异约1.25个标准差'
  },
  {
    title: '备考课程效果',
    finding: '完成备考课程的学生数学成绩平均提高约1.15个标准差',
    implication: '备考课程对提升成绩有积极作用'
  },
  {
    title: '父母教育水平',
    finding: '父母教育水平与学生成绩呈正相关，硕士学历父母的孩子成绩最高',
    implication: '家庭教育背景是重要的预测因子'
  },
  {
    title: '科目间相关性',
    finding: '阅读成绩和写作成绩与数学成绩高度相关（相关系数>0.8）',
    implication: '三科成绩可以相互预测，写作能力最能预测阅读成绩（R²=0.94）'
  }
]

// 代码修复说明
export const codeFixes = [
  {
    issue: 'RMSE计算错误',
    description: '在交叉验证循环中，RMSE错误地使用了全局mse变量而非fold_mse',
    fix: '将 rmse = np.sqrt(mse) 改为 fold_rmse = np.sqrt(fold_mse)',
    impact: '修复后RMSE值更准确，模型评估更可靠'
  },
  {
    issue: '多目标变量支持',
    description: '原始代码只训练了数学成绩预测，需要扩展到阅读和写作',
    fix: '添加循环遍历三个目标变量，分别进行特征标准化和模型训练',
    impact: '完整分析了三科学业表现，发现写作成绩最容易预测（R²=0.94）'
  }
]
