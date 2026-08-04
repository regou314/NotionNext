# 自定义协议

在功能选择界面中，部分功能类型支持通过 **URL Scheme** 或 **Intent** 自定义启动任意 App 或系统组件。点击「+」选择「高级」，即可进入「添加快捷启动」界面来配置自定义协议。

![添加自定义协议界面](/resources/custom-protocol.jpg)

## 支持的格式

- **URL Scheme**：如 `weixin://dl/scan`、`mqqapi://...`，用于调起指定 App 的特定功能
- **网页链接**：如 `https://www.example.com`
- **Intent 旧格式**：`#Intent;component=com.example/.MainActivity;end`，用于调起指定的 Android 组件

## 添加步骤

1. 在功能选择界面点击「+」，选择「高级」
2. 在输入框粘贴 URL Scheme、网页链接或 Intent
3. 填写「快捷方式名称」
4. 点击「测试」，验证当前设备是否可处理该协议
5. 点击「添加」完成

> 💡 提示：保存前会校验当前设备是否可处理该协议，确保添加的快捷方式真实可用。
