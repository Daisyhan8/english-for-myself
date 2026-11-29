# English for Myself — 需求记录

2026-11-28

## 用户已确认
- 导入 iPad Apple Books 中可合法导出的图书；通过文件或分享导入，不绕过 DRM。
- 支持多种文件格式打开阅读，具体格式优先级待确认。
- 阅读时支持 Apple Pencil 写画。
- 研究接入 https://www.homeofpdf.com/index.html ，接口、版权及跨域可行性待核实。
- 保留现有学习功能和历史数据，优先免费方案。

## 已有功能（源代码核对）
180天课程；工作日60分钟、周末180分钟；5/25/60/180/240分钟目标；听说读写；英美发音及语速；单句循环；录音；词汇复习；阶段测评；学习记录；每周报告和课程导入；备份恢复；中英文界面。

## 建议方案（尚未确认）
PDF、EPUB、TXT、DOCX、HTML、图片；研究 MOBI/AZW3 转换。手写笔、荧光笔、橡皮擦、撤销恢复、批注保存和导出。书架、书签、阅读进度、查词、朗读、翻译、生词复习和阅读时长。优先本地存储及备份。

## 状态
阅读器尚未实现或测试。已删除聊天的详细约定无法完整恢复，不将建议视为已确认需求。

## 初始英语水平基线（历史版本及 app.js 报告字段核对）
- Listening: B2 initial
- Reading: B2
- Speaking: A2–B1 estimated（程序默认 B1）
- Writing: B1
以上为初始评估而非正式认证；原始答题、分数、错误分析及详细反馈尚未恢复。后续课程更新应结合此基线和最新学习报告，不将估测视为正式成绩。

## Visual theme (confirmed 2026-11-28)
Warm vintage study journal, cream and coffee colors, user-approved public autumn reading photo as cover and app icon. Preserve learning functions and stored data; no paid services.


## Grammar Studio study time
Confirmed: 90-day grammar study is an additional 30 minutes every day, separate from the original 180-day curriculum and its existing study time settings.

Grammar duration is user-adjustable independently for weekdays and weekends (default 30 minutes each), without changing core curriculum settings.

## 全面课程升级（2026-11-30 已确认）

- 以 Raymond Murphy《English Grammar in Use》第五版的 B1–B2 语法分类和教学深度为参考，自编 90 天课程。每课有结构图、详细说明、8–12 个例句、10–15 道专项练习、易错点、翻译和造句及答案解析。
- 丰富全年前 180 天的听力、口语、阅读和写作教材。按阶段提高语言难度、语速和任务复杂度。为 60 分钟工作日和 180 分钟周末安排不同的学习量，支持自行设定时间。
- 主课和语法时长独立。语法工作日、周末均额外默认 30 分钟。改变时长时应调整材料、写作目标及分配的练习数量，并保留可选扩展。
- 保留原站点网址、复古暖色界面、Apple Pencil 批注、单击收藏单词、错题、图书馆、写作批改、学习记录及已有设备数据。主课保留固定的课程日 ID，改用新版课文，移除旧版内置主课及切换入口。旧课文上的手写批注仍保存在原有数据中，可随完整备份导出。保留已导入课程。旧语法课及其记录继续通过语法档案打开。

## Voice Studio 与离线音频（2026-11-30 已确认）

- 优先采用免费、许可合规的神经网络语音或已获授权的真人音频。逐步提高语速、复杂度和口音多样性。覆盖日常、商务、电话、访谈、新闻及叙事素材，按不同角色分配不同声音。
- 语音工作室支持检测设备语音、按美式/英式/澳式选择和试听具体声音、为对话角色设置声音、保存偏好以及管理应用下载。iPad 和 iPhone 的增强及高级系统声音由系统设置下载或移除。网页仅能使用系统暴露给浏览器的声音。
- 课程播放器支持 0.5–2.0 倍保调播放、全文及逐句播放、暂停与继续、跟读录音回放、单句或范围循环、循环次数、句间停顿、播放句高亮及默认隐藏原文。提供单词和例句发音。
- 离线音频支持按天、七天、30 天阶段或全部选择。显示打包大小、处理进度和浏览器提供的存储空间估计。六课共用一个 MP3。已下载的文件放在独立缓存，更新 App 壳时保留。缓存缺失时提示并尝试设备可用的系统语音。网页缓存受系统存储策略约束。
- 听力与口语训练共用预生成的美式/英式多角色语料。澳式、阅读和写作参考、语法例句、词汇及图书馆文档采用设备端语音，质量视已装声音与浏览器支持而定。
- 优先采用同源静态 MP3，避免把神经模型安装到手机上或请求实时音频服务。原始文本由本项目编写。预生成音频使用 Kokoro-82M v1.0，不含教材录音或付费 API。模型及构建依赖不在网页运行。参见 [Kokoro 模型卡](https://huggingface.co/hexgrad/Kokoro-82M) 和 [ONNX 模型发布](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0)。
- 保持 GitHub Pages 现有地址，优先适配 iOS Safari 和添加到主屏幕的 PWA。在报告中分开标明实测设备、浏览器模拟、离线缓存测试和未实测项。付费服务须先确认；公开仓库禁止提交密钥。
