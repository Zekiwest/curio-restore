# 《奇物除锈局》(Curio Restore)

面向 **抖音小站（Douyin Interact Bridge）** 原生双场景规范开发的竖屏强迫症 ASMR 解压鉴宝 Canvas 2D 小游戏（16 关完整版）。

## 核心特性

- **双场景物理隔离 + 状态无缝衔接**：
  - [`scenes/feed.js`](./scenes/feed.js)：推荐沉浸流仅响应独立单击（零滑动手势抢占、零弹窗、零连点频率门槛），唯一主按钮调用 `dy.enterDetail()` 带当前进度无缝切入详情页。
  - [`scenes/detail.js`](./scenes/detail.js)：工坊详情页支持连续滑动操作、4 把递进工坊神器与画布内联 **4×4 十六宫格奇物博古架**。
- **16 件高精度奇物 × 4 大短期高爽感触觉机制**（每 12～15 秒轮换一种手感，达 92% 自动一扫清零残垢触发镜面扫光与鉴宝盖章）：
  1. **连环啵啵爆珠**（《连环啵啵金蟾宝》《赛博机械能量核》）：18 颗 Q 弹高光包浆泡，一划连环挤爆，音效随连击阶梯升调；
  2. **整张翘角一撕到底**（《一撕到底蟠龙镜》《皇家珐琅八音盒》）：左上 3D 卷边金蜡翘角，往右下一拉整张丝滑卷起揭除；
  3. **一刀赌石开窗 & 万物脆壳**（《一刀帝王绿赌石》《大唐莲花琉璃盏》等）：带切割线与蛛网裂纹，重击瞬间 35ms 顿帧 + 多边形脆片旋转崩飞；
  4. **高压泡沫暴力除锈**（《星轨鎏金怀表》《三星堆鎏金神面》等）：4 把工坊神器绵密起泡除锈 + 准星缩绿暴击破壳。
- **三大全局多巴胺放大器**：
  - 每关泥垢下随机暗藏 3 颗小宝石（小金豆 / 冰种珠 / 红宝碎），擦出瞬间飞入顶栏增加声望；
  - 3.5 秒黄金高压狂热暴走（刷头范围与威力翻倍）；
  - 鉴宝弹性印章与【★流光异色】稀有款盲盒收集，接入 `dy.saveArchive()` / `dy.loadArchive()` 云存档。
- **严格兼容抖音小站 Canvas 2D 能力合同**：
  - 全部音效离线烘焙为 44.1 kHz MP3（[`assets/audio/`](./assets/audio)），零运行时 WebAudio 振荡器合成；
  - 内置全字库裁剪 `.ttf` 子集字体（[`fonts/GameFont-Subset.ttf`](./fonts/GameFont-Subset.ttf)，兼容 Android 原生容器，无 `.woff2` / `.webp`）；
  - 官方静态检查器 `check-canvas2d.py` 扫描 **0 errors / 0 warnings**。

## 目录结构

```text
curio-restore/
├── index.html                      # Feed 沉浸流入口
├── openplay.json                   # customDetailEntryButton: true 双场景配置
├── main.js                         # 生命周期、安全区监听、字体加载与场景路由
├── workshop.js                     # 16关奇物配置、四大解压机制与离屏画布渲染核心
├── curio-masks.js                  # 16件奇物 36×36 像素级轮廓碰撞网格
├── safe-layout.js                  # 720×1280 (9:16) 设计坐标与宿主安全区同心居中布局计算
├── pointer-coordinates.js          # 统一指针坐标换算（不依赖非标 event.canvasX/Y）
├── audio-pool.js                   # 23个离线 MP3 音效池与前后台静音管理
├── cloud-progress.js               # 抖音云存档 + 本地存储双兜底
├── douyin-interact-bridge-sdk.js   # 抖音小站 Bridge SDK 3.0.0
├── scenes/
│   ├── feed.js                     # 推荐流单击互动场景
│   └── detail.js                   # 工坊详情页滑动互动与16宫格博古架场景
├── fonts/
│   └── GameFont-Subset.ttf         # 嵌入式中文子集字体
└── assets/
    ├── images/                     # 16件奇物透明抠图 + 檀木台面 + 锈壳材质
    └── audio/                      # 23个 44.1kHz MP3 离线音效与环境音
```

## 本地预览、打包与上传（抖音小站 CLI）

1. 安装并登录官方 CLI：
   ```bash
   npx -y @douyin-fe/douyin-interact-bridge-cli login
   ```
2. 校验、打包与启动双端模拟器预览：
   ```bash
   douyin-interact-bridge-cli check . --json
   douyin-interact-bridge-cli pack . --output ../curio-restore.zip --json
   douyin-interact-bridge-cli preview . --json
   ```
3. 上传草稿与生成抖音 APP 真机扫码预览二维码（封面图请置于工程目录外部以避免计入包体）：
   ```bash
   douyin-interact-bridge-cli upload ../curio-restore.zip --name "奇物除锈局" --cover ../curio-restore-cover.jpg --json
   douyin-interact-bridge-cli real-device-preview <task_id> --mode preview --json
   ```
