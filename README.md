# Secret-Hitler-Online-CN

《秘密希特勒 Online》简体中文版，是原项目 [Secret-Hitler-Online](https://github.com/ShrimpCryptid/Secret-Hitler-Online) 的独立改编版本。游戏沿用原作的界面、玩法、规则和最多 10 人的房间系统，并增加房间实时语音。

## 版权与许可

原项目由 ShrimpCryptid 开发，改编自 Goat, Wolf, & Cabbage 的桌游《Secret Hitler》。原项目及其改编内容遵循 **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International（CC BY-NC-SA 4.0）**。完整许可文本保留在 [`LICENSE`](LICENSE) 文件中。

本中文版保留原作者、原项目、桌游作者及许可说明，并按相同许可发布。仅限非商业用途；使用者应遵守完整许可条款。本项目与桌游原作者无隶属或背书关系。

## 房间语音

语音使用浏览器 WebRTC 音频和游戏房间现有的 WebSocket 信令。每个房间最多 10 名玩家，语音信令只转发给同一房间的目标玩家。进入房间后可启用麦克风、静音，并选择麦克风和扬声器。离开房间或断线时会释放音频设备和连接；重连后会重新建立语音连接。

点对点媒体连接使用 STUN 辅助 NAT 穿透。部分企业网络、对称 NAT 或严格防火墙环境需要部署 TURN 服务，设置 `REACT_APP_ICE_SERVERS` 并为 TURN 提供有效凭据，才能保证不同网络间的连接。

## 开发与部署

前端位于 `frontend/`（React）；Java/Javalin 房间服务器位于 `backend/`，支持 HTTP 和 WebSocket。前端通过 `REACT_APP_SERVER_ADDRESS`、`REACT_APP_SERVER_ADDRESS_HTTP` 和 `REACT_APP_WEBSOCKET_HEADER` 指定后端地址。后端读取平台提供的 `PORT`。现有 Fly.io Docker 配置保存在 `backend/fly.toml` 和 `backend/Dockerfile`。

原项目支持的 5–10 人规则、身份分配、投票、政策和胜负判定均由原游戏引擎处理，本改编未更改其规则实现。

