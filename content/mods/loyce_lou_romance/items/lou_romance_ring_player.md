---
item_id: 'lou_romance_ring_player'
mod: 'loyce_lou_romance'
usage:
  - type: 'story'
    text: '这是早期版本里卢为你准备、单独发给你的那枚婚戒; 现在版本不再单独生成它, 只把旧存档里的这枚原样保留, 让她「希望关系不再停留在利益层面」那句话还有实物对应.'
    source: '据 LouRomance/RomanceItems.cs:17,25-27,42-59; Localization/zh.csv:515-516'
  - type: 'limit'
    text: '读档时如果这枚还躺在 gift:pending 待发里, 会被删掉并改成发「卢的对戒」; 只有已经领到手的旧存档才会留下单独的这枚, 面板的补领名单里也没有它.'
    source: '据 LouRomance/RomanceItems.cs:33,216-231'
  - type: 'showcase'
    text: '占 2×2 格, 可以摆在柜台当旧档纪念; 放进格子时会被重新归到纪念品类型, 去掉废品、门禁卡、违禁品和赃物标记.'
    source: '据 LouRomance/RomanceItems.cs:87-94,106-126,482-486'
sources:
  - source: '旧版单戒 (早期版本)'
    detail: '旧版把两枚婚戒分开发放, 玩家的这枚是其中之一; 现在仍在 RegisteredItems 里注册, 新流程的 Gifts 发放表却已经不含它.(据 LouRomance/RomanceItems.cs:25-27,42-59)'
  - source: '读档并入对戒'
    detail: 'NormalizeRingRewards 读档时清掉两枚单戒的待发记录, 并按是否领过单戒决定给对戒补记已发; 结果是新档只会见到成对婚戒.(据 LouRomance/RomanceItems.cs:216-231)'
related:
  - 'lou_romance_ring_lou'
  - 'lou_romance_rings'
  - 'lou_romance_home_key'
notes: '价格 0; 占 2×2 格; 图标不是图片文件: CreateLegacyRingSprite 用 16×16 的字符图案逐像素画出金环 (218,173,83 与 119,79,52 两色), 运行时再按格子大小放大, 所以放大后会看出像素块.(据 LouRomance/RomanceItems.cs:514-516,623-671)'
---
