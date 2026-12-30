# CardFilter 小型 VPS 部署

GitHub Actions 负责安装依赖、构建所有静态页面、打包和运行 PM2 测试。VPS 只接收压缩包、验证 SHA-256、解压并重启一个 Node.js 进程。无需在 VPS 上克隆项目或运行 npm ci 与 next build。

## 上线前

1. **先关闭旧部署的自动构建触发器**，例如面板中的 Git 自动部署、Webhook 或定时拉取构建任务。保留旧站进程和反向代理，方便迁移失败时继续提供服务。新工作流无法关闭已有的外部任务。
2. 服务器需为 Linux x86_64、glibc（建议 Ubuntu 22.04 或更新版本），有 Node.js 22、PM2 6、Bash、curl、tar、gzip、sha256sum、flock 和 GNU coreutils。使用专用非 root 账户。确保非交互 SSH 会话也能执行 node 和 pm2。ARM64 和 Alpine 需要匹配的构建环境，当前脚本会拒绝发布到这些系统。
3. 预留至少 3 GB 可用磁盘作为起点。切换期间可能同时存在三份解压目录及一个压缩包。每次成功后仅保留当前和上一版。应用默认监听 127.0.0.1 的 3100 端口，首次部署选一个空闲端口。
4. 在 GitHub 仓库 Settings → Environments 新建 production，限制部署分支为 main。为部署账户单独创建 SSH 密钥对，公钥放入该账户 authorized_keys，私钥仅放入下表的环境 Secret。不要把密钥提交到仓库。

| production 环境 Secret | 内容 |
| --- | --- |
| VPS_HOST | 域名或 IPv4，不含协议与端口 |
| VPS_USER | 专用账户名 |
| VPS_SSH_KEY | 专用 SSH 私钥全文，供无人值守登录 |
| VPS_KNOWN_HOSTS | 经服务器控制台核对指纹的完整 known_hosts 行，非标准端口使用 `[host]:port` 格式 |

已有的同名仓库 Secrets 也可使用。两个端口优先读取同名 Secret，其次读取下表的仓库变量，最后采用默认值。无需重复配置。部署脚本会自动将 `$HOME/.local/bin` 加入 PATH。

在 Settings → Secrets and variables → Actions → Variables 配置仓库变量。

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| VPS_SSH_PORT | 22 | SSH 端口 |
| APP_PORT | 3100 | 应用本机端口 |
| NEXT_PUBLIC_SITE_URL | https://cardfilter.app | 编译时公开站点地址 |
| VPS_AUTO_DEPLOY | 未开启 | 仅设为小写 `true` 时，推送 main 后自动发布 |

## 首次切换

1. 工作流进入 main 后，进入 Actions → CardFilter standalone。普通推送仅构建和测试，纯 Markdown 或巡检哈希变更跳过。也可以 Run workflow，选择 main 并保持 deploy 未选中。成功的压缩包保留 3 天。此仓库公开，产物中不能包含私钥或服务端密钥。
2. 核实构建通过后，在 main 手动 Run workflow，勾选 deploy。只有当前 main 最新版本允许发布。脚本写入 `~/cardfilter-standalone`，PM2 名称为 `cardfilter-standalone`。不要将这个名称或目录用于其他服务。
3. 用部署账户在服务器检查以下命令，若自定义端口请相应替换。

```bash
pm2 status
curl -fsS http://127.0.0.1:3100/_next/static/cardfilter-build.txt
curl -fsS http://127.0.0.1:3100/zh -o /dev/null
```

4. 将原域名的反向代理上游切到 `http://127.0.0.1:3100`，保留原 HTTPS、Host 和转发头。核对首页、中文详情和卡图后再停旧应用。脚本执行 pm2 save，首次需按服务器环境配置一次 pm2 startup，确保重启后恢复。若新旧应用无法同时驻留内存，应安排维护窗口。
5. 确认正常后设置仓库变量 VPS_AUTO_DEPLOY 为 true。删除该变量即可暂停后续自动部署。手动发布不受此开关影响。

## 故障处理

- 构建或校验失败不会切换服务。上传中断可能留下 incoming 目录下的残包，确认没有发布任务后再清理。
- 切换使用原子符号链接和单进程重启，期间可能短暂中断。检查版本标识和中文首页失败时，脚本尝试切回上一版并再次检查。首次部署没有上一版，失败时保持旧站反向代理不变。
- SSH 中断、磁盘耗尽、服务器重启等异常可能需要人工恢复。检查 `pm2 logs cardfilter-standalone --lines 60 --nostream` 和 `readlink ~/cardfilter-standalone/current`。若发布后发现业务问题，暂停自动部署，在仓库中回退有问题的提交，再从最新 main 手动发布。

## 体积和磁盘巡检

Actions 每次构建都会报告中英文关键页 HTML、gzip、RSC 和压缩包大小。单页超过 1 MiB 或超过关键页预算会在构建中告警。生产包测试会通过 HTTP 校验卡片目录的 gzip 解压、内容哈希和收藏分片完整性。反代需将 `/catalog/*.json.gz` 转发到应用并保留响应头。

部署脚本从第二次记录压缩包大小起，与上一版比较，增长超过 20% 时告警。发布成功后检查磁盘和当前版本路由缓存。监控只在版本目录写入采样值，不清理运行中的缓存。

持续巡检可由 VPS 现有监控以 cardfilter 用户每小时执行 `bash "$HOME/cardfilter-standalone/current/check-storage.sh"`，将非零退出码和输出接入告警。磁盘达到 75% 预警，85% 危急。缓存达到 1 GiB 或上次采样以来平均增长达到 200 MiB/h 时告警。两次采样需至少间隔 15 分钟，切换版本后重新采样。发布脚本不会修改服务器的定时任务。

选卡、动态、卡包与可选的站内使用计数见 [选卡与数据维护](./discovery.md)。
