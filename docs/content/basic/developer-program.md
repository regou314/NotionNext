# 开发者悬浮共建计划

<div style="background:#fff7e6;border:1px solid #ffd591;border-left:6px solid #fa8c16;border-radius:10px;padding:18px 22px;margin:8px 0 24px;">
  <span style="display:inline-block;background:#fa8c16;color:#fff;font-size:13px;font-weight:700;line-height:1;padding:5px 10px;border-radius:6px;margin-bottom:12px;letter-spacing:1px;">引 导 语</span>
  <p style="font-size:18px;font-weight:700;line-height:1.7;color:#ad4e00;margin:0;">大家都是把自己的产品做精做深。但是<strong style="color:#d4380d;">"进入产品"这个事是我们真有必要关心的</strong>——如果你的 app 或者网页<strong style="color:#d4380d;">一直都是悬浮的</strong>，比起用户点开桌面的 icon 意愿大多了，也会<strong style="color:#d4380d;">大大提升你的日活</strong>。</p>
</div>

悬浮捷径 SoftCircle 不仅是一个效率工具，更是一个**开放的悬浮容器**。我们面向第三方开发者发起「悬浮共建计划」，欢迎把你的 App、网站、Widget 或原生视图（Native View）接入进来，让它们能随时随地在任意界面悬浮呈现。

---

## 第三方面板（共建内容总览）

全局负一屏中的「第三方面板」是接入第三方内容的统一入口，与五大内置面板同级。它包含以下三类面板，开发者可按自身形态选择接入方式：

![开发者悬浮共建计划 · 推广海报](/resources/poster-developer.png)

### 1. Widget 面板

Widget 面板把系统或第三方应用提供的小部件（Widget）添加到全局负一屏中，例如地图、天气、运动步数等。

<img src="/resources/third-party-widget-effect.jpg" alt="Widget 面板效果" width="100%">

- **使用方式**：进入「第三方面板」→「Widget 面板」，从列表选择要添加的 Widget 即可置于负一屏；左右滑动即可找到并使用。
- **排序与尺寸**：支持长按拖拽排序、长按编辑大小。

> 💡 提示：Widget 面板**无需接入 SDK**，开箱即用。

### 2. 网页面板

网页面板在全局负一屏中嵌入任意网页，完全由用户自定义 URL，适合固定常用的网页工具或资料页（如豆包、千问、翻译、快递、游戏攻略、个人小抄、面试小抄等）。

<img src="/resources/web-panel-preview.jpg" alt="悬浮网页面板效果" width="100%">

- **使用方式**：进入「第三方面板」→「网页面板」，添加自定义网址即可作为面板出现在负一屏，可在任意界面随拉随看。

> 💡 提示：网页面板**无需接入 SDK**，开箱即用。

### 3. 应用面板 / Native View 面板

应用面板（Native View 面板）由三方应用提供原生视图（Native View），例如「秒表演示」「运营演示」等，可作为独立面板出现在全局负一屏中。

![应用面板](/resources/third-party-app-panel.jpg)

- **使用方式**：进入「第三方面板」→「应用面板」，选择已接入的三方应用面板即可置于负一屏。

应用面板 / Native View 面板需要**接入 SDK**，开源地址为 [github.com/SoftCircle314/FloatYourApp](https://github.com/SoftCircle314/FloatYourApp)，**自带 skill，一句话接入即可悬浮你的 App**。

> 💡 提示：接入 SDK 后，三方应用的视图（View）即可在负一屏中呈现——此时悬浮捷径 SoftCircle 本身可被当作一个「悬浮的展现容器」，承载第三方应用的内容。相比之下，Widget 面板、网页面板均**无需接入 SDK**，开箱即用。

---

## 给开发者的接入指引

| 你的内容形态 | 接入方式 | 是否需要 SDK |
| --- | --- | --- |
| Widget（系统/第三方小部件） | 用户直接添加，开箱即用 | 否 |
| 网页 / 自定义 URL | 用户自定义 URL，开箱即用 | 否 |
| 原生视图 / Native View（App） | 接入开源 SDK [FloatYourApp](https://github.com/SoftCircle314/FloatYourApp) | 是（一句话接入） |

---

## 给开发者朋友的免费资源

- **免费微网页**：通过「网页面板」即可把你的网页**免费**嵌入全局负一屏——无需接入 SDK、开箱即用。把你常用的活动页、工具页、攻略页放上来，零成本就能获得一个常驻的悬浮入口。

## 推荐位：共赢，所以不吝啬

悬浮捷径 SoftCircle 为参与悬浮共建的开发者准备了**推荐位**，让优质内容被更多用户看见。这是一项**共赢计划**，所以我们目前的推荐位**很慷慨、不吝啬**：

- **App 内推荐位**：在悬浮捷径 SoftCircle 的 App 里——例如用户在**添加面板**时，就会看到我们推荐的第三方内容。你的面板或原生视图，有机会出现在这里，被海量用户在「添加面板」时直接发现。
- **官网推荐位**：在 SoftCircle 官网（softcircle.cn）上，我们也设有推荐位，对优质共建内容给予展示与署名。

> 💡 提示：只要你的内容接入并达到基本质量，就有机会同时获得 **App 内 + 官网** 的双重推荐曝光。我们更愿意把曝光分享给共建伙伴，而不是藏着。

---

## 为什么悬浮捷径 SoftCircle 对开发者有帮助？

悬浮捷径 SoftCircle 本质上是一个**悬浮容器**：它把三方 App、三方网站的界面、Native View、Widget 都能集成到自身之上，并让它们**随时随地在任意界面悬浮出来，呼之则来，挥之则去**。

换句话说，悬浮捷径 SoftCircle 相当于是你 App 的一个**附属入口 / 第二触点**——

- **触达更短**：用户无需回到你的 App 主页，在当前界面即可随时呼出你的功能；
- **常驻系统层**：你的内容获得了一个全局悬浮展示位，不再依赖用户主动打开 App；
- **形态全覆盖**：无论是 App、网页还是 Widget，只要接入，就能共享 SoftCircle 的全局悬浮能力。

这是一项**绝对能提升开发者产品体验**的服务。想象一下：如果你的 App 或网页**始终悬浮**在用户当前界面之上，远比"打开浏览器看你的网站"或"点开桌面图标进你的 App"这种主动操作意愿大得多——用户触达成本越低，就越容易**提升日活（DAU）**。说到底，悬浮捷径 SoftCircle 只是提供了一个**悬浮的容器**而已，真正发光的是你自己的产品。

> 💡 提示：参与悬浮共建计划的开发者，其接入内容有机会随 SoftCircle 一起被更多用户使用；优质集成还会在官网展示并署名（参考 [终身会员免费计划](../basic/free-membership-plan.md) 的优质内容激励）。

---

## 加入共建交流群

如果你有想法、想参与悬浮共建计划，欢迎扫码加入「悬浮捷径 SoftCircle」微信群一起交流：

![悬浮捷径 SoftCircle 微信群二维码](/resources/qr_wechat_group.jpg)

> 该二维码 7 天内（8 月 11 日前）有效，过期后请重新获取最新二维码。
