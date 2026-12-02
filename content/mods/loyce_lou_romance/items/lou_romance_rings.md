---
item_id: 'lou_romance_rings'
mod: 'loyce_lou_romance'
usage:
  - type: 'story'
    text: 'R08「求婚」里卢把金属盒子推上柜台, 盒内是两枚戒指; 选「我愿意」后这份成对婚戒入账, 同一场拜访立刻接着走 R09 婚礼. 之后婚礼确认时也会再对一次账, 保证这对戒指不会漏发.'
    source: '据 LouRomance/RomanceItems.cs:181-184,393; LouRomance/RomanceFlow.cs:295-330,340-370; Localization/zh.csv:318-395'
  - type: 'use'
    text: 'R09 婚礼上交换的就是这一对: 叙事里她伸手让你替她戴上, 婚戒戴到你的食指上. 平时把它当前台收藏摆着, 或放进背包随身带.'
    source: '据 LouRomance/RomanceDialogue.cs:866-898; Localization/zh.csv:414-428'
  - type: 'limit'
    text: '面板「补领成对婚戒」可以反复补发到前台, 只补实物不推进剧情; 旧版两枚单戒留下的待发记录也会在读档时合并成这一对, 不会再多出两枚单戒.'
    source: '据 LouRomance/RomanceItems.cs:216-231,279-338; LouRomance/RomanceUi.cs:340-347,408-440'
sources:
  - source: 'R08 接受求婚或婚礼确认'
    detail: '求婚被接受的结算会立刻发这一对; 若存档只留下 weddingCommitted, 婚礼流程收尾时再补一次发放. 实物落到前台, 放不下就留在待发列表.(据 LouRomance/RomanceItems.cs:181-188,416-478; LouRomance/RomanceFlow.cs:340-370)'
  - source: '旧版单戒合并'
    detail: '读到带 lou_romance_ring_player / lou_romance_ring_lou 待发奖励的存档时, 两枚单戒的 pending 记录被删掉并改成发这一对; 已经领过单戒的存档直接补记成对戒已发.(据 LouRomance/RomanceItems.cs:216-231)'
related:
  - 'lou_romance_ring_lou'
  - 'lou_romance_ring_player'
  - 'lou_romance_flowers'
  - 'lou_romance_home_key'
notes: '价格 0; 占 2×2 格; 图标由 mod 内嵌的 ring.png 按 4 倍像素密度放大生成. 属纪念品类型, 补领名单里三件之一; 重置支线时会连同花束、钥匙卡一起被收走.(据 LouRomance/RomanceItems.cs:33,482-496,521-528; LouRomance/RomanceStore.cs:315-327)'
---
