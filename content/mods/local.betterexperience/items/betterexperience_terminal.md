---
item_id: 'betterexperience_terminal'
mod: 'local.betterexperience'
usage:
  - type: 'use'
    text: '双击终端打开「店务工具箱」; 终端要在自己背包里、确实归自己所有, 且 mod 与终端功能都开着, 这才会拦下原生双击逻辑改成开窗口'
    source: '据 TerminalDoubleClickPatch.cs:9-19;TerminalFeature.cs:139-146'
  - type: 'use'
    text: '右键点激活按钮同样开工具箱, 菜单项会被改写成「打开店务工具箱」; 终端默认不响应原生激活, 只有上面的条件全满足才亮起'
    source: '据 TerminalContextPatch.cs:9-19;TerminalItemAdapter.cs:41-46'
  - type: 'use'
    text: '进工具箱后打开「鉴定助手」的设置页, 七项显示与自动化开关即时保存; 这些开关只在原生物品检查界面里叠加提示, 提交估价仍由你点'
    source: '据 TerminalScreens.cs:49-68;TerminalFeature.cs:256-301;AppraisalSettings.cs:26-32'
  - type: 'limit'
    text: '同一件终端不能同时开两个窗口: 工具箱与设置页共用一个窗口实例, 换页时旧窗口先关, 窗口位置按上次位置还原'
    source: '据 TerminalFeature.cs:73-80、194-235'
sources:
  - source: '首次读档发放'
    detail: '读档末期或新游戏开始时检查一次, 每个存档只发一台; 生成后先放背包, 放不下退到后柜台, 再退到前柜台。三处都腾不出 2×3 空位就销毁这次生成的终端, 下次读档重试。(据 TerminalFeature.cs:93-137)'
related: []
notes: '价格 0、占地 2×3, 默认不可直接激活(据 TerminalItemAdapter.cs:38-42); 发放与打开的前提都写在机制页 betterexperience-terminal。本 mod 只有这一件物品, related 只能列它自身; 其余功能关系见该机制页。'
---
