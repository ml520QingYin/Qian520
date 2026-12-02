# The Price of Knowing：部署说明

## 文件
- `index.html`：幻灯片（共 15 页）
- `vote.html`：同学扫码后打开的手机投注页
- `live.js`：实时投注的数据中转（使用免费公共服务 ntfy.sh）
- `qr.js`：二维码生成器（MIT 开源库，本地运行，不依赖外网）
- `img/`：图片文件夹，见下方说明

## 部署到 GitHub Pages
1. 把整个文件夹上传到一个仓库，例如 `price-of-knowing`。
2. 打开 Settings → Pages，Source 选 `Deploy from a branch`，分支选 `main` / `(root)`。
3. 等 1～2 分钟，打开 `https://你的用户名.github.io/price-of-knowing/`。
4. 二维码会根据网址自动生成，不需要手动修改任何地方。

## 图片（放进 img/ 文件夹，文件名要一致）
| 文件名 | 用在哪页 | 下载地址（Wikimedia Commons） |
|---|---|---|
| cbot-night.jpg | 1 | https://commons.wikimedia.org/wiki/File:Cbot-close-night.jpg |
| polling-place.jpg | 3 | https://commons.wikimedia.org/wiki/File:Voting_United_States.jpg |
| tin.jpg | 4 | https://commons.wikimedia.org/wiki/File:Tin-2.jpg |
| hurricane.jpg | 5 | https://commons.wikimedia.org/wiki/File:Hurricane_Isabel_from_ISS.jpg |
| polymarket-1.png | 6 | 自己截图 polymarket.com |
| polymarket-2.png | 6 | 自己截图 polymarket.com |
| corn-pit-1993.jpg | 9 | https://commons.wikimedia.org/wiki/File:Chicago_bot.jpg |
| servers.jpg | 9 | https://commons.wikimedia.org/wiki/File:Servers_in_a_Rack.jpg |

页面会先找 img/ 里的本地图片，找不到再去 Wikimedia 在线加载。国内访问 Wikimedia 通常不稳定，建议把图片都下载放进 img/。

## 上课前一定要测试
1. 用电脑打开网站，翻到第 14 页。
2. 用两部手机（一部连校园 WiFi，一部用流量）扫码下注，看屏幕上的数字有没有变化。
3. 测试完点 **New round**，会生成新的二维码，清空测试数据。

如果课堂上实时投注连不上，可以用 **+ ODD / + EVEN** 按钮现场举手计票，每票 10 个币。

## 课堂操作
- 讲到第 14 页时，让同学扫码下注，等大约 1 分钟。
- 第一个问题之前，点 **Close betting**（关闭下注）。
- 每被问一个问题，就点一次 **+1**。
- 问答结束，**Settle** 连点两次，屏幕会显示获胜者。
- 快捷键：← → 翻页，N 打开讲稿，F 全屏。
