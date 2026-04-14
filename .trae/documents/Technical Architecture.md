## 1. Architecture Design
```mermaid
graph TD
  A[前端] --> B[React + TypeScript]
  A --> C[Tailwind CSS]
  A --> D[Three.js]
  A --> E[React Router]
  B --> F[组件]
  C --> G[样式]
  D --> H[3D效果]
  E --> I[路由]
  F --> J[首页组件]
  F --> K[项目详情组件]
  F --> L[关于页面组件]
  J --> M[英雄区]
  J --> N[导航栏]
  J --> O[个人简介]
  J --> P[技能展示]
  J --> Q[项目列表]
  K --> R[项目介绍]
  K --> S[项目截图]
  K --> T[代码链接]
  L --> U[个人经历]
  L --> V[联系方式]
```

## 2. Technology Description
- 前端: React@18 + TypeScript + Tailwind CSS@3 + Vite
- 初始化工具: vite-init
- 3D效果: Three.js
- 路由: React Router
- 动画: CSS动画 + Framer Motion
- 字体: Google Fonts (Press Start 2P, Consolas)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，包含英雄区、导航栏、个人简介、技能展示、项目列表 |
| /projects/:id | 项目详情页，展示项目详细信息、技术栈、截图和代码链接 |
| /about | 关于页面，展示个人经历、教育背景和联系方式 |

## 4. API Definitions
本项目为纯前端项目，无需后端API，所有数据通过本地JSON文件模拟。

## 5. Server Architecture Diagram
本项目为纯前端项目，无后端服务器架构。

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
graph TD
  A[个人信息] --> B[基本信息]
  A --> C[技能]
  A --> D[项目]
  A --> E[经历]
  D --> F[项目详情]
  D --> G[技术栈]
  E --> H[工作经历]
  E --> I[教育经历]
```

### 6.2 Data Definition Language
本项目使用本地JSON文件存储数据，无需数据库DDL语句。

数据结构示例:

```json
{
  "personalInfo": {
    "name": "hzx",
    "title": "Full Stack Developer",
    "bio": "热爱编程，专注于前端和后端技术，喜欢创造独特的数字体验。",
    "email": "hzx@example.com",
    "socialLinks": {
      "github": "https://github.com/hzx",
      "linkedin": "https://linkedin.com/in/hzx"
    }
  },
  "skills": [
    {
      "name": "JavaScript",
      "level": 90,
      "icon": "js"
    },
    {
      "name": "React",
      "level": 85,
      "icon": "react"
    }
  ],
  "projects": [
    {
      "id": 1,
      "title": "像素风格游戏",
      "description": "使用HTML5 Canvas和JavaScript开发的像素风格游戏",
      "techStack": ["JavaScript", "Canvas", "HTML5"],
      "image": "project1.png",
      "githubLink": "https://github.com/hzx/pixel-game"
    }
  ],
  "experience": {
    "work": [
      {
        "company": "Tech Company",
        "position": "Frontend Developer",
        "period": "2022 - Present",
        "description": "负责公司产品的前端开发工作"
      }
    ],
    "education": [
      {
        "school": "University",
        "degree": "Computer Science",
        "period": "2018 - 2022",
        "description": "主修计算机科学，专注于Web开发"
      }
    ]
  }
}
```