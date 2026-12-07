export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  status: string;
  year: string;
  accentFrom: string;
  accentTo: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  isTemplate?: boolean;
}

export interface NoteItem {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  isTemplate?: boolean;
}

export interface SkillItem {
  name: string;
  category: string;
  tone: string;
}

export const PROFILE_CONFIG = {
  name: '杨宜霖',
  handle: 'yylgxy',
  avatarUrl: 'https://github.com/yylgxy.png',
  roleBadge: '河南师范大学 · 在校生',
  availability: '探索与成长中',
  headline: '以代码与设计，构建轻盈的数字日常。',
  // 个人简介待定：可随时在此处修改为你的真实自我介绍
  bio: '河南师范大学在校生，保持好奇心与长期主义。热衷于探索前端交互、现代界面美学与实用工具开发，正在不断积累自己的作品与思考。',
  aboutParagraphs: [
    '你好，我是杨宜霖（ID：yylgxy），目前就读于河南师范大学。',
    '平时喜欢折腾网页交互、打磨视觉细节，也关注效率工具与全栈开发实践。相比堆砌复杂炫技，我更偏爱如水般通透、克制却富有呼吸感的设计语言。',
    '这个网站是我用来安放作品、记录学习轨迹与分享想法的数字客厅。随着课程、实践与个人项目的推进，这里也会持续生长。',
  ],
  location: {
    city: '新乡',
    campus: '河南师范大学',
    region: 'Henan, China',
    latitude: 35.3316,
    longitude: 113.9209,
    coordsLabel: '35.33° N · 113.92° E',
  },
  contact: {
    email: '3434029628@qq.com',
    phoneRaw: '15837346517',
    phoneMasked: '158 •••• 6517',
    phoneFormatted: '158-3734-6517',
    githubUrl: 'https://github.com/yylgxy',
    githubLabel: 'github.com/yylgxy',
  },
  currently: [
    { label: '身份', value: '河南师大在校生' },
    { label: '方向', value: '前端与交互设计' },
    { label: '状态', value: '打磨个人作品中' },
  ],
  skills: [
    { name: 'React', category: 'Frontend', tone: 'bg-sky-500' },
    { name: 'TypeScript', category: 'Language', tone: 'bg-blue-600' },
    { name: 'Tailwind CSS', category: 'Styling', tone: 'bg-cyan-500' },
    { name: 'Framer Motion', category: 'Motion', tone: 'bg-violet-500' },
    { name: 'Vite', category: 'Tooling', tone: 'bg-amber-500' },
    { name: 'JavaScript', category: 'Language', tone: 'bg-yellow-500' },
    { name: 'Python', category: 'Backend / AI', tone: 'bg-emerald-500' },
    { name: 'Git & GitHub', category: 'Workflow', tone: 'bg-slate-700' },
    { name: 'UI / UX', category: 'Design', tone: 'bg-rose-500' },
  ] as SkillItem[],
  // 代表项目待定：以下为高质感示例卡片，可在确定真实项目后直接替换
  projects: [
    {
      id: 'porcelain-space',
      title: 'yylgxy · 数字花园主页',
      subtitle: 'Apple Liquid Glass × Bento 个人空间',
      tag: 'Web Design',
      status: '进行中',
      year: '2026',
      accentFrom: '#38bdf8',
      accentTo: '#6366f1',
      summary:
        '采用浅色瓷白基底与液态玻璃质感的个人门户重构，结合物理弹簧微交互与跨端响应式栅格。',
      highlights: [
        '桌面端光标高光追踪与 3D 微倾，移动端自动降级为跟手按压与底部抽屉交互',
        '集成新乡本地实时天气与时钟挂件、WebAudio 白噪音播放器及一键防爬虫联系卡片',
        '所有个人资料与作品抽离于单一配置文件，配合 GitHub Actions 自动部署上线',
      ],
      stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Framer Motion'],
      repoUrl: 'https://github.com/yylgxy/yylgxy.github.io',
      demoUrl: 'https://yylgxy.github.io',
    },
    {
      id: 'campus-flow-template',
      title: 'HNU Campus Flow（示例占位）',
      subtitle: '校园课表、DDL 与自习室轻量助手',
      tag: 'Productivity',
      status: '规划中',
      year: '2026',
      accentFrom: '#34d399',
      accentTo: '#0ea5e9',
      summary:
        '为高校日常学习节奏构想的极简工具原型——整合每日课程提醒、任务时间线与专注计时。（项目详情待定）',
      highlights: [
        'Bento 卡片化每日概览，打开即看下一节课与今日待办优先级',
        '支持离线缓存与移动端快捷手势操作，适配课间碎片时间查看',
        '未来可扩展接入实际课表导入或个人学习打卡统计',
      ],
      stack: ['TypeScript', 'PWA', 'LocalStorage', 'UI Design'],
      repoUrl: 'https://github.com/yylgxy',
      isTemplate: true,
    },
    {
      id: 'micro-lab-template',
      title: 'Fluid Lab 动效实验室（示例占位）',
      subtitle: '微交互组件与创意着色器实验集',
      tag: 'Creative Dev',
      status: '构思中',
      year: '2026',
      accentFrom: '#a78bfa',
      accentTo: '#ec4899',
      summary:
        '收集日常复刻与自研的高质感交互原型：磁吸按钮、莫奈毛玻璃抽屉、流体渐变与手势反馈。（项目详情待定）',
      highlights: [
        '注重 60fps 合成层动画性能与 prefers-reduced-motion 无障碍兼容',
        '每个实验模块独立封装，方便直接复用到其他 Web 项目中',
        '可作为个人前端工程能力与审美积累的长期展示窗口',
      ],
      stack: ['Motion', 'Canvas 2D', 'Web Audio', 'CSS'],
      repoUrl: 'https://github.com/yylgxy',
      isTemplate: true,
    },
  ] as ProjectItem[],
  notes: [
    {
      id: 'why-redesign',
      title: '从暗夜古风到瓷白液态玻璃：一次个人主页重构记',
      category: '设计随笔',
      date: '2026.12',
      readTime: '3 min',
      excerpt: '为什么舍弃了繁复的装饰元素，转而追求像呼吸一样自然的 Bento 网格与留白。',
      paragraphs: [
        '旧版页面虽然很有仪式感，但过长的开场遮罩和重度装饰在手机上显得局促，真正想表达的「我是谁」和「我在做什么」反而被挡在门外。',
        '这一次重构，我把一切拉回轻盈与通透：浅色瓷白做底，让文字、光影与卡片层级自己说话。打开网页的第一秒，就能看清身份、校园坐标、作品与联系方式。',
        '好的界面应当像清晨的玻璃窗——既能折射出细腻的光晕，又不会抢走窗外风景的风头。',
      ],
      isTemplate: true,
    },
    {
      id: 'mobile-first-craft',
      title: '做好移动端兼容，不只是把页面「缩成一列」',
      category: '前端工程',
      date: '2026.12',
      readTime: '4 min',
      excerpt: '触控热区、底部抽屉手势、悬停降级与安全区适配，决定了手机打开时的真实手感。',
      paragraphs: [
        '桌面端迷人的光标聚光灯与 3D 倾斜在触摸屏上往往会变成视觉干扰。真正的响应式设计，是在检测到粗指针（coarse pointer）时主动切换为轻快的按压回弹。',
        '详情弹窗在电脑上居中悬浮，在手机上则化作顺滑升起的底部 Sheet，配合 iPhone 底部安全区内边距，让拇指操作自然顺手。',
      ],
      isTemplate: true,
    },
    {
      id: 'campus-notes',
      title: '在河南师大记录成长：把灵感沉淀为长期主义',
      category: '校园生活',
      date: '2026.12',
      readTime: '2 min',
      excerpt: '大学阶段的每一次试错、每一行调试成功的代码，都是未来作品集的基石。',
      paragraphs: [
        '在校期间最大的财富，是有足够纯粹的时间去试错、阅读源码、并把脑海里的点子做成能跑在浏览器里的真实产品。',
        '后续这里会陆续更新我的课程实践、项目复盘与技术笔记。如果你刚好路过，欢迎通过页面底部的 QQ 邮箱与我交流。',
      ],
      isTemplate: true,
    },
  ] as NoteItem[],
};
