# Orbit Rules · Shadowrocket

**v1.0.0-rc.3**　·　简体中文说明　·　英文策略组　·　9 套配置

在 [dist](dist/) 里选一份 `.conf`，或将 [index.html](index.html) 下载到本机后用浏览器打开。选择器支持组合服务、调整过滤强度、添加单域名例外、离线试算和导出。GitHub 文件浏览页只展示源码。如需在线运行，可把仓库根目录部署到 GitHub Pages。

> 候选版已通过本地生成和模拟分流测试，尚待 iOS 真机验证。请保留旧配置。文件不含节点、凭据或线路订阅，只在获准的网络及服务范围内使用。

## 二维码导入

- **还未公开**　完整源码包支持家庭局域网临时试扫。Windows 用户安装 Node.js 22 或 24 后可运行 Preview-Windows.cmd，按提示打开 preview/Import.html。临时服务会共享 9 份预设，仅限可信家庭网络，最长 15 分钟。
- **已经公开**　打开 index.html 的「04 扫码导入」，填入公开 GitHub 仓库，核对配置原文。可下载单码或 9 张码的 HTML 打印页。同一台 iPhone 也可直接点「在本机打开 Shadowrocket」。
- **扫码步骤**　用系统相机扫配置码，核对地址，点「使用配置」，把全局路由切到「配置」。若无法唤起，使用备用 HTTPS 码复制地址，在「配置 → ＋」下载。

[二维码、局域网试用与自动生成说明](docs/QR.md) · [配置文件目录](dist/)

## 先选一份

| 文件 | 用途 | 未命中时 |
| --- | --- | --- |
| [Balanced](dist/Orbit-Balanced.conf) | 建议起点。19 个服务分组，标准广告拦截 | 国内 IP 直连，其他默认走节点 |
| [AIOnly](dist/Orbit-AIOnly.conf) | AI 对话、模型 API、编程助手 | 直连 |
| [VideoOnly](dist/Orbit-VideoOnly.conf) | YouTube、Netflix、Twitch 等视频服务 | 直连 |
| [AdBlock](dist/Orbit-AdBlock.conf) | 只过滤广告 | 直连 |
| [Study](dist/Orbit-Study.conf) | AI、科研、开发、办公、邮件、云存储与翻译 | 直连 |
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

## 规则表二维码

23 份分类规则表的原始地址。规则表是域名清单，不是完整配置：扫码可查看原文，在自己的配置中可用 `DOMAIN-SET,地址,策略` 引用。完整配置扫码见上方「扫码导入」。

| **AI** · 114 条 | **Ads** · 267 条 | **Apple** · 20 条 | **AppleAI** · 6 条 |
| --- | --- | --- | --- |
| <img width="140" height="140" alt="AI 规则表二维码" src="figure/rules/AI.png" /><br>[AI.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/AI.txt) | <img width="140" height="140" alt="Ads 规则表二维码" src="figure/rules/Ads.png" /><br>[Ads.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Ads.txt) | <img width="140" height="140" alt="Apple 规则表二维码" src="figure/rules/Apple.png" /><br>[Apple.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Apple.txt) | <img width="140" height="140" alt="AppleAI 规则表二维码" src="figure/rules/AppleAI.png" /><br>[AppleAI.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/AppleAI.txt) |

| **Developer** · 154 条 | **Domestic** · 170 条 | **Gaming** · 78 条 | **Google** · 32 条 |
| --- | --- | --- | --- |
| <img width="140" height="140" alt="Developer 规则表二维码" src="figure/rules/Developer.png" /><br>[Developer.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Developer.txt) | <img width="140" height="140" alt="Domestic 规则表二维码" src="figure/rules/Domestic.png" /><br>[Domestic.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Domestic.txt) | <img width="140" height="140" alt="Gaming 规则表二维码" src="figure/rules/Gaming.png" /><br>[Gaming.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Gaming.txt) | <img width="140" height="140" alt="Google 规则表二维码" src="figure/rules/Google.png" /><br>[Google.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Google.txt) |

| **Mail** · 30 条 | **Messaging** · 47 条 | **Microsoft** · 22 条 | **Music** · 52 条 |
| --- | --- | --- | --- |
| <img width="140" height="140" alt="Mail 规则表二维码" src="figure/rules/Mail.png" /><br>[Mail.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Mail.txt) | <img width="140" height="140" alt="Messaging 规则表二维码" src="figure/rules/Messaging.png" /><br>[Messaging.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Messaging.txt) | <img width="140" height="140" alt="Microsoft 规则表二维码" src="figure/rules/Microsoft.png" /><br>[Microsoft.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Microsoft.txt) | <img width="140" height="140" alt="Music 规则表二维码" src="figure/rules/Music.png" /><br>[Music.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Music.txt) |

| **Office** · 75 条 | **Overrides** · 0 条 | **Protected** · 35 条 | **Research** · 149 条 |
| --- | --- | --- | --- |
| <img width="140" height="140" alt="Office 规则表二维码" src="figure/rules/Office.png" /><br>[Office.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Office.txt) | <img width="140" height="140" alt="Overrides 规则表二维码" src="figure/rules/Overrides.png" /><br>[Overrides.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Overrides.txt) | <img width="140" height="140" alt="Protected 规则表二维码" src="figure/rules/Protected.png" /><br>[Protected.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Protected.txt) | <img width="140" height="140" alt="Research 规则表二维码" src="figure/rules/Research.png" /><br>[Research.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Research.txt) |

| **Social** · 53 条 | **Storage** · 39 条 | **Tracking** · 138 条 | **Translate** · 23 条 |
| --- | --- | --- | --- |
| <img width="140" height="140" alt="Social 规则表二维码" src="figure/rules/Social.png" /><br>[Social.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Social.txt) | <img width="140" height="140" alt="Storage 规则表二维码" src="figure/rules/Storage.png" /><br>[Storage.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Storage.txt) | <img width="140" height="140" alt="Tracking 规则表二维码" src="figure/rules/Tracking.png" /><br>[Tracking.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Tracking.txt) | <img width="140" height="140" alt="Translate 规则表二维码" src="figure/rules/Translate.png" /><br>[Translate.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Translate.txt) |

| **Travel** · 53 条 | **Updates** · 26 条 | **Video** · 120 条 |
| --- | --- | --- |
| <img width="140" height="140" alt="Travel 规则表二维码" src="figure/rules/Travel.png" /><br>[Travel.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Travel.txt) | <img width="140" height="140" alt="Updates 规则表二维码" src="figure/rules/Updates.png" /><br>[Updates.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Updates.txt) | <img width="140" height="140" alt="Video 规则表二维码" src="figure/rules/Video.png" /><br>[Video.txt](https://raw.githubusercontent.com/tr3ee4/Orbit-Rules/main/rules/Video.txt) |

## 启用

1. 在 Shadowrocket 首页添加自己的节点或订阅，保留现用配置。
2. 本地导入时打开「配置 → 从云导入」，选择已保存在设备或云盘里的文件。远程导入时在本仓库打开一份配置，复制 **Raw** 地址，在「配置 → ＋」粘贴并下载。不要复制 GitHub 的 blob 网页链接。
3. 点击文件，选「使用配置」。在首页把「全局路由」设为「配置」并重连。菜单随版本可能不同。
4. 在当前配置的代理分组内检查各组，随后查看客户端连接记录。若出现异常，切回旧配置重连并对照。

**示例**　希望视频走带宽充足的节点、AI 走稳定的节点时，选择 Balanced。在 AIExit、VideoExit 各选一个可用节点，再将 AI 指向 AIExit、Video 指向 VideoExit。默认 PROXY 跟随首页节点，直接选择 DIRECT 会直连。Research 可指向 ResearchExit，单独选择科研节点。其他服务可以共享 OtherExit。节点池会匹配有名称的节点，请手动略过流量和到期提示。

## 此版本的分组调整

| 新服务组 | 示例 | 默认策略 |
| --- | --- | --- |
| Mail | Gmail、Outlook、Proton Mail | PROXY |
| Storage | Drive、Dropbox、OneDrive | PROXY |
| Translate | DeepL、Google 翻译 | PROXY |
| Travel | Booking、Trip.com、Flightradar24 | PROXY |
| Updates | Apple 和 Windows 的部分更新主机 | DIRECT |
| AppleAI | Apple 智能、Siri 与搜索相关主机 | DIRECT |

Balanced、Selective、Clean、Privacy、Extended 使用全部服务组。Apple、AppleAI、Updates、Domestic 默认直连。Study 沿用原来的邮件和云盘覆盖，增加翻译组。AIOnly 不接管 AppleAI 或 Domestic。域名匹配无法按网页路径区分 www.google.com/maps 与 www.google.com/travel，两者都归 Google。AppleAI 只处理网络分流，不会更改产品可用地区。

在选择器中输入域名，展开「对比此域名在 9 套预设中的走向」。同一地址可并排比较默认命中策略，当前自定义结果单独显示。精确域名例外写入下载的本地文件，不会写入预设二维码。

## 规则执行顺序

1. 系统绕行和局域网。配置沿用系统 DNS，不安装证书或启用 HTTPS 解密。
2. 本人设置的精确主机例外。单行格式为 `api.example.org DIRECT`，在网页中也可选 PROXY、REJECT 或已勾选的服务组名，例如 `api.example.org AI`。切换预设保留例外，目标组未启用时会暂停导出。
3. Ads，以及 Privacy 中的 Tracking。默认 REJECT。Extended 在加载第三方 DOMAIN-SET 前，优先按原服务组处理 Protected.txt 中的 35 个完整主机名。用户例外始终优先于服务规则和过滤规则。
4. 服务域名。优先匹配层级更深的名称。例如 gemini.google.com → AI，scholar.google.com → Research，www.google.com → Google。
5. 视预设使用 GEOIP,CN 和 FINAL。设备的 GeoIP 数据决定结果，选择器只显示条件。

[规则目录](rules/) 分为 19 份服务表与 2 份过滤表，另有一份关键主机保护表和一份例外模板。一个域名一行，默认包含子域。前缀 `=` 表示仅匹配该主机。保存为小写 ASCII 或 Punycode。自定义时取消一个服务组后，该域名仍可能落入更宽的父域策略。例如只启用 Google 时，Gemini 可能匹配 google.com。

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
- GitHub Actions 在提交和拉取请求时核对产物、测试及哈希。每周及手动运行时另查远程域名表可用性。公开仓库推送或手动执行时生成固定到当前提交的二维码包 Orbit-QR。不会自动收录新域名或替你发布。
- 请勿将个人订阅、日志、私有域名或自定义例外上传至公开仓库。反馈问题时只提交必要的公开域名、预设、预期策略和脱敏后的实际策略。

---

© 2026 Joshie. 保留所有权利。源码与配置公开可见供审阅与个人使用，未经许可不得再分发或商用。反馈：tr3ee4@gmail.com
