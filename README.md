# Orbit Rules · Shadowrocket

**v1.0.0-rc.1**　·　简体中文说明　·　英文策略组　·　9 套配置

在 [dist](dist/) 里选一份 `.conf`，或将 [index.html](index.html) 下载到本机后用浏览器打开。选择器支持组合服务、调整过滤强度、添加单域名例外、离线试算和导出。GitHub 文件浏览页只展示源码。如需在线运行，可把仓库根目录部署到 GitHub Pages。

> 候选版已通过本地生成和模拟分流测试，尚待 iOS 真机验证。请保留旧配置。文件不含节点、凭据或线路订阅，只在获准的网络及服务范围内使用。

## 先选一份

| 文件 | 用途 | 未命中时 |
| --- | --- | --- |
| [Balanced](dist/Orbit-Balanced.conf) | 建议起点。13 个服务分组，标准广告拦截 | 国内 IP 直连，其他默认走节点 |
| [AIOnly](dist/Orbit-AIOnly.conf) | AI 对话、模型 API、编程助手 | 直连 |
| [VideoOnly](dist/Orbit-VideoOnly.conf) | YouTube、Netflix、Twitch 等视频服务 | 直连 |
| [AdBlock](dist/Orbit-AdBlock.conf) | 只过滤广告 | 直连 |
| [Study](dist/Orbit-Study.conf) | AI、文献、开发与协作 | 直连 |
| [Selective](dist/Orbit-Selective.conf) | 按已知服务分流，控制未知流量 | 直连 |
| [Privacy](dist/Orbit-Privacy.conf) | 日常配置加统计、崩溃上报和追踪过滤 | 同 Balanced |
| [Clean](dist/Orbit-Clean.conf) | 保持日常路由，关闭过滤以排查误拦 | 同 Balanced |
| [Extended](dist/Orbit-Extended.conf) | 日常配置加第三方广告域名表 | 同 Balanced |

除 Clean 外均含标准过滤。**专属模式只按清单分流**，没有应用级隔离。第三方登录、公共 CDN、硬编码 IP、地区限制及账号资格需分别检查。YouTube Music 与视频共享的域名归入 Video。国内视频站与部分国内 AI 站归入 Domestic。请按实际连接记录核对。


## 扫码导入

方法一：用 Safari 或 Shadowrocket 扫描二维码即可。  
方法二：在 Shadowrocket「配置」页面点右上角加号，粘贴规则地址下载。

导入后点击文件选「使用配置」，首页「全局路由」设为「配置」并重连。

### Balanced · 建议起点

13 个服务分组，标准广告拦截。国内 IP 直连，其他默认走节点。

规则地址：<https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/dist/Orbit-Balanced.conf>

<img width="200" height="200" alt="Orbit-Balanced 二维码" src="figure/Orbit-Balanced.png" />

### AIOnly · 只走 AI

AI 对话、模型 API、编程助手走节点，其余直连。

规则地址：<https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/dist/Orbit-AIOnly.conf>

<img width="200" height="200" alt="Orbit-AIOnly 二维码" src="figure/Orbit-AIOnly.png" />

### VideoOnly · 只走视频

YouTube、Netflix、Twitch 等视频服务走节点，其余直连。

规则地址：<https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/dist/Orbit-VideoOnly.conf>

<img width="200" height="200" alt="Orbit-VideoOnly 二维码" src="figure/Orbit-VideoOnly.png" />

### AdBlock · 只过滤广告

不做分流，只过滤广告，其余直连。

规则地址：<https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/dist/Orbit-AdBlock.conf>

<img width="200" height="200" alt="Orbit-AdBlock 二维码" src="figure/Orbit-AdBlock.png" />

### Study · 学习研究

AI、文献、开发与协作走节点，其余直连。

规则地址：<https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/dist/Orbit-Study.conf>

<img width="200" height="200" alt="Orbit-Study 二维码" src="figure/Orbit-Study.png" />

### Selective · 按清单分流

按已知服务分流，未知流量直连，控制面最小。

规则地址：<https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/dist/Orbit-Selective.conf>

<img width="200" height="200" alt="Orbit-Selective 二维码" src="figure/Orbit-Selective.png" />

### Privacy · 加强过滤

Balanced 加统计、崩溃上报和追踪过滤。

规则地址：<https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/dist/Orbit-Privacy.conf>

<img width="200" height="200" alt="Orbit-Privacy 二维码" src="figure/Orbit-Privacy.png" />

### Clean · 关闭过滤

保持 Balanced 路由，关闭过滤以排查误拦。

规则地址：<https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/dist/Orbit-Clean.conf>

<img width="200" height="200" alt="Orbit-Clean 二维码" src="figure/Orbit-Clean.png" />

### Extended · 远程广告表

Balanced 加第三方广告域名表（远程拉取）。

规则地址：<https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/dist/Orbit-Extended.conf>

<img width="200" height="200" alt="Orbit-Extended 二维码" src="figure/Orbit-Extended.png" />

## 启用

1. 在 Shadowrocket 首页添加自己的节点或订阅，保留现用配置。
2. 本地导入时打开「配置 → 从云导入」，选择已保存在设备或云盘里的文件。远程导入时在本仓库打开一份配置，复制 **Raw** 地址，在「配置 → ＋」粘贴并下载。不要复制 GitHub 的 blob 网页链接。
3. 点击文件，选「使用配置」。在首页把「全局路由」设为「配置」并重连。菜单随版本可能不同。
4. 在当前配置的代理分组内检查各组，随后查看客户端连接记录。若出现异常，切回旧配置重连并对照。

**示例**　希望视频走带宽充足的节点、AI 走稳定的节点时，选择 Balanced。在 AIExit、VideoExit 各选一个可用节点，再将 AI 指向 AIExit、Video 指向 VideoExit。默认 PROXY 跟随首页节点，直接选择 DIRECT 会直连。OtherExit 是其他服务共享的手选出口。节点池会匹配有名称的节点，请手动略过流量和到期提示。

## 规则执行顺序

1. 系统绕行和局域网。配置沿用系统 DNS，不安装证书或启用 HTTPS 解密。
2. 本人设置的精确主机例外。单行格式为 `api.example.org DIRECT`，也可选 PROXY 或 REJECT。
3. Ads，以及 Privacy 中的 Tracking。默认 REJECT。Extended 会在此后附加一个远程 DOMAIN-SET。
4. 服务域名。优先匹配层级更深的名称。例如 gemini.google.com → AI，scholar.google.com → Research，www.google.com → Google。
5. 视预设使用 GEOIP,CN 和 FINAL。设备的 GeoIP 数据决定结果，选择器只显示条件。

[规则目录](rules/) 分为 13 份服务表与 2 份过滤表，另有一份例外模板。一个域名一行，默认包含子域。前缀 `=` 表示仅匹配该主机。保存为小写 ASCII 或 Punycode。自定义时取消一个服务组后，该域名仍可能落入更宽的父域策略。例如只启用 Google 时，Gemini 可能匹配 google.com。

## 维护与发布

依赖 Node.js 22 或 24，不需要安装第三方包。在仓库根目录运行以下命令。

```sh
node src/build.js
node src/build.js --check
node --test tests/*.test.js
sha256sum -c dist/SHA256SUMS
```

Windows PowerShell 可用 `node --test` 自动发现测试，使用 `Get-FileHash -Algorithm SHA256 .\dist\Orbit-Balanced.conf` 核对单个文件。macOS 可用 `shasum -a 256 -c dist/SHA256SUMS`。

- [构建与发布](docs/RELEASE.md) · [实机验收](docs/DEVICE.md) · [参考资料与边界](docs/SOURCES.md)
- `src/engine.js` 同时用于网页和命令行。直接编辑 dist 或 index.html 会在重建时丢失。
- GitHub Actions 在提交和拉取请求时核对产物、测试及哈希。每周及手动运行时另查远程域名表可用性。不会自动收录新域名或替你发布。
- 请勿将个人订阅、日志、私有域名或自定义例外上传至公开仓库。反馈问题时只提交必要的公开域名、预设、预期策略和脱敏后的实际策略。

---

© 2026 Joshie. 保留所有权利。源码与配置公开可见供审阅与个人使用，未经许可不得再分发或商用。反馈：tr3ee4@gmail.com
