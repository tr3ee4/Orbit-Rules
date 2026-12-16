# 设计参考与外部依赖

本项目独立编写生成器、策略、选择器和测试。没有将下列两个项目的配置文件或规则库复制到发行包中。

- [Johnshall / Shadowrocket-ADBlock-Rules-Forever](https://github.com/Johnshall/Shadowrocket-ADBlock-Rules-Forever) 提供多套场景配置及定时构建，启发了多预设的组织方式。
- [LingJingMaster / Shadowrocket-Rules](https://github.com/LingJingMaster/Shadowrocket-Rules) 按服务拆分策略组及清单。这里采用英文分组，不预设国家或地区节点。
- [社区版使用手册](https://github.com/free-nodes/shadowrocket/blob/main/docs/shadowrocket_manual.md) 用于核对配置导入、全局路由和代理分组的操作。不同版本应以客户端为准。
- [OpenAI 网络建议](https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps) 可核对部分第一方主机。服务表为按场景整理的域名样本，未逐项实测，无法代表所有地区和服务依赖。

**可选远程依赖**　仅 Extended 或选择「标准 + 远程」时，客户端才会向 GitHub Raw 获取 [blackmatrix7 / AdvertisingLite](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Shadowrocket/AdvertisingLite) 的 AdvertisingLite_Domain.list。只使用其 DOMAIN-SET 部分，不含该项目的其他通用规则、重写或脚本。清单未打包或镜像，使用及再分发须遵循上游条件。远程服务可获知下载请求的网络信息。可用性、误拦率、更新频率和真实内容不受本仓库控制。

**透明度**　8 套预设内置全部域名匹配规则。GeoIP 仍依赖客户端数据库，域名解析依赖设备环境。扩展清单、应用真实流量、账号地区和套餐权益均不在离线模拟范围内。没有进行两个参考项目的真机横向评测。

**二维码编码器**　vendor/QRCode 来自 qrcode-terminal 0.12.0 中的 Kazuhiko Arase QRCode for JavaScript，保留原版权说明及 MIT 和 Apache-2.0 许可文本。网页直接打包本地编码器，不使用第三方二维码接口。上游来源见 [qrcode-terminal](https://github.com/gtanner/qrcode-terminal)。

**补充核对**　[Apple 企业网络主机说明](https://support.apple.com/zh-cn/101555) 用于核对部分更新、Apple 智能、Siri 与搜索相关主机。[GitHub Copilot 允许列表](https://docs.github.com/en/copilot/reference/copilot-allowlist-reference) 用于区分建议接口与遥测服务。遥测主机仅在 Privacy 中加入 Tracking。域名级策略无法识别同一主机下不同的请求路径。服务方变更与共享主机可能影响结果。
