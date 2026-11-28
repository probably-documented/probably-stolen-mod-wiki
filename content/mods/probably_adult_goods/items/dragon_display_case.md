---
item_id: 'dragon_display_case'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '九个格子各认一种幻龙:第 N 格只收 fantasy_dragon_N,放错型号会被拒绝,品质不限。'
    source: '据 DragonDisplayCase.cs:11、15、37-43'
  - type: 'collect'
    text: '当作收集进度表:提示框显示已收集几种(最多 9 种),空格上会叠着该格的幻龙剪影,放入后才隐藏。'
    source: '据 DragonDisplayCase.cs:54-66、132-169'
  - type: 'sell'
    text: '带成人用品类型、价值 300,可以卖给成人用品买家;拥有数量少于模组设置的上限且前台没有时会自动上架一个。'
    source: '据 DragonDisplayCase.cs:92-98、ShowcaseClients.cs:59-61'
sources:
  - source: '杰克逊博士处购买'
    detail: '说明文件写明幻龙陈列盒同样在博士处购买,9 个格子各收一种幻龙。'
    probability: '据 README.txt:13'
  - source: '自动上架'
    detail: '首次摆放发明家库存后,只要拥有数量低于「陈列盒上限」设置且前台没有现货,就会自动上架一个。'
    probability: '据 ShowcaseClients.cs:45-64、ModEntry.cs:29'
related:
  - 'dragon_collection_case'
  - 'fantasy_dragon_1'
  - 'fantasy_dragon_5'
  - 'fantasy_dragon_9'
notes: '价格 300、4×3;九个格子的宽度不一,按各自型号的实际尺寸排版(据 DragonDisplayCase.cs:13-15)。收集只按物品 ID 去重,同型号多支不会重复计数(据 DragonDisplayCase.cs:132-161)。'
---
