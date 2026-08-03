# 应用面板 / Native View 面板

应用面板（Native View 面板）由三方应用提供原生视图（Native View），例如示例中的「秒表演示」「运营演示」等，可作为独立面板出现在全局负一屏中。

![应用面板](/resources/third-party-app-panel.jpg)

## 使用方式

1. 在负一屏中进入「第三方面板」→「应用面板」。
2. 从列表中选择已接入的三方应用面板，即可将其置于负一屏。
3. 在负一屏中左右滑动即可找到并使用该应用面板。

## 接入 SDK

应用面板 / Native View 面板需要接入 SDK，才能把第三方 App 悬浮到负一屏中。

其开源地址为 [github.com/SoftCircle314/FloatYourApp](https://github.com/SoftCircle314/FloatYourApp)，**自带 skill，一句话接入即可悬浮你的 App**。

> 💡 提示：接入 SDK 后，三方应用的视图（View）即可在负一屏中呈现——此时悬浮捷径 SoftCircle 本身可被当作一个「悬浮的展现容器」，承载第三方应用的内容。相比之下，Widget 面板、网页面板均**无需接入 SDK**，开箱即用。
