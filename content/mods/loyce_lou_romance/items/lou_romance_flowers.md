---
item_id: 'lou_romance_flowers'
mod: 'loyce_lou_romance'
usage:
  - type: 'story'
    text: 'R07A「糟糕的礼物」她抱着一束花来店里, 也不肯说这种奢侈品是从哪弄来的; 花束在叙事行 lr_r07a_narr_flowers 就拿上柜台, 比你回答「喜欢」还是「心意我收到了」更早, 两个选项都不影响它到手.'
    source: '据 LouRomance/RomanceItems.cs:177-180,392; LouRomance/RomanceDialogue.cs:228-254; Localization/zh.csv:240-257'
  - type: 'showcase'
    text: '占 3×4 格的整束花, 可以像普通物品一样摆在前台或收进背包. 每次放进格子都会重新套一遍纪念品类型: 去掉废品、门禁卡、违禁品和赃物标记, 不会被当垃圾或赃物处理.'
    source: '据 LouRomance/RomanceItems.cs:78-94,113-123,480-487; LouRomance/MementoTypeName.cs:11-15'
  - type: 'limit'
    text: '丢了可以在 Ctrl+Shift+L 面板点「补领花束」再拿一束, 每次落到前台, 不改剧情进度; 柜台没地方、正在接待顾客或对话没结束时不会发, 面板会显示已经补领过几次.'
    source: '据 LouRomance/RomanceItems.cs:279-338,340-364; LouRomance/RomanceUi.cs:340-347,408-440'
sources:
  - source: 'R07A 结算'
    detail: '第 7A 章叙事行 lr_r07a_narr_flowers 触发发放, 实物落到前台; 前台放不下就留在待发列表里, 之后从卢的互动入口收下.(据 LouRomance/RomanceItems.cs:177-180,392,416-478)'
  - source: '面板补领'
    detail: '面板「补领纪念物」区列出花束、对戒和钥匙卡三件, 补领只补实物, 计数记在 reissueFlowers 里.(据 LouRomance/RomanceItems.cs:279-288,296-337; Localization/zh.csv:1422-1430)'
related:
  - 'lou_romance_orders_copy'
  - 'lou_romance_rings'
  - 'lou_romance_home_key'
notes: '价格 0; 占 3×4 格, 是六件里最大的一件; 图标由 mod 内嵌的 flower.png 按 4 倍像素密度放大生成, 不是普通贴图路径.(据 LouRomance/RomanceItems.cs:480-496,498-621) 属纪念品类型; 重置支线并勾选收走物品时会被清掉.(据 LouRomance/RomanceItems.cs:33,238-277; LouRomance/RomanceStore.cs:315-327)'
---
