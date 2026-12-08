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
      id: 'muse-md',
      title: 'muse-md',
      subtitle: 'Qt 6 + C++17 跨平台 Markdown 编辑器',
      tag: 'Desktop App',
      status: '开发中',
      year: '2026',
      accentFrom: '#f59e0b',
      accentTo: '#fb7185',
      summary:
        '按四层架构（基础设施 / 核心 / 业务 / 界面）组织的桌面写作工具，具备实时分屏预览、全文检索与本地版本历史。',
      highlights: [
        '实时预览走 md4c + QtWebEngine，停手 300ms 防抖刷新；渲染进程崩溃自动重载，超过 30 万字符自动降级为快速模式',
        'SQLite FTS5 行级索引放在后台线程构建，中文二字词可搜，结果按文件分组并高亮命中行、点击直达源码行',
        '每次保存自动打本地快照，自研行级 diff 做红绿对比、双击跳回编辑器；回滚只改内存，确认后才写盘',
        '亮暗主题一次全换且不重载页面，支持 JSON 导入导出并做 WCAG 对比度校验；HTML / PDF 导出为可离线查看的独立文件',
        '30 个测试程序、1958 项检查由 ctest 一键跑完，其中端到端用例串起「开机到关机」的完整链路',
      ],
      stack: ['Qt 6', 'C++17', 'QtWebEngine', 'SQLite FTS5', 'CMake'],
      repoUrl: 'https://github.com/yylgxy/muse-md',
    },
    {
      id: 'cloud-storage',
      title: 'Cloud Storage · 分布式云存储',
      subtitle: 'C++ FastCGI × FastDFS 文件服务',
      tag: 'Backend',
      status: '已完成',
      year: '2026',
      accentFrom: '#60a5fa',
      accentTo: '#22d3ee',
      summary:
        '以 Nginx + FastCGI 承接业务、FastDFS 存储文件的自建网盘，核心改造是接管 FastDFS 的组级选盘策略。',
      highlights: [
        '秒传以文件 MD5 为指纹并用 SETNX 加锁防并发，超过 95MB 自动分片、支持断点续传，分享链接可设提取码与有效期',
        '重构 FastDFS 选盘为三段式：硬性过滤 → 容量水位过滤 → 容量/介质/负载加权评分；仿真下吞吐提升 79.3%，容量占用极差收敛到 15.01%',
        '动静分离：/api/* 交给 10 个独立 FastCGI 进程，文件下载由 ngx_fastdfs_module 直接 sendfile 零拷贝，业务进程不参与',
        'Redis 承载 Token 会话、MD5 指纹、分片进度与 ZSET 热度榜，并针对丢数据与缓存击穿用 MySQL 校准、一次 IN 查询避免 N+1',
      ],
      stack: ['C++', 'FastCGI', 'FastDFS', 'MySQL', 'Redis', 'Nginx'],
      repoUrl: 'https://github.com/yylgxy/-cloud_storage-',
    },
    {
      id: 'aegisnet',
      title: 'AegisNet',
      subtitle: 'Linux 现代 C++ TCP 服务器框架',
      tag: 'Systems',
      status: '开发中',
      year: '2026',
      accentFrom: '#a78bfa',
      accentTo: '#38bdf8',
      summary:
        '以「过载与故障下行为可预测、可复现验证」为切入点的 TCP 应用层框架——先把契约写死，再按施工单逐步落地实现。',
      highlights: [
        '目前处于 M0 骨架阶段：契约文档、CMake/CTest 骨架、CI 与冒烟测试已经就位，src/ 下的实现自 S09 起按 53 步施工单推进',
        '设计先行：API 契约、资源预算、状态机、错误目录、可观测性契约各定义唯一权威出处，冲突时按优先级取并修掉较低那份',
        '每种资源都有默认值、硬上限与超限动作；慢读、RST、fd 耗尽、半包与队列饱和都配一键复现脚本',
        '文档一致性不靠人眼：YAML 结构 / 引用 / 链接 / 用例 ID 校验 + 契约代码块 -fsyntax-only，并用变异测试证明检查器真的会红',
        '路线为 C++20 + epoll ET + 多 Reactor、连接固定归属一个 loop、有界业务线程池；io_uring 只作可选实验后端，不宣称未验证的 QPS',
      ],
      stack: ['C++20', 'epoll', 'CMake', 'CTest', 'Linux'],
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
