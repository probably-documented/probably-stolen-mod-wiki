---
item_id: 'ai_ds_industry_1'
mod: 'ai.emporium'
usage:
  - type: 'use'
    text: '它不是摆出来卖的东西，而是产业间柜格的存档壳：关柜时把该柜格的网格连同窗口按 ai_ds_industry_编号 编码进 mod 数据，下次打开时按同一编号和同一尺寸还原。'
    source: '据 DeepSeekConstruction.cs:5454-5475,12735-12810;DeepSeekConstruction.cs:5302-5325'
  - type: 'use'
    text: '第 1 号对应买下的第一个储物位，格数是 6×12；编号 1 到 12 一路对应十二个储物位，每个 400，编号再往上则是别的柜格与设备，最大到 241，尺寸各按各自模板算。'
    source: '据 DeepSeekConstruction.cs:3967,4652,5491-5500,15146-15245'
  - type: 'drag-target'
    text: '柜格里只收已归属的物品，未付款或标记为别人的货放不进去；关柜会把当前内容写回存档，所以东西摆在柜里和带在身上一样不会丢。'
    source: '据 DeepSeekConstruction.cs:5318-5325,5454-5470'
  - type: 'limit'
    text: '物品本身价值 0、没有图标也没有品类，只带 IMPORTANT_TAG；241 个编号共用同一模板与同一个名字，窗口标题另外按编号显示，第 1 号写作「旧架临时待取箱 1」。'
    source: '据 DeepSeekConstruction.cs:4674-4700,15286-15346;Localization/zh.csv:1061,1502'
sources:
  - source: '买下产业间储物位'
    detail: '在 DeepSeek 家的建设菜单里买下储物位（每个 400）后，打开对应柜格才会建立这块网格；没有买下的位置没有柜格可开，也就不会有这个编号的实体.(据 DeepSeekConstruction.cs:3978-4005,5491-5500)'
  - source: '关柜写回存档'
    detail: '每次关闭柜格都会把内容编码成以这个编号命名的存档壳，随后写进 mod 数据；载入游戏时再解码回网格，玩家在物品栏里始终见不到它.(据 DeepSeekConstruction.cs:5454-5475,12735-12810)'
related:
  - 'ai_deepseek_home_key'
  - 'ai_deepseek_home_meal'
  - 'ai_card_deepseek'
notes: '价格 0；不带图标与品类；名字取自 ds.ui.repair.92645a2728ec，241 个编号只导出这一件作代表. 它只存在于存档与建设系统里，不会掉进玩家背包，也不会被 AI 收购.(据 Localization/zh.csv:1502;DeepSeekConstruction.cs:4674-4700;AiBuyFilter.cs:36-51)'
---
