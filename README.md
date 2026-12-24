# 黄昏窗边（dusk-window）

一套给 Claude 桌面应用的深色主题：陶土橙配色，窗台上的角色坐在黄昏里写笔记，几片花瓣慢慢飘落。

![主题背景预览](preview.jpg)

## 安装

在终端会话的输入框里：

```
/plugin install dusk-window --marketplace izayori/claude-theme-dusk-window
```

出现 `Add marketplace?` 时输入 `y`，再选择安装范围（选 user 就对所有会话生效）。

或者在命令行里：

```
claude plugin install dusk-window --marketplace izayori/claude-theme-dusk-window
```

在桌面应用里：点输入框旁的 +，选 Plugins，再选 Add marketplace，填 `izayori/claude-theme-dusk-window`，然后 Add plugin。

装好后，新开的会话会自动使用这套主题。

## 说明

- 只有深色版，在 Claude 桌面和手机应用里显示，终端和编辑器里不显示。
- 背景是一张会动的矢量画，没有嵌入位图。系统开启“减少动态效果”时，花瓣会静止。
- 暂时关闭：`claude plugin disable dusk-window@dusk-window`

## 角色与画面

- 角色形象来自 **ZipZipPipe** 在哔哩哔哩发布的《所有的AI们，和OpenCode》，图中第 6 个形象。
- 背景画面是以该形象为参考、用 AI 绘图工具生成后转成矢量的二次创作，不是原作者的作品，也未经原作者背书。
- 画面部分（`hooks/scene.ts` 和 `preview.jpg`）请仅作非商业使用；转载或改作请保留以上署名，并沿用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)。
- 如原作者对使用方式有异议，请提 issue，会调整或移除。

这是个人制作的主题，与 Anthropic 无关。
