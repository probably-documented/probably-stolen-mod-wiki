---
item_id: 'te_xuxu_knife'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '拖到干烟叶上切丝: 迷你干烟叶 1 份、普通 2 份、巨大 8 份, 切出的烟丝保留原料的干湿；换普通刀具只有 0、1、4 份。'
    source: '据 ToolActions.cs:285-306;Rules.cs:354-366'
  - type: 'use'
    text: '成品放不下时只弹一句蓝字提示, 不扣原料；全都放得下才真正结算。'
    source: '据 ToolActions.cs:307-318'
  - type: 'use'
    text: '按 WEAPON 注册, 可以拿去杀老鼠；带工具箱标签, 能收进工具箱随身带。'
    source: '据 Items.cs:136、143-147;Localization/zh.csv:18'
  - type: 'limit'
    text: '能切丝的刀有一长串（菜刀、砍刀、开箱刀、碎玻璃等）, 但只有它能切迷你干烟叶；不在名单里的武器拖上去没有产出。'
    source: '据 ToolActions.cs:8-58、99-105;Rules.cs:354-359'
sources:
  - source: '辰子香烟商店'
    detail: '摆在辰子香烟商店的固定货位 (5,4), 标价 300；已经有一把时不再补货, 想再买要先把手里那把处理掉。(据 TobaccoShopLayout.cs:117;TobaccoShop.cs:313-314)'
related:
  - 'te_dry_tobacco'
  - 'te_dry_tobacco_small'
  - 'te_dry_tobacco_large'
  - 'te_tobacco_shred'
  - 'te_cigarette_machine'
notes: '价格 300, 占 3×1 格, 品类 WEAPON；切丝产量是普通刀具的两倍, 也是唯一能处理迷你干烟叶的刀。(据 ItemDefinitions.cs:21;Rules.cs:354-366)'
---
