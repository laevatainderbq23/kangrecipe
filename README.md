# 康神开播了私房菜 — Capacitor Android 封装项目

本项目使用 **Capacitor 7** 将根目录下的 `index.html`（及同级静态资源）封装为 Android 工程，并通过 **GitHub Actions** 自动编译生成可直接安装的 Debug APK。

- **应用名称**：康神开播了私房菜
- **包名（applicationId）**：`com.family.kangrecipe`
- **系统兼容**：`minSdkVersion = 23`（Android 6.0+），`compileSdkVersion = 35` / `targetSdkVersion = 35`（Android 15）
- **APK 产物**：`kangrecipe-debug.apk`（Artifact 名称：`kangrecipe-debug-apk`，保留 30 天）

---

## 目录说明

```text
.
├── index.html                        # 主入口页面（直接覆盖此文件即可更新 App 内容）
├── scripts/prepare-web.mjs           # 构建脚本：将根目录静态资源整理复制到 www/
├── capacitor.config.json             # Capacitor 应用配置（appId / appName / webDir）
├── package.json                      # Node 依赖与构建脚本（要求 Node >= 20）
├── android/                          # Capacitor 生成的原生 Android 工程
└── .github/workflows/build-apk.yml   # GitHub Actions 自动编译 APK 工作流
```

> `www/` 与 `android/app/src/main/assets/public/` 为构建产物，已加入 `.gitignore`，每次执行 `npm run cap:sync` 或 CI 运行时会自动重新生成。

---

## 如何替换 `index.html`

1. 直接用你的正式页面覆盖根目录的 `index.html`。
2. 如果页面引用了本地图片、CSS 或 JS，直接放在根目录对应子文件夹（例如 `css/`、`js/`、`assets/`、`images/`），构建脚本会自动打包进 `www/`。
3. **刘海屏 / 状态栏适配建议**：在 `index.html` 的 `<head>` 中保留：
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
   ```
   并在页面顶部/底部容器使用 `env(safe-area-inset-top)` 与 `env(safe-area-inset-bottom)` 留出安全边距。
4. 如需本地预览同步结果（本机无需安装 Java/Android SDK）：
   ```powershell
   npm run cap:sync
   ```

---

## 首次推送到 GitHub 并自动编译 APK

在 GitHub 新建一个空仓库（不要勾选自动生成 README/.gitignore）后，在本目录执行：

```powershell
git init -b main
git add .
git commit -m "chore: init Capacitor Android project and APK workflow"
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

---

## 如何下载编译好的 APK

1. 打开你的 GitHub 仓库，切换到 **Actions** 标签页。
2. 等待 **Build Android Debug APK** 运行完成（也可以点击 **Build Android Debug APK → Run workflow** 手动触发）。
3. 点击该次运行记录，滑到底部 **Artifacts** 区域，下载 **`kangrecipe-debug-apk`**。
4. 解压 zip 得到 `kangrecipe-debug.apk`，传到手机直接安装即可（如系统提示「未知来源应用」，允许当前安装器安装）。

---

## 后续修改提示

- **修改应用名称**：同时更新 `capacitor.config.json` 中的 `appName`，以及 `android/app/src/main/res/values/strings.xml` 中的 `app_name` 与 `title_activity_main`。
- **修改包名**：更新 `capacitor.config.json` 的 `appId`，并同步修改 `android/app/build.gradle` 中的 `namespace` / `applicationId`、`strings.xml` 及 `MainActivity.java` 所在包目录。
- **更换 App 图标与启动图**：替换 `android/app/src/main/res/mipmap-*` 与 `drawable*` 资源，或使用官方 `@capacitor/assets` 工具自动生成。
