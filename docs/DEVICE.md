# iPhone / iPad 验收记录

当前状态为待实测。记录设备型号、系统版本、Shadowrocket 版本、配置文件哈希与测试日期。使用有权限的网络和账号。不要提交订阅链接、账号、节点地址或原始日志。

| 检查项目 | 期望结果 | 实测 |
| --- | --- | --- |
| 相机扫码 | 扫 Import 码能唤起应用，核对预设名称与原文 | 待测 |
| 备用及同机 | 可用 URL 码复制地址，手机内跳转可用 | 待测 |
| 局域网 | 试扫 9 套预设之一，关闭窗口后旧链接不可用 | 待测 |
| 本地及 Raw 导入 | 可使用配置，无解析报错，保留原文件 | 待测 |
| 启用和重连 | 全局路由为配置，首页节点和策略选择可确认 | 待测 |
| Balanced | gemini.google.com 命中 AI，youtubei.googleapis.com 命中 Video | 待测 |
| 独立出口 | 选定两个节点并分别绑定后，AI 和 Video 的连接记录符合选择 | 待测 |
| AIOnly / VideoOnly | 互相测试另一类服务的域名，未命中时直连 | 待测 |
| AdBlock | 已有连接记录中出现的广告域名命中 Ads，普通页面直连 | 待测 |
| Study | PubMed 命中 Research，GitHub 命中 Developer，DeepL 命中 Translate | 待测 |
| 新服务组 | mail.google.com → Mail、drive.google.com → Storage、booking.com → Travel | 待测 |
| 直连更新 | swcdn.apple.com → Updates、guzzoni.apple.com → AppleAI | 待测 |
| 独立科研出口 | Research 指向 ResearchExit，不影响 AI 和 Video 的选择 | 待测 |
| 自定义例外 | 启用 AI 后，单个主机可绑定 AI，停用该组时导出按钮应禁用 | 待测 |
| Selective | 未列入的普通站点直连 | 待测 |
| Privacy / Clean | 统计域名只在 Privacy 被 Tracking 拦截；检查登录、播放和购物流程 | 待测 |
| Extended | 远程域名表可加载；失败时切回 Balanced | 待测 |
| 使用体验 | 检查登录、文件上传、连续播放、消息通知、蜂窝网络切换 | 待测 |
| 恢复 | 重新启用旧配置后可恢复原有连接 | 待测 |

比较不同项目时，请固定设备、网络、节点、时间段和测试站点；每套配置重复测试。记录首次加载时间、可正常完成的任务数、误拦次数和规则更新失败次数。区分第三方远程表与内置清单，报告样本和失败案例。域名条目数不能直接代表广告过滤效果。
