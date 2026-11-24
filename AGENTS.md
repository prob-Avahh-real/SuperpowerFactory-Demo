# SuperpowerFactory-Demo（实验原型）

黑客松青年情感化出行路线 Web/PWA 早期实验工作区（多页面 HTML 原型 + Vue 3 / Vite 脚手架，后续演进见 `experiments/心情地图`）。

## 用途与 Target 判定

| 平台 | 需要? | 方式 |
|------|-------|------|
| 移动端 | 可选 | 手机浏览器 / PWA 访问（实验原型，未封装 Capacitor 原生壳） |
| 智能硬件 | 不适用 | 城市游玩路线与打卡 Web 原型，无穿戴设备需求 |

## 命令

```bash
npm install
npm run dev
npm run type-check
npm run build
```

## Harness / Loop（助手）

- 遵循根 `/Users/skat/AGENTS.md`：**Harness Engineering** + **Loop Engineering**
- 实验原型归口于 `experiments/`：当前无自动化测试套件（诚实记录 `no test sensor`），不伪造空测试

## 验证环 / Done

```bash
npm run type-check
npm run build
```

**Done 示例**：`vue-tsc` 类型检查与 `vite build` 产物构建通过。
