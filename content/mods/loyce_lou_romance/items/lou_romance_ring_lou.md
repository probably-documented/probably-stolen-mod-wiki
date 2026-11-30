---
item_id: 'lou_romance_ring_lou'
mod: 'loyce_lou_romance'
usage:
  - type: 'story'
    text: '早期版本里这枚是为卢准备的那一半, 婚礼前暂由你保管, 描述里说的就是等柜台上那场小小婚礼; 现在版本改成一盒两枚的成对婚戒, 单枚不再单独发放.'
    source: '据 LouRomance/RomanceItems.cs:19,25-27,42-59; Localization/zh.csv:517-518'
  - type: 'limit'
    text: '旧存档里如果它还在待发列表, 读档时会被合并成「卢的对戒」; 已经领到手的会留在原处, 补领面板不提供单枚, 只能补成对婚戒.'
    source: '据 LouRomance/RomanceItems.cs:33,216-231,296-337'
  - type: 'showcase'
    text: '占 2×2 格; 保留它的旧存档可以继续摆在前台, 每次放进格子都会被重新套成纪念品类型, 不会退回废品或赃物状态.'
    source: '据 LouRomance/RomanceItems.cs:87-94,106-126,480-487'
sources:
  - source: '旧版单戒 (早期版本)'
    detail: '旧版两枚单戒的后一半, 与「你的婚戒」配对使用; 现在仅为兼容旧存档而注册, 新档的求婚与婚礼都只发 lou_romance_rings.(据 LouRomance/RomanceItems.cs:25-27,181-184)'
  - source: '读档并入对戒'
    detail: '读档时两枚单戒的 pending 记录都会被删掉, 改成发成对婚戒; 若单戒已经领过, 则直接记成对戒已发.(据 LouRomance/RomanceItems.cs:216-231)'
related:
  - 'lou_romance_ring_player'
  - 'lou_romance_rings'
  - 'lou_romance_home_key'
notes: '价格 0; 占 2×2 格; 和「你的婚戒」一样没有图片文件, 图标由 CreateLegacyRingSprite 的 16×16 字符图案在运行时逐像素绘制, 两枚的图案与配色相同, 只有物品名与描述不同.(据 LouRomance/RomanceItems.cs:512-516,623-671)'
---
