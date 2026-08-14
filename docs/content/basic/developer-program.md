# 把你的网页 / App，挂成安卓的"常驻入口"：网页免 SDK，原生三步接入

> 悬浮捷径 SoftCircle 是一个迭代了 10 年的开放悬浮容器。本文只讲一件事：怎么用最低成本，让你的产品多一个"始终在用户眼前"的入口。

你花几个月打磨产品，用户装完之后，大部分时间却在手机里吃灰。不是产品不好——是"打开它"这个动作，成本太高了。

如果用户不用回到桌面、不用点图标，划一下负一屏就能用上你的功能，会怎样？

悬浮捷径 SoftCircle 已经把这个可能性做完了。它是一个开放的悬浮容器：能把任意内容（App、网页、Widget、原生视图）承载到自身的全局负一屏里，在任意界面悬浮呈现、呼之即来。你要做的，只是选一种方式接进来。

---

## 三种接法，按成本选

全局负一屏里的「第三方面板」是接入的统一入口，与五大内置面板同级。按你内容的形态，成本从零到三步：

![开发者悬浮共建计划 · 推广海报](/resources/poster-developer.png)

### 1. 网页 / Widget：零成本，免 SDK 开箱即用

这是最省事的一条路，适合绝大多数场景：

- **网页面板**：在负一屏嵌入任意网页（自定义 URL），比如你的落地页、活动页、工具页、攻略页。用户随拉随看。

  <img src="/resources/web-panel-preview.jpg" alt="悬浮网页面板效果" width="100%">

- **Widget 面板**：把系统或第三方小部件（地图、天气、步数等）直接放进负一屏，长按可排序、调尺寸。

  <img src="/resources/third-party-widget-effect.jpg" alt="Widget 面板效果" width="100%">

两者都由**用户自己添加**，你不用写任何接入代码。

> 💡 网页和 Widget 均**免 SDK、开箱即用**——把你现成的 URL 或系统部件放上来就行。

### 2. 原生视图（Native View）：三步接入，Cursor Skill 辅助

如果你想让 App 的原生界面也悬浮进负一屏，需要接入开源 SDK [FloatYourApp](https://github.com/SoftCircle314/FloatYourApp)。不是一句魔法，是清楚的三步：

1. **加依赖**：引入内嵌 `maven-repo/` 的 `implementation "com.softcircle.cardwidget:cardwidget-client:0.1.0"`
2. **注册面板工厂**：在 `Application.onCreate` 用 `CardWidgetClient.installPanels` DSL 声明你的面板
3. **声明 XML**：基于 `res/xml/card_widget_info_default.xml`，宿主扫描时不拉起进程

仓库自带 **Cursor Skill**，能按"依赖 → XML → installPanels → 验证"自动改你的工程，省掉手工对照。

> 💡 接的是专有 AAR（binary only），Demo、文档与 Skill 全开源。详细见 [快速接入](https://github.com/SoftCircle314/FloatYourApp/blob/main/docs/cardwidget/quickstart.md)。

![应用面板](/resources/third-party-app-panel.jpg)

---

## 不写一行代码，也能拿到一个"常驻入口"

这是最容易被忽略、却最划算的一条：

把你常用的**落地页、活动页、工具页**，通过「网页面板」免费嵌进用户的负一屏——**零成本、免 SDK**。你的获客页、活动页，从此不用等用户主动来找，而是永远挂在他划一下就能看到的界面上。

对用户来说，它是一个顺手的格子；对你来说，它是一个永远在线的入口。

---

## 为什么值得接：触达步骤从 3 降到 1

悬浮捷径 SoftCircle 本质上是你产品的**第二触点**：

- **触达更短**：用户不用回到你的 App 主页，在当前界面划一下负一屏就能呼出你的功能；
- **常驻系统层**：你的内容获得一个全局悬浮位，不再依赖用户主动打开 App；
- **形态全覆盖**：网页、Widget、原生视图，接入即共享这份全局悬浮能力。

说白了，触达从"回桌面找图标"的 3 步，降到"划一下负一屏"的 1 步。多一个入口，就多一次被用的机会——真正发光的是你自己的产品，悬浮捷径只是那个容器。

---

## 两处展示位，达标即上

接进来的优质内容，有机会出现在两个地方，不藏私：

- **App 内展示位**：用户在「添加面板」时，就能看到推荐的第三方内容——你的面板或原生视图可能被海量用户直接发现。
- **官网展示位**：softcircle.cn 上设有共建专区，对优质内容给予展示与署名。

> 💡 内容接入并达到基本质量，即有机会同时获得 App 内 + 官网的双重曝光。

---

## 怎么开始

三种方式任选，不用先加微信：

- **GitHub**：在 [FloatYourApp](https://github.com/SoftCircle314/FloatYourApp) 提 Issue / PR，或按 quickstart 自己先跑通 Demo
- **邮箱**：把你的接入想法或面板计划发到 **softcircle@foxmail.com**
- **交流群**：扫码加「悬浮捷径 SoftCircle」微信好友一起聊

![悬浮捷径 SoftCircle 微信二维码](/resources/qr_wechat_group.jpg)
