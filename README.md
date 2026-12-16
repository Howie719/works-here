# 这里能用 · 慢一班

**Works Here — One Ferry Late**　·　3.4　·　单人浏览器游戏　·　英文对白与操作

[在线游玩 / Play in your browser](https://howie719.github.io/works-here/)

你刚租下鱼街的一间屋子。房东发来的照片漏了门牌，倒拍进了隔壁的半台饮料机。

船到盐埠还有大约三分钟。可以先去甲板上走走，找梅聊两句。靠岸以后，去夜市接班，或者买份晚饭到防波堤坐坐。地图会随着脚步慢慢展开。换个时辰，再去看看那家铺子。

## 上船

用支持 WebGL 的浏览器打开上方链接，点右上角的扬声器开启声音。桌面推荐 Chrome。也可以下载 [docs/index.html](docs/index.html) 单独离线打开。线上和离线进度分开保存。

| 动作 | 键鼠 | 触屏 |
| --- | --- | --- |
| 走路 | WASD，Shift 快走，Z 缓步 | 按住画面左下方推移 |
| 环顾 | 拖动画面 | 右手拖动 |
| 交谈或动手 | 靠近后按 E 或点图标 | 点动作图标 |
| 地图与笔记 | M | 点折图 |
| 口袋与返回 | Esc | 点口袋或关闭按钮 |
| 暂停与继续 | P | 在口袋里选 Pause，或点机台上的暂停键 |

## Build

Python 3.9+ · No package install or external asset downloads required.

```sh
python3 harbor/build.py
python3 -m http.server 8053 --bind 127.0.0.1 --directory docs
```

Open [localhost](http://127.0.0.1:8053/). The build combines the desk game in `src/`, the town and its soundscape in `harbor/src/`, the cabinets in `harbor/arcade/` and the local art and type into a single HTML file. GitHub Pages serves `docs/` on `main`.

Three.js is included under the [MIT license](harbor/vendor/three-LICENSE.txt). Font notices for [Shore](harbor/type/shore-LICENSE.txt), [Wharf Text](harbor/type/wharf-LICENSE.txt) and [Wharf Mono](harbor/type/wharf-mono-LICENSE.txt) are also embedded in the playable file.
