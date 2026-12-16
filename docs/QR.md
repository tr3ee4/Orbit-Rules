# Orbit Rules 扫码导入

配置码包含的是一份 .conf 的下载地址。手机要能访问该地址才可以导入。二维码不含节点、密码或个人订阅。请保留原配置，核对目标地址后再确认导入。

## 尚未发布时，先在家中试扫

1. 解压完整源码包，准备 Node.js 22 或 24。电脑和 iPhone 连接同一可信的家庭 Wi-Fi。不要在公共、校园或单位网络运行。此功能完全可选，也可直接下载 .conf 传到手机。
2. Windows 双击 Preview-Windows.cmd 并按提示继续。其他系统在解压目录中运行 `node src/preview.js`。如存在多个网卡，按提示选择家庭 Wi-Fi 对应的 IPv4 地址，例如 `node src/preview.js 192.168.1.20`，示例 IP 需换为本机地址。
3. 保持窗口开启，在电脑浏览器中打开新生成的 preview/Import.html。用 iPhone 相机扫一张码，按提示打开 Shadowrocket。若扫码不识别应用，打开 preview/URL.html，扫码复制直链，再在「配置 → ＋」中粘贴下载。
4. 确认文件名后选择「使用配置」，把「全局路由」切到「配置」并重新连接。仅测试一份时建议选择 Balanced。
5. 按 Ctrl+C 或关闭终端可停止共享，最多运行 15 分钟。重新启动后必须刷新页面使用新码。

临时服务绑定选定的内网地址和随机端口，只向内网地址响应，按随机路径提供通过校验的 9 份配置。仅在你主动运行时开启。使用未加密的 HTTP，不适合正式分发。不要转发或提交 preview 目录。网络隔离、系统权限或客户端限制可能导致访问失败。无需关闭防火墙或放宽网络限制，可改用本地文件导入。

## 公开发布后

- 将源码包解压后的内容放在公开仓库根目录，确保能直接看到 dist、.github、src 与 index.html。预设文件位于 dist/Orbit-场景名.conf。
- 在网页选择预设并滑至「04 扫码导入」。输入仓库主页或 owner/repository，再指定分支、标签或提交哈希。标准 GitHub Pages 项目地址会自动带入仓库名，默认分支为 main。
- 用「配置原文」核对公开链接及内容。分支地址所指向的文件可能变化，正式分发优先用已验收的提交哈希。Extended 仍依赖第三方域名表。
- 当前预设可保存 PNG 或 SVG。用「导出九宫格」生成可离线打开和打印的 HTML。切换二维码用途后再次导出可获得另一版。离线仅指显示二维码，手机仍需访问配置地址。
- 自定义分组、过滤强度或例外不会自动上传。自定义状态会隐藏预设二维码，避免把不同配置交给用户。

## 自动批量生成

在公开仓库推送提交或手动运行 Verify Orbit 工作流。检查通过后，工作流会按该提交的完整哈希生成名为 Orbit-QR 的构件。下载解压后可见下列文件。

| 文件 | 用途 |
| --- | --- |
| Import.html | 9 张唤起 Shadowrocket 的配置码 |
| URL.html | 9 张只含 HTTPS 地址的备用码 |
| Import-*.svg、URL-*.svg | 各 9 张可独立插入文档的矢量码 |
| Import.md、URL.md | 对应的 Markdown 九宫格，和同目录 SVG 一起使用 |

本地也可以运行 `node src/qrpack.js owner/repository main qr`。将 owner/repository 和 main 替换为实际公开仓库及版本。输出目录必须尚不存在。工作流只提供下载产物，不会向仓库自动提交文件。需要在仓库中展示时，可将生成的 qr 目录一同提交，在 README 中链接 qr/Import.md。

**手册内固定仓库**　运行 `node src/embed.js old.html new.html owner/repository main`，把包含嵌入标记的原手册写成预填仓库的新文件。仅更新面板。公开发布前要在手机上确认二维码可以导入，版本名、策略组、实际路由符合预期。

**格式参考**　[Shadowrocket URL Scheme 说明](https://github.com/Repcz/Repcz.github.io/blob/X/docs/shadowrocket/faq.md)。默认码使用 shadowrocket://config/add/ 加配置地址，不调用节点订阅接口。不同版本及扫码工具的支持程度可能不同。
