---
title: '店务辅助终端(工具箱、功能配置与终端发放)'
mod: local.betterexperience
---
*适用版本: 更好的体验(local.betterexperience) v0.6.5*

终端是这个 mod 唯一的一件物品: 每个存档免费发一台, 双击或右键打开「店务工具箱」, 把鉴定、蓝图、快捷键、便捷优化、经营数据、库存收纳和顾客交易配置收进同一个界面. 它只做提示与整理, 买卖本身仍走游戏原生流程.

## 触发条件

- 发放: 读档末期或新游戏开始时检查一次, 每个存档只发一台; 先放背包, 放不下退到后柜台, 再退到前柜台(据 TerminalFeature.cs:93-137).
- 放不下时: 三处都腾不出 2×3 的空位就销毁这次生成的终端, 下次读档重试(据 TerminalFeature.cs:117-122).
- 打开: 双击终端、右键点激活, 或走物品的「打开店务工具箱」操作(据 TerminalDoubleClickPatch.cs:9-19、TerminalClickPatch.cs:9-21、TerminalContextPatch.cs:9-19).
- 可打开的前提: mod 与终端功能都启用, 终端在自己背包里且确实归自己所有(据 TerminalFeature.cs:139-146).
- 设置页: 工具箱里的「鉴定助手」进入配置页, 七项开关即时保存(据 TerminalScreens.cs:49-68).
- 概率与判定: 终端本身不参与任何判定, 只是界面入口; 所有功能开关都是显式布尔值(据 TerminalFeature.cs:38-59).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 发到柜台 | 首次进店时生成一台终端并标记本存档已发放 | 已发放标记写入 mod 存档 |
| 2. 打开工具箱 | 740×690 的窗口, 九宫格功能入口 | 据 TerminalFeature.cs:199 |
| 3. 选功能 | 八格可点, 一格标「规划中」 | 资料便签暂未实现(据 TerminalScreens.cs:79-117) |
| 4. 子窗口 | 鉴定配置、库存收纳、店务数据、便捷优化、生产维护、蓝图设置、快捷键、顾客与交易各自弹窗 | 打开部分子窗口会先关掉工具箱 |
| 5. 生效 | 鉴定在原生物品检查界面里叠加提示, 交易提示在原生柜台界面里叠加 | 不替换原生流程 |
| 6. 收尾 | 关闭工具箱或按 Esc, 窗口位置会被记住 | 据 TerminalFeature.cs:73-80、TerminalFeature.cs:202-209 |

规则要点:

- 九个入口里只有「资料便签」是占位, 其余八项都可用; 每个入口下方有一句功能说明(据 TerminalScreens.cs:79-112).
- 鉴定助手七项开关的默认值: 显示正确值、显示明细、显示下一件、成功后自动打开下一件是开的; 自动填入估价、真伪提示、丢弃鉴定单是关的(据 AppraisalSettings.cs:26-32).
- 「自动填入估价」只填你没手动改过的原生报价, 提交仍由你点(据 AppraisalSettings.cs:27、TerminalScreens.cs:58).
- 顾客与交易分四页: 顾客提示、上货辅助、买入收纳、声望提示(据 TradeSettingsView.cs:71-134).
- 上货辅助默认开「一键上货」按钮与需求高亮, 选货策略默认「种类优先」, 另一种是「差额优先」, 差额按已知买入价算(据 TradeSettings.cs:46-51、TradeSettingsView.cs:92-97).
- 买入收纳默认开按钮, 买入后处理默认「沿用游戏」, 另可选「送入仓库」「分类收纳」(据 TradeSettings.cs:48-49、TradeSettingsView.cs:108-119).
- 声望提示默认显示本次变化与奖励解锁, 提示停留 4 秒, 可在 2-10 秒之间调(据 TradeSettings.cs:52-55、TradeSettingsView.cs:126-133).
- 库存收纳是一个带搜索的清单: 可按类型、位置、状态筛选, 支持全选、所选归位、柜台分拣、归位最近买入, 还能给单个容器设收纳规则(据 StorageView.cs:95-178、StorageView.cs:262-263).
- 店务数据按存档读销售记录, 给收支、趋势与排行; 趋势窗口默认 14 天(据 StatisticsFeature.cs:31-46).
- 蓝图功能默认关闭, 开了才会在机器区标题栏出现导出 / 导入按钮, 避免默认改变原版操作(据 BlueprintSettings.cs:16-18).
- 快捷键管理的打开键默认没有绑定, 要自己设主键与修饰键(据 KeybindingSettings.cs:17-18).
- 便捷优化默认开: 导师笔记收纳、图标显示自定义名称、同形物品拖拽交换、拖放替换电池和滤芯、提示与右键菜单缩放(据 ConvenienceSettings.cs:36-45).
- 终端窗口与全局界面缩放分开: 终端自己的缩放 60-125%, 默认 100%(据 InterfaceSettings.cs:26).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 终端占地 | 2×3 | 否 | 据 TerminalItemAdapter.cs:40 |
| 终端价格 | 0 | 否 | 据 TerminalItemAdapter.cs:38 |
| 每档发放数量 | 1 台 | 否 | 据 TerminalFeature.cs:93-127 |
| 工具箱入口 | 9 格, 8 格可用 | 否 | 据 TerminalScreens.cs:79-87 |
| 鉴定默认开关 | 正确值 / 明细 / 下一件 / 自动打开 开, 其余关 | 是 | 据 AppraisalSettings.cs:26-32 |
| 选货策略 | 种类优先 | 是 | 据 TradeSettings.cs:51 |
| 买入后处理 | 沿用游戏 | 是 | 据 TradeSettings.cs:49 |
| 声望提示停留 | 4 秒(2-10) | 是 | 据 TradeSettings.cs:55 |
| 经营趋势窗口 | 14 天 | 否 | 据 StatisticsFeature.cs:37 |
| 界面缩放 | 100%(60-125) | 是 | 据 InterfaceSettings.cs:26 |
| 工具箱尺寸 | 740×690, 配置页 740×940 | 否 | 据 TerminalFeature.cs:199 |

## 相关物品

- [[betterexperience_terminal]] —— 店务辅助终端本体, 免费发放, 双击或右键打开工具箱.

## 相关页面

- [更好的体验](../mods/local.betterexperience.html) —— mod 导航页, 其余内容从这里进入.
