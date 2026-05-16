# TomorrowFit 明日穿搭

一个基于 React + Vite + TypeScript 的本地衣橱管理与明日穿搭推荐 Web App。

## 核心功能

1. **添加衣服** - 支持上传衣服图片，记录衣服名称、类别、颜色、季节、风格等信息
2. **图片存储** - 图片压缩后存储到 IndexedDB，节省 localStorage 空间
3. **信息管理** - 衣服元数据（名称、类别、颜色、季节、风格）存储到 localStorage
4. **穿搭推荐** - 根据天气、温度、场景和风格智能推荐穿搭组合
5. **历史搭配** - 保存历史穿搭记录，方便查看和复用

## 技术栈

- React 18+
- Vite 6+
- TypeScript
- localStorage（元数据存储）
- IndexedDB（图片存储）

## 快速开始

### 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 部署到 IGA Pages

```bash
iga.cmd pages deploy
```

## 项目结构

```
src/
├── components/          # React 组件
│   ├── ClothingCard.tsx    # 衣服卡片组件
│   ├── ClothingForm.tsx    # 添加衣服表单
│   └── OutfitResult.tsx    # 穿搭结果展示
├── pages/              # 页面组件
│   ├── ClosetPage.tsx      # 衣橱页面
│   └── RecommendPage.tsx   # 推荐页面
├── types/              # TypeScript 类型定义
│   └── index.ts
├── utils/              # 工具函数
│   ├── db.ts               # IndexedDB 操作
│   └── storage.ts          # localStorage 操作
└── App.tsx             # 主应用组件
```

## 存储说明

- **IndexedDB**：存储衣服图片（压缩后的 base64）
- **localStorage**：存储衣服元数据和历史搭配记录

## License

MIT