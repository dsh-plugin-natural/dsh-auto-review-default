# 默认自动审查 · Auto review by default

新会话默认启用“自动审查”权限。已有会话保留上次的选择，即使清空会话或压缩上下文也不会改变。

![新会话默认使用自动审查，旧会话保留原先的只读模式](docs/preview.zh.svg)

## 安装与使用

在 DeepSeek Harness（DSH）的插件管理页，使用以下 Git 仓库地址安装并启用插件。

```text
https://github.com/dsh-plugin-natural/dsh-auto-review-default.git
```

需要支持“自动授权审查”的 DSH 版本。在插件详情里确认“自动授权审查”和“默认自动审查”都在运行，然后新建会话，查看输入框旁的权限菜单。无需在实验性插件里重复启用。

本插件只负责选择权限模式。DSH 的“自动审查”模式在沙箱外运行，由模型在工具执行前检查操作。模型可能误判，未通过审查的操作会交给你决定。你可以随时用 `/permission` 切换当前会话的模式。

## English

New DeepSeek Harness sessions start with **Auto review**. Existing sessions keep their permissions when you reopen or clear them, or compact their context.

![New sessions use Auto review. An existing session keeps Read Only.](docs/preview.svg)

Install the Git URL above in the DSH plugin manager. Use a DSH version that includes Auto review. Enable the plugin and check that both components are running. Open a new session and check the permission selector. You don’t need to enable Auto review separately under Experimental plugins.

This plugin only selects the mode. DSH Auto review runs without a sandbox. A model checks proposed tool calls and can make mistakes. You decide whether to allow calls that fail review. Use `/permission` to switch modes for the current session.

## License

[MIT](LICENSE). The shield artwork is adapted from [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness).
