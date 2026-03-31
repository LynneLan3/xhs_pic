# xhs-card-generator

纯前端 + 本地轻量服务小红书卡片工具：
- 前端展示 28 种风格模板并手动选择
- MiniMax 文本模型生成“模板绑定文案”
- 前端生成 Python 脚本（要求 SVG -> PNG）
- 本地服务执行该 Python 脚本并把 PNG 回传前端，直接可下载

## 启动

1. 启动前端静态页（已在 8080 可用）
```bash
cd /Users/lanling/Desktop/xhs_pic/xhs-card-generator
python3 -m http.server 8080
```

2. 启动本地轻量服务（8787）
```bash
cd /Users/lanling/Desktop/xhs_pic/xhs-card-generator
python3 local_service.py
```

3. 打开页面
- [http://127.0.0.1:8080/index.html](http://127.0.0.1:8080/index.html)

## 页面流程

1. 在“风格模板库”手动选择一个模板
2. 输入 API Key、人设、主题
3. 点击“开始生成”
4. 点击“一键本地执行脚本”
5. 服务执行 `.py`，输出 SVG/PNG，前端自动导入 PNG 到结果区

## 本地服务接口

- `GET /health`
- `POST /run-python`
  - 入参：`{ script: string, jobName: string }`
  - 行为：保存脚本 -> 执行 -> 扫描输出目录中的 `.svg/.png` -> 返回 `dataUrl`

## 说明

- 纯前端无法直接运行本机 Python，所以通过本地服务桥接执行。
- 如果脚本依赖 `cairosvg` 未安装，可按脚本错误提示安装后重试。
