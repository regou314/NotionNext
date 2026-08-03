# 全局负一屏

全局负一屏是悬浮入口的另一组成部分，把多种工具集成在一处，无需切换 App 即可完成多类操作。

---

## 侧边导航

屏幕边缘有一条**侧边导航条**（侧边栏），向内侧滑动即可拉出全局负一屏。

## 架构说明

全局负一屏是一套**多配置、多面板、左右滑动切换**的架构：每一个配置对应一个面板，不同面板承载不同类型的功能，用户可在面板之间横向滑动切换。

内置面板包括：

- **[聚合搜索面板](basic/panel-search.md)**：聚合 App、捷径、网址、小程序、联系人等入口，支持模糊 / 首字母 / 拼音搜索
- **[摄像头操控面板](basic/panel-camera.md)**：通过摄像头识别表情与手势，结合辅助服务隔空操控屏幕
- **[聚合网页面板](basic/panel-web.md)**：内置常用网页入口，一键打开
- **[计算器面板](basic/panel-calculator.md)**：内置计算器工具
- **[剪切板面板](basic/panel-clipboard.md)**：统一管理复制过的文本、图片等内容

除此之外，还可以添加**第三方面板**，把其它应用或自定义内容也放进负一屏。第三方面板与上方五大内置面板同级，是全局负一屏的一个独立入口。

![第三方面板在负一屏中的效果](/resources/third-party-panel-preview.jpg)

第三方面板包含以下三类：

- **[Widget 面板](basic/panel-widget.md)**：添加系统或第三方应用的小部件（地图、天气、运动步数等）；支持长按拖拽排序与长按编辑大小
- **[网页面板](basic/panel-third-web.md)**：在负一屏中嵌入任意网页，完全由用户自定义 URL
- **[应用面板 / Native View 面板](basic/panel-nativeview.md)**：由三方应用提供的原生视图面板；需接入 SDK

> 💡 提示：**Widget 面板、网页面板无需接入 SDK，开箱即用**；只有应用面板 / Native View 面板需要接入 SDK 才能悬浮第三方 App。其开源地址为 [github.com/SoftCircle314/FloatYourApp](https://github.com/SoftCircle314/FloatYourApp)，自带 skill，**一句话接入即可悬浮你的 App**——此时悬浮捷径 SoftCircle 本身可被当作一个「悬浮的展现容器」，承载第三方应用的内容。

## 面板排序

在负一屏的**主界面**中，面板列表支持**上下拖拽**来调整顺序。拖拽后的顺序会**实时映射到全局负一屏**——即你在列表中排好的先后次序，就是面板在负一屏中左右滑动时所呈现的次序。

> 💡 提示：调整面板上下顺序后无需额外保存，新的排列会立即在负一屏中生效。

## 面板详解

各面板的详细说明请见上方链接对应的独立文档：

- [聚合搜索面板](basic/panel-search.md)
- [摄像头操控面板](basic/panel-camera.md)
- [聚合网页面板](basic/panel-web.md)
- [计算器面板](basic/panel-calculator.md)
- [剪切板面板](basic/panel-clipboard.md)
