/**
 * VODKA 启动器 · 简体中文语言层（zh-CN）
 *
 * 设计原则：纯运行时、只读原逻辑。不修改任何渲染函数、不碰事件绑定、
 * 不替换 data-* / id / value 等逻辑字段，只在渲染结果上做文本替换。
 *
 * 覆盖范围：启动器窗口内的全部可见文案（导航、按钮、状态、各设置页标题与说明、
 * 按键绑定名与说明、设置项标签与长说明）。游戏内 F9 浮层与 F10 菜单由
 * vodka.exe 的原生浮层绘制，不在本层范围内。
 */

type Rule = [RegExp, string]

/** 精确匹配词典：键为原文（去除首尾空白后），值为译文。 */
const DICT: Record<string, string> = {
  // ── 导航 / 外壳 ─────────────────────────────────────────────
  Play: '开始游戏',
  'PC Setup': '电脑体检',
  Settings: '设置',
  Runtimes: '运行库',
  Setup: '体检',
  Console: '控制台',
  Optional: '可选',
  'Launcher navigation': '启动器导航',
  'Primary views': '主导航',
  'Window controls': '窗口控制',
  'Minimize window': '最小化窗口',
  'Maximize window': '最大化窗口',
  'Restore window': '还原窗口',
  'Close window': '关闭窗口',
  'VODKA by skuza': 'VODKA · 作者 skuza',
  'by skuza': '作者 skuza',
  'VODKA community': 'VODKA 社区',
  'Join Fluxer': '加入 Fluxer',
  'Support VODKA': '支持 VODKA',
  'Buy me a Ko-fi': '请我喝杯咖啡（Ko-fi）',
  'Join the VODKA server on Fluxer': '加入 Fluxer 上的 VODKA 服务器',
  'Support VODKA on Ko-fi': '在 Ko-fi 上支持 VODKA',
  'VODKA update': 'VODKA 更新',
  'Check updates': '检查更新',
  'Check for updates': '检查更新',
  'Check for updates (GitHub, mirror git.gtahub.st)': '检查更新（GitHub 与镜像 git.gtahub.st）',
  'Show details': '显示详情',
  'Dismiss notice': '关闭提示',
  Later: '稍后',
  'Update & Restart': '更新并重启',
  'Updating…': '更新中…',
  'Preparing update…': '准备更新…',
  'Starting update…': '开始更新…',

  // ── 通用按钮 / 状态 ────────────────────────────────────────
  Cancel: '取消',
  Browse: '浏览',
  Import: '导入',
  Folder: '文件夹',
  Game: '游戏',
  Shaders: '着色器',
  All: '全部',
  Copy: '复制',
  Clear: '清空',
  Recheck: '重新检测',
  Retry: '重试',
  Reload: '重新加载',
  'Reload INI': '重新读取 INI',
  Reset: '重置',
  'Reset tab': '重置本页',
  'Reset Default': '恢复默认',
  'Reset Overrides': '清除覆盖项',
  'Clear override': '清除覆盖',
  'Clear search': '清空搜索',
  'Jump to latest': '跳到最新',
  'Auto-scroll': '自动滚动',
  'Open Folder': '打开文件夹',
  'Open Logs Folder': '打开日志文件夹',
  'Open PC Setup': '打开电脑体检',
  'Open Graphics Settings': '打开图形设置',
  Install: '安装',
  'Install & Unlock': '安装并解锁',
  'Pick folder': '选择文件夹',
  'Choose Folder': '选择文件夹',
  Change: '更改',
  'Import saves': '导入存档',
  'Import runtime files': '导入运行库文件',
  'Import local verified files': '导入本地已验证文件',
  'Apply all recommended': '应用全部建议',
  'Apply NV Profile': '应用 NVIDIA 配置',
  'NV Profile…': 'NVIDIA 配置…',
  'Prepare Shaders': '预编译着色器',
  'Copy CSS Tokens': '复制 CSS 变量',
  'Copy runtime folder path': '复制运行库目录路径',
  'Reload bindings.ini from disk': '从磁盘重新读取 bindings.ini',
  'Reload settings.ini from disk': '从磁盘重新读取 settings.ini',
  'Press key / mouse…': '请按键或点鼠标…',
  '+ Add': '+ 添加',
  '+ Bind': '+ 绑定',
  'Auto-saved': '已自动保存',
  'Saving…': '保存中…',
  Copied: '已复制',
  'Initializing…': '初始化中…',
  'Starting…': '启动中…',
  'Checking…': '检查中…',
  'Loading bindings.ini…': '正在读取 bindings.ini…',
  'Checking runtimes…': '正在检查运行库…',
  'Installing runtimes…': '正在安装运行库…',
  'Checking your PC…': '正在检查电脑…',
  'Verifying local runtime SHA-256 digests…': '正在校验本地运行库 SHA-256…',
  'Looking for LarpCity saves…': '正在查找 LarpCity 存档…',
  'Scanning game shader archives (~1–2 min on first pass)…':
    '正在扫描游戏着色器归档（首次约 1–2 分钟）…',

  // ── 状态与提示 ─────────────────────────────────────────────
  'Not set': '未设置',
  'Not checked': '未检测',
  'Invalid path': '路径无效',
  'All good': '全部正常',
  'Nothing to fix': '无需修复',
  'Fix needed': '需要修复',
  Missing: '缺失',
  Verified: '已验证',
  Installed: '已安装',
  Downloading: '下载中',
  Untested: '未测试',
  'SHA-256 Verified': 'SHA-256 已验证',
  'Hash Mismatch': '哈希不匹配',
  'All Runtimes Verified': '运行库全部通过验证',
  'Installed but turned off': '已安装但未启用',
  'Modified from default': '已改动（非默认）',
  'Changes save automatically': '改动会自动保存',
  'Ready to play': '可以开始游戏',
  'Setup required': '需要先完成设置',
  'Finish setup on the Play page first': '请先在「开始游戏」页完成设置',
  'Last run failed': '上次运行失败',
  'Press Recheck to check your PC.': '点击「重新检测」开始检查电脑。',
  'Stop VODKA before installing an update.': '安装更新前请先关闭 VODKA。',
  'Wait for runtime installation to finish before updating.': '请等运行库安装完成后再更新。',
  'Reloaded settings.ini from disk.': '已从磁盘重新读取 settings.ini。',
  'Reloaded bindings.ini from disk.': '已从磁盘重新读取 bindings.ini。',
  'Copied runtime directory path.': '已复制运行库目录路径。',
  'Installed and verified DLSS Frame Gen + MFG-Unlocker runtimes.':
    '已安装并验证 DLSS 帧生成 + MFG-Unlocker 运行库。',
  'Verified and imported runtime files.': '已校验并导入运行库文件。',
  'Runtime installation complete.': '运行库安装完成。',
  'Recommended settings applied.': '已应用推荐设置。',
  'Recommended fixes applied.': '已应用推荐修复。',
  'Keybind saved': '按键已保存',
  'Keybind removed': '按键已删除',
  'Keybinds reset': '按键已重置',
  'Sensitivity saved': '灵敏度已保存',
  'Sprint mode saved': '冲刺模式已保存',
  'Button prompts saved': '按键提示样式已保存',
  'Vehicle auto-center saved': '车辆视角回正已保存',
  'Could not load bindings.ini.': '无法读取 bindings.ini。',
  'Configure vodka.exe first to inspect runtimes.': '请先指定 vodka.exe，才能查看运行库状态。',
  'Configure vodka.exe to set runtime directory': '指定 vodka.exe 以设置运行库目录',
  'No LarpCity saves found automatically. Pick the LarpCity folder (the one with larp.exe or its data folder).':
    '没有自动找到 LarpCity 存档。请手动选择 LarpCity 目录（含 larp.exe 或其 data 目录的那个）。',
  'Configure Data Directory in Settings → Game & Paths to save settings.ini.':
    '请先在「设置 → 游戏与路径」里配置数据目录，才能保存 settings.ini。',
  'No saves found in that folder (looked for data\\7952987A\\saves).':
    '该目录下没有找到存档（查找位置为 data\\7952987A\\saves）。',

  // ── 开始游戏页 ─────────────────────────────────────────────
  'Quick settings': '快捷设置',
  'All settings': '全部设置',
  Session: '本次运行',
  'Frame rate': '帧率',
  'Frame time': '帧时间',
  Translated: '已转译',
  Cached: '已缓存',
  Pipelines: '管线',
  Elapsed: '用时',
  'Preparing Shaders': '正在预编译着色器',
  'Choose your game folder': '选择游戏目录',
  'Locate vodka.exe': '定位 vodka.exe',
  'Fix in Game & Paths': '前往「游戏与路径」修复',
  'Enable DLSS FG 2×': '开启 DLSS 帧生成 2×',
  'Unlock Native DLSS Frame Generation': '解锁原生 DLSS 帧生成',
  'Folder containing game_scarlett_master.exe': '包含 game_scarlett_master.exe 的目录',
  'Found automatically when placed beside the launcher': '放在启动器同目录时会自动找到',
  'Two steps: point VODKA at the game and at vodka.exe. Everything else is set up for you.':
    '只需两步：指定游戏目录和 vodka.exe，其余都已帮你配好。',
  'Checks your PC for the usual causes of crashes and low FPS, and fixes them in one click.':
    '检查导致崩溃和低帧率的常见原因，并可一键修复。',
  'First-time setup': '首次设置',
  'Recommended Setup:': '推荐设置：',
  'Recommended settings': '推荐设置',
  Enable: '启用',
  and: '与',
  'FSR Quality': 'FSR 质量',
  'FSR 2× Frame Generation': 'FSR 2× 帧生成',
  'for smooth 60+ FPS on AMD and Intel GPUs.': '让 AMD 与 Intel 显卡也能流畅跑到 60 帧以上。',
  'Apply FSR 2× Setup': '应用 FSR 2× 方案',
  'Native DLSS Frame Gen (RTX 20/30/40/50):': '原生 DLSS 帧生成（RTX 20/30/40/50）：',
  'Built-in': '内置',
  'Install DLSS FG + MFG': '安装 DLSS 帧生成 + MFG',
  'Apply Best RTX Setup': '应用最佳 RTX 方案',
  'Install the': '安装',
  'runtime to use this setting.': '运行库后才能使用该项。',
  'Live game stats': '实时游戏数据',
  'Shader preparation': '着色器预编译',
  'Shader preparation progress': '着色器预编译进度',
  'Quick graphics settings': '快捷图形设置',

  // ── 电脑体检页 ─────────────────────────────────────────────
  'PC checks': '电脑检查',

  // ── 外观 / 调色 ────────────────────────────────────────────
  'Appearance & Theme': '外观与主题',
  'Interface size': '界面缩放',
  'Color Theme': '配色主题',
  'Color Presets': '预设配色',
  'Quick Swatches': '快捷色板',
  'All 14 CSS Tokens': '全部 14 个 CSS 变量',
  'Palette Studio': '调色工作室',
  'Close Palette Studio': '关闭调色工作室',

  // ── 按键页 ────────────────────────────────────────────────
  'Mouse, Aim & Sprint': '鼠标、瞄准与冲刺',
  'Native 1:1 Mouse Aim': '原生 1:1 鼠标瞄准',
  'Hooks the game camera for raw 1:1 mouse input without stick acceleration.':
    '接管游戏相机，直接使用 1:1 原始鼠标输入，不经过摇杆加速度。',
  '1:1 Aim Sensitivity': '1:1 瞄准灵敏度',
  'Radians per mouse count when Native 1:1 Aim is enabled (default 0.0015).':
    '启用原生 1:1 瞄准时，每单位鼠标位移对应的弧度（默认 0.0015）。',
  'Stick Look Sensitivity': '摇杆视角灵敏度',
  'Invert Y-Axis': '反转 Y 轴',
  'Swaps vertical up and down look direction for 1:1 mouse aim.':
    '在 1:1 鼠标瞄准下交换上下视角方向。',
  'Menu & Map Mouse Cursor': '菜单与地图鼠标指针',
  'On-Screen Button Prompts': '屏幕按键提示',
  'Native PC Actions': '原生 PC 动作',
  'Scroll-Wheel Weapon Switch': '滚轮切换武器',
  'Per-Seat Keyboard Driving & Aircraft': '分座位键鼠驾驶与飞行',
  'Vehicle Camera Auto-Center': '车辆视角自动回正',
  'Sprint Mode': '冲刺模式',
  'Button Prompts': '按键提示',
  'Post-Processing & Screen Effects': '后期处理与屏幕特效',
  'DualSense Controller': 'DualSense 手柄',
  'DualSense Adaptive Triggers': 'DualSense 自适应扳机',
  'Trigger Strength': '扳机力度',
  'How stiff the adaptive triggers feel.': '自适应扳机的阻力大小。',
  'Strong (PS5)': '强（PS5 手感）',
  Medium: '中',
  Weak: '弱',
  'Light Bar': '灯条',
  'Dynamic follows the game (police lights flash red and blue, as on PS5).':
    '动态模式跟随游戏（警灯红蓝闪烁，与 PS5 一致）。',
  'Dynamic (game)': '动态（跟随游戏）',
  Blue: '蓝色',
  Red: '红色',
  Amber: '琥珀',
  Magenta: '品红',
  White: '白色',
  'DualSense Haptics (USB)': 'DualSense 触觉反馈（USB）',
  Ultrawide: '超宽屏',
  'Skip Intro Movies': '跳过开场动画',
  'Jumps straight past startup logos to the title screen.': '直接跳过开场 logo 进入标题界面。',
  'Toggles vehicle headlights without ducking (H by default).': '切换车辆大灯，不遮挡视野（默认 H）。',
  'Swap Camera Shoulder': '切换左右肩视角',
  'Dive Underwater': '水下潜游',
  'Dives underwater while swimming (Ctrl by default).': '游泳时下潜（默认 Ctrl）。',
  'Drive-By Aim': '车内瞄准',
  'Aims from cars and boats without braking or opening the Weapon Wheel (RMB by default).':
    '在车内或船上瞄准，不刹车、不打开武器轮盘（默认鼠标右键）。',
  'Vehicles & Aircraft': '车辆与飞行器',
  'Car handbrake while driving; Space stays Jump on foot and boats.':
    '驾驶时为手刹；步行和坐船时 Space 仍是跳跃。',
  'Aircraft Yaw Left': '飞行器左偏航',
  'Rudder yaw left while flying planes, helicopters, or blimps (Q by default).':
    '驾驶飞机、直升机或飞艇时左偏航（默认 Q）。',
  'Aircraft Yaw Right': '飞行器右偏航',
  'Rudder yaw right while flying planes, helicopters, or blimps (E by default).':
    '驾驶飞机、直升机或飞艇时右偏航（默认 E）。',
  'Movement & Sprint': '移动与冲刺',
  'Walk, run, or accelerate vehicles forward.': '步行、奔跑或给车辆加速前进。',
  'Strafe or steer left.': '左平移或左转。',
  'Strafe or steer right.': '右平移或右转。',
  'Auto-Sprint Key (Optional)': '自动冲刺键（可选）',
  'Optional extra auto-sprint key (Shift already sprints via A on Classic scheme).':
    '可选的额外自动冲刺键（Classic 方案下 Shift 已可通过 A 冲刺）。',
  'Combat & Actions': '战斗与动作',
  'Primary trigger (shoot on foot, fire in vehicles).': '主扳机（步行射击、车内开火）。',
  'Left trigger (aim on foot, cinematic speed down).': '左扳机（步行瞄准、过场减速）。',
  'Weapon Wheel': '武器轮盘',
  'Hold Tab for Weapon Wheel (mouse selects; scroll cycles items).':
    '按住 Tab 打开武器轮盘（鼠标选择，滚轮切换）。',
  'Take cover on foot or fire from vehicles.': '步行时进入掩体，车内时开火。',
  'Crouch on foot, horn in cars, landing gear in aircraft.':
    '步行下蹲、车辆鸣笛、飞行器起落架。',
  'Look Behind': '回头看',
  'Look behind on foot and in vehicles (C or Middle Click).': '步行或车内回头（C 或鼠标中键）。',
  'Menus & D-Pad': '菜单与方向键',
  'Pause Menu': '暂停菜单',
  'Opens the game pause menu and map.': '打开游戏暂停菜单与地图。',
  'Change Camera': '切换视角',
  'Cycles camera distance and first-person view.': '循环切换镜头距离与第一人称。',
  'Context interact, partner menu, and headlights fallback (E or Right).':
    '情境交互、同伴菜单与大灯备用键（E 或方向键右）。',
  'Minigame Right-Stick Controls': '小游戏右摇杆控制',
  'Hold for Mouse Right-Stick': '按住以用鼠标控制右摇杆',
  '360° RS': '360° 右摇杆',
  'Hold Alt to steer the 360° Right Stick with mouse during hotwiring, lockpicking, or fishing (auto-activates in detected minigames).':
    '接线、开锁或钓鱼时按住 Alt 用鼠标操控 360° 右摇杆（识别到小游戏时自动生效）。',
  'Right Stick Up': '右摇杆上',
  'Keyboard Right Stick up fallback (I by default).': '键盘右摇杆上备用键（默认 I）。',
  'Right Stick Down': '右摇杆下',
  'Keyboard Right Stick down fallback (K by default).': '键盘右摇杆下备用键（默认 K）。',
  'Right Stick Left': '右摇杆左',
  'Keyboard Right Stick left fallback (J by default).': '键盘右摇杆左备用键（默认 J）。',
  'Right Stick Right': '右摇杆右',
  'Keyboard Right Stick right fallback (L by default).': '键盘右摇杆右备用键（默认 L）。',
  'World, Vehicles & Peds': '场景、车辆与行人',
  'Shadows & Ray Tracing': '阴影与光线追踪',
  'Lighting & Global Illumination': '光照与全局光照',
  'Water & Reflections': '水面与反射',
  'LOD & Streaming': 'LOD 与流式加载',
  High: '高',

  // ── 游戏与路径 ─────────────────────────────────────────────
  'Game Folder': '游戏目录',
  'Path to vodka.exe': 'vodka.exe 路径',
  'Data Directory': '数据目录',
  'Saves and settings.ini': '存档与 settings.ini',
  'Shader Cache Directory': '着色器缓存目录',
  'Compiled shaders and pipeline cache': '已编译着色器与管线缓存',
  'Mouse & Keyboard Bindings': '鼠标与键盘绑定',
  'Optional custom bindings.ini file': '可选的 bindings.ini 自定义文件',
  'Shader Replacements Folder': '着色器替换目录',
  'Ray Tracing (Advanced)': '光线追踪（高级）',
  'GTA VI requires hardware ray tracing for lighting. Turning RT Off is only for GPUs without DXR and causes broken lighting and blown-out bloom.':
    'GTA VI 的光照依赖硬件光追。只有不支持 DXR 的显卡才该关掉 RT；否则会出现光照错误与泛光过曝。',
  'Console Profile': '主机画质预设',
  'Series S uses less VRAM and hits 60 FPS more easily; Series X uses higher console presets.':
    'Series S 占用显存更少、更容易跑满 60 帧；Series X 使用更高档的主机画质预设。',
  'Built-in MFG-Unlocker': '内置 MFG-Unlocker',
  'Performance Overlay': '性能浮层',
  'Shows frame time, FPS, and VRAM usage on screen (toggle anytime with F9).':
    '在屏幕上显示帧时间、帧率与显存占用（随时可按 F9 开关）。',
  'Paths & Driver Profile': '路径与驱动配置',
  'NVIDIA Driver Shader Profile': 'NVIDIA 驱动着色器配置',
  'Applies NVIDIA driver profile tweaks via': '通过以下命令应用 NVIDIA 驱动配置调整：',
  '(may ask for admin rights).': '（可能需要管理员权限）。',
  'Engine & Performance Tuning': '引擎与性能调优',
  'Overrides & Entitlements': '覆盖项与内容授权',
  'Untested Title Graphics': '未测试的游戏图形项',
  'Verified Runtimes & MFG-Unlocker': '已验证的运行库与 MFG-Unlocker',
  'Runtime packages': '运行库包',
  'Process output': '进程输出',
  'Console output filter': '控制台输出筛选',
  'Filter advanced & engine settings…': '筛选高级与引擎设置…',
  'Filter advanced settings': '筛选高级设置',
  'Settings categories': '设置分类',
  'Coming from LarpCity?': '从 LarpCity 迁移过来？',
  'LarpCity saves': 'LarpCity 存档',
  'Select your LarpCity folder': '选择你的 LarpCity 目录',
  'Bring your story saves over. Your current VODKA saves are backed up first, never deleted.':
    '把剧情存档迁移过来。迁移前会备份现有 VODKA 存档，不会删除。',
  'Lazy Pipeline Compilation': '延迟管线编译',
  'Subrender Workers': '子渲染线程数',
  'Command recording threads. Recommended: 5–8 workers.':
    '命令录制线程数，推荐 5–8。',
  'DLSS Render Preset': 'DLSS 渲染预设',
  'Default (K)': '默认（K）',
  'Off (Stock FP16)': '关闭（原生 FP16）',
  'Auto · Precision (INT8)': '自动 · 精度（INT8）',
  'Auto · Performance (INT8 2:4)': '自动 · 性能（INT8 2:4）',
  'Preset M · Precision (INT8)': '预设 M · 精度（INT8）',
  'Preset M · Performance (INT8 2:4)': '预设 M · 性能（INT8 2:4）',
  'Preset L · Precision (INT8)': '预设 L · 精度（INT8）',
  'Preset L · Performance (INT8 2:4)': '预设 L · 性能（INT8 2:4）',
  'Texture Mip Bias': '纹理 Mip 偏移',
  'Overrides layer texture mip bias. Negative values make textures sharper.':
    '覆盖图层的纹理 Mip 偏移，负值让纹理更锐利。',
  'Stream Budget': '流式加载预算',
  'Caps texture and geometry streaming memory requested by the title.':
    '限制游戏申请的纹理与几何流式加载内存。',
  'Card VRAM Budget': '显卡显存预算',
  'Caps the VRAM allocation budget used by the compatibility layer.':
    '限制兼容层可用的显存分配预算。',
  'DirectStorage Cache Cap': 'DirectStorage 缓存上限',
  'Maximum decoded data kept in the DirectStorage disk cache.':
    'DirectStorage 磁盘缓存中保留的最大解码数据量。',
  'Custom MFG-Unlocker DLL': '自定义 MFG-Unlocker DLL',
  'Ultimate Edition': '终极版',
  'Owned add-on entitlement · 9PN4LLBR8RCH': '已拥有的附加内容授权 · 9PN4LLBR8RCH',
  'Vice City Pack': '罪恶都市包',
  'Owned add-on entitlement · 9PLVSSH8849X': '已拥有的附加内容授权 · 9PLVSSH8849X',
  'Core D3D12': 'D3D12 核心',
  'Window & Input': '窗口与输入',
  'RTX Upscaling': 'RTX 超分辨率',
  'RTX Ray Reconstruction': 'RTX 光线重建',
  'Universal FSR': '通用 FSR',
  'DLSS Frame Gen + Reflex': 'DLSS 帧生成 + Reflex',

  // ── 设置分类 ──────────────────────────────────────────────
  Graphics: '图形',
  'Upscaling & Frame Gen': '超分与帧生成',
  Keybinds: '按键',
  'Game & Paths': '游戏与路径',
  Advanced: '高级',

  // ── 设置项标签（来自 settings 表） ─────────────────────────
  Resolution: '分辨率',
  'Window mode': '窗口模式',
  HDR10: 'HDR10',
  'Frame-rate cap': '帧率上限',
  Upscaler: '超分辨率',
  'Upscaler mode': '超分模式',
  'Upscaler sharpening': '超分锐化',
  'DLSS sharpener': 'DLSS 锐化器',
  'Ray Reconstruction': '光线重建',
  'Frame generation': '帧生成',
  'Frame generator': '帧生成器',
  'NVIDIA Reflex': 'NVIDIA Reflex',
  'Texture detail': '纹理细节',
  'Depth of field': '景深',
  'First-person view': '第一人称视角',
  Vignette: '暗角',
  'Aim and speed vignette': '瞄准与高速暗角',
  'Dark screen edges': '屏幕边缘变暗',
  'Heat haze': '热浪扭曲',
  "Render scale (title's)": '渲染缩放（游戏原生）',
  'Temporal anti-aliasing': '时间抗锯齿',
  'Motion blur': '动态模糊',
  'Motion blur limit': '动态模糊长度上限',
  'Motion blur scale': '动态模糊强度',
  Gamma: '伽马',
  'Sync interval': '垂直同步间隔',

  // ── 设置项长说明 ──────────────────────────────────────────
  'Output size the title renders at: its window, its back buffers and the targets sized from the output (the render size is a part of it).':
    '游戏实际渲染的输出尺寸：包括窗口、后台缓冲，以及按输出尺寸分配的各种目标缓冲（渲染分辨率是其中一部分）。',
  'Borderless: fills the whole monitor with Direct Flip and instant Alt+Tab (default). Windowed: standard movable window with a frame. Alt+Enter toggles while playing.':
    '无边框：铺满整块显示器，支持 Direct Flip 与瞬时 Alt+Tab（默认）。窗口化：带边框的普通可移动窗口。游戏中可按 Alt+Enter 切换。',
  'HDR10 output (BT.2020 PQ). Requires Windows HDR turned on for your display; falls back cleanly to SDR otherwise.':
    'HDR10 输出（BT.2020 PQ）。需要先在 Windows 里为显示器打开 HDR，否则会安全回落到 SDR。',
  'Frames a second the title aims for: the frame interval it asks for and the least step of its game clock.':
    '游戏目标帧率：决定它申请的帧间隔，以及游戏时钟的最小步进。',
  "What upscales the picture: NVIDIA DLSS, or AMD FSR (FSR 4 on the AMD cards that have it, else FSR 3.1), in place of the title's own, which renders at two thirds of the output size (off).":
    '决定用什么来做画面放大：NVIDIA DLSS，或 AMD FSR（支持的 AMD 显卡用 FSR 4，其余用 FSR 3.1），取代游戏自带的方案——自带方案只按输出尺寸的三分之二渲染（关闭状态下）。',
  "Render size while DLSS or FSR upscales, each side as a part of the output's: native 1.0 (DLAA under DLSS, Native AA under FSR; Series X only, needs the most VRAM), ultra quality 0.77, quality 0.667, balanced 0.58, performance 0.5, ultra performance 0.333, to the nearest multiple of 16 pixels.":
    'DLSS 或 FSR 放大时的渲染尺寸，按输出尺寸的比例计算：原生 1.0（DLSS 下为 DLAA、FSR 下为 Native AA，仅 Series X，显存占用最高）、超高质量 0.77、质量 0.667、均衡 0.58、性能 0.5、超高性能 0.333，并取最接近的 16 像素整数倍。',
  "Sharpening strength for the upscaled picture (off to 1.0): runs AMD RCAS or CAS under DLSS, FSR's own RCAS under FSR, none with the title's own upscaler.":
    '放大后画面的锐化强度（关闭至 1.0）：DLSS 下走 AMD RCAS 或 CAS，FSR 下用 FSR 自带 RCAS，使用游戏自带放大时不做锐化。',
  'Sharpening filter used with DLSS: AMD RCAS (anti-ringing + denoise, default) or AMD CAS (contrast-adaptive micro-contrast). Switches live.':
    'DLSS 配合使用的锐化滤镜：AMD RCAS（抗振铃 + 降噪，默认）或 AMD CAS（对比度自适应微对比）。可实时切换。',
  'Use DLSS to denoise ray-traced reflections and shadows. Requires nvngx_dlssd.dll. The title\'s spatial filters are configured at startup.':
    '用 DLSS 对光追反射与阴影做降噪。需要 nvngx_dlssd.dll。游戏自带的空间滤波在启动时配置。',
  "Pictures generated between the title's frames: one, two or three to each (2x to 4x; FSR makes one). Needs DLSS or FSR upscaling.":
    '在游戏帧之间插入生成的画面：每帧插 1 到 3 张（2× 至 4×；FSR 只插 1 张）。需要开启 DLSS 或 FSR 超分。',
  "What generates the pictures between the title's frames: NVIDIA DLSS frame generation (through NVIDIA Streamline, which shows and paces them; RTX 40 and 50 cards) or AMD FSR's (any card; shown by the layer). Either works with either upscaler.":
    '决定插帧由谁生成：NVIDIA DLSS 帧生成（经 NVIDIA Streamline 呈现与控速，需 RTX 40/50 显卡）或 AMD FSR 帧生成（任意显卡，由兼容层呈现）。两者都可与任一超分方案搭配。',
  "The driver starts each frame's game tick as late as the card can take the frame, so what the pad does shows sooner. Boost also holds the card at its highest clock. NVIDIA cards.":
    '驱动会尽可能晚地启动物理帧计算，让显卡刚好来得及出图，从而让手柄操作更早显示出来。Boost 还会让显卡保持在最高频率。仅 NVIDIA 显卡。',
  'Streamed textures one or two levels coarser than the title asks for, at every distance: each level down takes about three quarters off the nearest textures\' memory on the card. For a card whose memory fills (the VRAM row of the panel, F9).':
    '流式纹理比游戏要求的低一到两级精度，所有距离一致：每降一级，最近处纹理占用的显存约减少四分之一。适用于显存吃紧的显卡（可看 F9 面板的显存一行）。',
  'Experimental. Off: no depth-of-field blur, everything stays in focus.':
    '实验性功能。关闭：不做景深模糊，画面全部保持清晰。',
  "Switches to the character's view on foot and while driving. F7 also toggles it. Game build 1.0.2.1 only.":
    '步行与驾驶时切换到角色第一人称。也可按 F7 切换。仅适用于游戏 1.0.2.1 版本。',
  'Experimental. Off: the corners of the picture are not darkened (the final pass runs a little slower).':
    '实验性功能。关闭：画面四角不再压暗（最终处理会略慢一点）。',
  'Experimental, game build 1.0.2.1 only. Off: no dark vignette when aiming or moving fast; the exposure then stays as it is too.':
    '实验性功能，仅游戏 1.0.2.1 版本。关闭：瞄准或高速移动时不再出现暗角，曝光也不会随之变化。',
  'Experimental, partial: if square blocks show, turn it back on. Off: the top, bottom and sides are not darkened.':
    '实验性功能，仅部分生效：若出现方块状色块，请重新开启。关闭：画面上下与两侧不再压暗。',
  'Experimental. Off: skips heat shimmer distortion while keeping sky and atmosphere intact.':
    '实验性功能。关闭：跳过热浪扭曲，同时保留天空与大气效果。',
  "The title's own render size as a part of the output size; while DLSS or FSR upscales its size is used instead.":
    '游戏自带渲染分辨率占输出尺寸的比例；开启 DLSS 或 FSR 超分后改用超分模式的尺寸。',
  "The title's temporal anti-aliasing: 0 turns it off, above 0 on (1 is the title's default).":
    '游戏自带的时间抗锯齿：0 为关闭，大于 0 为开启（1 是游戏默认值）。',
  "The title's motion blur.": '游戏自带的动态模糊。',
  "Longest blur, the limit of the motion blur's length (the title's default is 16).":
    '模糊的最大长度上限（游戏默认值为 16）。',
  "Strength of the motion blur, a factor on its length (the title's default is 1).":
    '动态模糊的强度，作为模糊长度的倍数（游戏默认值为 1）。',
  "The picture's gamma, 2.4 at the title's default of 15 (gamma x 0.0533 + 1.6).":
    '画面伽马值。游戏默认值为 15 时对应 2.4（换算关系：伽马 × 0.0533 + 1.6）。',
  'Display refreshes a frame; it sets the frame rate only while the frame-rate cap is 0.':
    '显示器每次刷新才出一帧；仅在帧率上限为 0 时由它决定帧率。',

  // ── 简短说明（controls 表） ────────────────────────────────
  'Borderless fills the whole monitor with Direct Flip and instant Alt+Tab (default). Windowed uses a standard movable frame. Alt+Enter toggles anytime.':
    '无边框会铺满整块显示器，支持 Direct Flip 与瞬时 Alt+Tab（默认）。窗口化使用标准可移动边框。随时可用 Alt+Enter 切换。',
  'HDR10 output (BT.2020 PQ). Requires Windows HDR enabled on an HDR display; falls back cleanly to SDR otherwise (applies on next launch).':
    'HDR10 输出（BT.2020 PQ）。需要在 HDR 显示器上开启 Windows HDR，否则会安全回落到 SDR（下次启动生效）。',
  'Output display resolution.': '输出显示分辨率。',
  'Target frame-rate cap. Leave Auto or pick 60 for smooth pacing.':
    '目标帧率上限。保持自动，或选 60 以获得稳定的节奏。',
  'Render at a lower internal resolution and reconstruct cleanly with DLSS or FSR.':
    '以更低的内部渲染分辨率出图，再用 DLSS 或 FSR 干净地重建。',
  'Replaces built-in spatial RT denoisers with NVIDIA DLSS Ray Reconstruction (Preset F). Requires nvngx_dlssd.dll in Runtimes.':
    '用 NVIDIA DLSS 光线重建（预设 F）替换自带的空间光追降噪器。需要在运行库中提供 nvngx_dlssd.dll。',
  'DLSS sharpening filter: RCAS prevents halos and damps RT grain (default); CAS adds extra micro-contrast pop.':
    'DLSS 锐化滤镜：RCAS 抑制光晕并压住光追噪点（默认）；CAS 增强微对比、画面更「跳」。',
  'Inserts generated frames between rendered frames for smoother motion.':
    '在真实渲染帧之间插入生成帧，运动更顺滑。',
  'DLSS uses NVIDIA Streamline (highest image quality); FSR works on any GPU.':
    'DLSS 走 NVIDIA Streamline（画质最好）；FSR 任意显卡可用。',
  'Reduces input latency, especially helpful with DLSS Frame Generation.':
    '降低输入延迟，配合 DLSS 帧生成时收益尤其明显。',
  'Lowering texture detail saves VRAM on 8 GB GPUs.': '降低纹理细节可为 8 GB 显存的显卡省出空间。',
  'Camera and object motion blur.': '相机与物体动态模糊。',
  'Experimental. Off keeps distant scenes and backgrounds sharp (applies on next launch).':
    '实验性功能。关闭后远景与背景保持清晰（下次启动生效）。',
  'Experimental. Off removes corner darkening; uses translated composite shader on next launch.':
    '实验性功能。关闭后取消四角压暗；下次启动时启用转译后的合成着色器。',
  'Experimental (build 1.0.2.1). Off removes extra dark vignette when aiming or driving fast.':
    '实验性功能（1.0.2.1 版本）。关闭后瞄准或高速驾驶时不再叠加暗角。',
  'Display brightness curve. Auto matches the console default (2.40).':
    '显示亮度曲线。自动即主机默认值（2.40）。',

  // ── 顶栏标题（源码里带 <b> 拼接，按整串匹配） ──────────────
  'Playing GTA VI': '游戏中 · GTA VI',
  'Preparing shaders': '正在预编译着色器',
  'Set up VODKA': '设置 VODKA',
  'Signed runtimes & MFG-Unlocker': '已签名运行库与 MFG-Unlocker',
  'Synced with settings.ini and the launcher config. Changes save automatically and apply the next time the game starts.':
    '与 settings.ini 及启动器配置同步。改动会自动保存，并在下次启动游戏时生效。',

  // ── 电脑体检页（部分文案来自 Rust pcsetup.rs） ──────────────
  'Nothing changes until you press a button.': '在你按下按钮之前不会改动任何设置。',
  'Graphics card': '显卡',
  'NVIDIA driver': 'NVIDIA 驱动',
  'Windows pagefile': 'Windows 页面文件',
  'Hardware-accelerated GPU scheduling': '硬件加速 GPU 计划',
  'Game files': '游戏文件',
  'Info': '信息',
  'Controller remappers': '手柄映射程序',
  'Memory and disk': '内存与磁盘',
  'System managed: Windows grows it when the game needs more memory.':
    '由系统托管：游戏需要更多内存时 Windows 会自动扩大。',
  'On (needed for DLSS Frame Generation).': '已开启（DLSS 帧生成所需）。',
  'Choose the game folder in Settings → Game & Paths first.': '请先在「设置 → 游戏与路径」中选择游戏目录。',
  "None running. If buttons still feel swapped, turn off Steam Input for VODKA (when added to Steam) and the controller's own remap app (e.g. SCUF).":
    '当前没有运行。若按键仍然错位，请关闭 Steam 输入（VODKA 加入 Steam 时）以及手柄自带的映射程序（如 SCUF）。',

  // ── 运行库页（描述来自 Rust runtimes.rs） ──────────────────
  'Microsoft’s Direct3D 12 runtime.': '微软 Direct3D 12 运行时。',
  'Window and controller support.': '窗口与手柄支持。',
  'DLSS upscaling for GeForce RTX.': 'GeForce RTX 的 DLSS 超分辨率。',
  'DLSS Ray Reconstruction denoiser (nvngx_dlssd.dll) for GeForce RTX.':
    'GeForce RTX 的 DLSS 光线重建降噪器（nvngx_dlssd.dll）。',
  'Hardware INT8 Tensor Core acceleration for DLSS SR & Ray Reconstruction on GeForce RTX 20/30 (sdli1995/dlssg_for_sm86).':
    'GeForce RTX 20/30 上用于 DLSS 超分与光线重建的 INT8 Tensor Core 硬件加速（sdli1995/dlssg_for_sm86）。',
  'FSR upscaling and universal 2× frame generation for any Direct3D 12 GPU.':
    '适用于任意 Direct3D 12 显卡的 FSR 超分与通用 2× 帧生成。',
  'Native DLSS frame generation and Reflex (RTX 40/50 native; RTX 20/30 with MFG-Unlocker).':
    '原生 DLSS 帧生成与 Reflex（RTX 40/50 原生支持；RTX 20/30 需 MFG-Unlocker）。',
  'Unlocks native Streamline DLSS Frame Generation (2×–4×) on GeForce RTX 20/30/40 series (dashdogy/MFG-Unlocker).':
    '在 GeForce RTX 20/30/40 系列上解锁原生 Streamline DLSS 帧生成（2×–4×）（dashdogy/MFG-Unlocker）。',
  'RTX 20/30 INT8 Acceleration': 'RTX 20/30 INT8 加速',

  // ── 控制台与设置页残留 ────────────────────────────────────
  'No output yet. Launch the game or prepare shaders to stream live logs.':
    '暂无输出。启动游戏或预编译着色器后即可实时查看日志。',
  "Loads the bundled VI-Ultrawide mod by outcome: renders at your monitor's own resolution (21:9, 32:9) with the HUD and menus fitted to it. Options in ultrawide\\uw-options.ini.":
    '加载内置的 VI-Ultrawide 效果模组：按显示器本身的分辨率（21:9、32:9）渲染，HUD 与菜单会适配该比例。选项位于 ultrawide\\uw-options.ini。',
  'Experimental (partial). Off removes dark top/bottom/side screen gradients; re-enable if blocky artifacts appear.':
    '实验性（部分生效）。关闭后会去掉上/下/左右的黑边渐变；若出现块状瑕疵请重新开启。',
  'Experimental. Off skips heat shimmer distortion in early composite & scattering while keeping sky/atmosphere intact.':
    '实验性。关闭后在早期合成与散射中跳过热浪扭曲，天空与大气效果保持完整。',

  // ── 选项值 ────────────────────────────────────────────────
  Off: '关闭',
  On: '开启',
  Auto: '自动',
  Default: '默认',
  Native: '原生',
  Quality: '质量',
  Balanced: '均衡',
  Performance: '性能',
  'Ultra Quality': '超高质量',
  'Ultra Perf': '超高性能',
  'Auto (Desktop)': '自动（桌面）',
  Borderless: '无边框',
  Windowed: '窗口化',
  Boost: '加速',
  Full: '完整',
  Stock: '原生',
  '1 level down': '降低 1 级',
  '2 levels down': '降低 2 级',
  '−1 Level': '−1 级',
  '−2 Levels': '−2 级',
  'Tap A': '轻点 A',
  'Hold A': '长按 A',
  'Click LS': '按下 LS',
  'Hold LS': '长按 LS',
  'Auto (PC)': '自动（PC）',
  'PC Keys': 'PC 按键',
  'Auto (1.5s)': '自动（1.5 秒）',
}

/** 含变量的动态文案：正则 → 替换模板（不改变其中的数字与专名）。 */
const RULES: Rule[] = [
  [/^Install All Missing \((\d+)\)$/, '安装全部缺失项（$1）'],
  [/^Missing \((\d+)\)$/, '缺失（$1）'],
  [/^Installed \((\d+)\)$/, '已安装（$1）'],
  [/^Translating shaders · ([\d,]+) \/ ([\d,]+)$/, '正在转译着色器 · $1 / $2'],
  [/^Scanning game shader archives.*$/, '正在扫描游戏着色器归档（首次约 1–2 分钟）…'],
  [/^VODKA v([\d.]+) is available$/, 'VODKA v$1 已发布'],
  [/^Cache directory: (.+)$/, '着色器缓存目录：$1'],
  [/^check (.+) in PC Setup$/, '在「电脑体检」里检查 $1'],
  [/^Console: (.+)$/, '主机：$1'],
  [/^Auto \((.+)\)$/, '自动（$1）'],
  [/^(\d+) levels? down$/, '降低 $1 级'],
  [/^(\d+) fps$/, '$1 帧'],
  [/^VODKA v([\d.]*) · Quick settings save automatically and apply when the game starts\.$/,
    'VODKA v$1 · 快捷设置会自动保存，游戏启动时生效。'],
  [/^([\d,]+) \/ ([\d,]+) verified · SHA-256$/, '$1 / $2 已验证 · SHA-256'],
  [/^([\d,]+) lines captured$/, '已捕获 $1 行'],
  [/^Running (\d{2}:\d{2})( · (\d+) FPS)?$/, '运行中 $1$2'],
  [/^Shaders ?(\d+%)?$/, '着色器 $1'],
  // 兜底：内联标签里的片段可能已被单独翻译，整串此时已是中英混排
  [/^PC\s*体检$/, '电脑体检'],
  [/^(?:游戏中|正在运行)\s*GTA VI$/, '游戏中 · GTA VI'],
  [/^正在预编译\s*着色器$/, '正在预编译着色器'],
  [/^设置\s*VODKA$/, '设置 VODKA'],
  [/^(?:准备|可以)\s*开始游戏$/, '可以开始游戏'],
  [/^Version ([\d.]+)\.$/, '版本 $1'],
  [/^(\d+) GB RAM\. (\d+) GB free on the shader cache drive\.$/, '$1 GB 内存，着色器缓存盘剩余 $2 GB'],
  [/^Missing: (.+)$/, '缺失：$1'],
  [/^(\d+)\s*\/\s*(\d+) Verified$/, '$1/$2 已验证'],
]

const SKIP = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'NOSCRIPT', 'KBD', 'SVG'])
const ATTRS = ['title', 'aria-label', 'placeholder']

function tr(raw: string): string | null {
  const core = raw.trim()
  if (!core) return null
  const hit = DICT[core]
  if (hit) return hit
  for (const [re, rep] of RULES) {
    if (re.test(core)) return core.replace(re, rep)
  }
  return null
}

function wrap(original: string, translated: string): string {
  const lead = original.match(/^\s*/)?.[0] ?? ''
  const trail = original.match(/\s*$/)?.[0] ?? ''
  return lead + translated + trail
}

let busy = false

function translateTextNode(node: Text): void {
  const parent = node.parentElement
  if (!parent) return // 已在整串替换中被摘除
  if (SKIP.has(parent.tagName)) return
  if (parent.closest('[data-zh-skip]')) return
  const value = node.nodeValue ?? ''
  const out = tr(value)
  if (out === null) return
  const next = wrap(value, out)
  // 值没变就不写：characterData 是被监听的，重复写同一个值会无限自触发
  if (next === value) return
  node.nodeValue = next
}


function translateAttrs(el: Element): void {
  for (const attr of ATTRS) {
    const value = el.getAttribute(attr)
    if (!value) continue
    const out = tr(value)
    if (out === null || out === value) continue // 同上，避免 attributes 自触发
    el.setAttribute(attr, out)
  }
}

function walk(root: Node): void {
  // 「先收集、再修改」：改动 DOM 会摘掉正在遍历的节点，边遍历边改会让
  // TreeWalker 原地打转（渲染进程 100% CPU 卡死）。所以先把目标收集成
  // 静态数组，再统一做替换。
  const composeTargets: Element[] = []
  const textNodes: Text[] = []

  if (root.nodeType === Node.TEXT_NODE) {
    textNodes.push(root as Text)
    // 文本节点单独被插入时（innerHTML 逐节点渲染），整串词典只可能命中它的祖先
    let up = (root as Text).parentElement
    for (let i = 0; i < 4 && up; i++, up = up.parentElement) composeTargets.push(up)
  } else if (root.nodeType === Node.ELEMENT_NODE) {
    const el = root as Element
    if (SKIP.has(el.tagName)) return
    translateAttrs(el)
    composeTargets.push(el)
    el.querySelectorAll(COMPOSE_SELECTOR).forEach(node => composeTargets.push(node))
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
    let current = walker.nextNode()
    while (current) {
      if (current.nodeType === Node.TEXT_NODE) textNodes.push(current as Text)
      else {
        const ce = current as Element
        if (!SKIP.has(ce.tagName)) translateAttrs(ce)
      }
      current = walker.nextNode()
    }
  } else {
    return
  }

  // 整串优先：先做父级合成，避免 `<b>` 里的片段先被单独译掉
  for (const el of composeTargets) composeElement(el)
  for (const node of textNodes) translateTextNode(node)
}

/**
 * 只有纯排版标签才允许被「整串替换」吃掉。SPAN 往往是结构节点（图标位、
 * 状态文字、计时器），吃掉会把源码里按 id 找的节点弄丢，所以一律不碰。
 */
const INLINE = new Set(['B', 'I', 'EM', 'STRONG'])
const COMPOSE_SELECTOR = 'h1, h2, h3, p, small, strong'

/**
 * 顶栏标题这类文案在源码里是 `'Set up <b>VODKA</b>'` 形式，DOM 里被拆成多个节点，
 * 逐节点匹配不到。这里按「整串文本」再匹配一次：只有当子元素全是排版标签、
 * 且整串命中词典时才整体替换，避免误伤带图标或事件的容器。
 */
function composeElement(el: Element): void {
  const kids = el.children
  if (kids.length === 0 || kids.length > 3) return
  if (el.closest('[data-zh-skip], pre, code, textarea, kbd')) return
  for (const kid of Array.from(kids)) {
    if (!INLINE.has(kid.tagName)) return
    // 带 id / data-* 的子节点是代码里会再去取的锚点，不能合并掉
    if (kid.id) return
    for (const attr of Array.from(kid.attributes)) {
      if (attr.name.startsWith('data-')) return
    }
  }
  const flat = (el.textContent ?? '').replace(/\s+/g, ' ').trim()
  const hit = tr(flat)
  if (!hit || hit === flat) return
  el.textContent = hit
}

/** 安装中文层：先整体翻译一次，再持续监听后续渲染。可重复调用。 */
export function installZhCN(): void {
  if (typeof document === 'undefined') return
  const html = document.documentElement
  if (html.getAttribute('lang') === 'zh-CN' && html.dataset.zhCn === '1') return
  html.setAttribute('lang', 'zh-CN')
  html.dataset.zhCn = '1'

  const translateAll = (): void => {
    if (!document.body) return
    busy = true
    try {
      walk(document.body)
    } finally {
      busy = false
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', translateAll, { once: true })
  } else {
    translateAll()
  }

  const observer = new MutationObserver(records => {
    if (busy) return
    busy = true
    try {
      for (const record of records) {
        if (record.type === 'characterData') {
          if (record.target.nodeType === Node.TEXT_NODE) translateTextNode(record.target as Text)
        } else if (record.type === 'attributes') {
          if (record.target.nodeType === Node.ELEMENT_NODE) translateAttrs(record.target as Element)
        } else {
          record.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) walk(node)
          })
        }
      }
    } finally {
      busy = false
    }
  })

  const start = (): void => {
    if (!document.body) return
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    })
  }

  if (document.body) start()
  else document.addEventListener('DOMContentLoaded', start, { once: true })
}
