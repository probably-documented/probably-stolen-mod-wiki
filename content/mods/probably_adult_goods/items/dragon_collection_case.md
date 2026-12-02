---
item_id: 'dragon_collection_case'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '收纳任意成人用品:柜子起步是 8×4,只接受带成人用品类型的物品,其它东西会被拒绝。'
    source: '据 ContainerFactory.cs:44-66(准入判定在第 60 行)、23-27'
  - type: 'feed'
    text: '把升级材料拖到柜子上投入:Lv1→2 要 4 块纯度至少 8 的金属锭加 6 块废金属;Lv2→3 要 8 块金属锭、6 块废金属、4 个金属螺丝;Lv3→4 要 12 块纯度至少 9 的金属锭加 1 个超科技电子元件。材料凑齐后自动升级并清空计数。'
    source: '据 DragonCase.cs:27-39、120-150、260-319'
  - type: 'sell'
    text: '带成人用品类型、价值 200,可以卖给成人用品买家;拥有数量少于模组设置的上限、且前台没有时,摆放发明家库存会自动补一个到柜台。'
    source: '据 ContainerFactory.cs:52-59、ShowcaseClients.cs:53-58'
sources:
  - source: '杰克逊博士处购买'
    detail: '说明文件写明收藏柜在杰克逊博士处购买,可升级到 24×12。'
    probability: '据 README.txt:12'
  - source: '自动上架'
    detail: '首次摆放发明家库存后,只要拥有数量低于「柜子上限」设置且前台没有现货,就会自动上架一个供购买。'
    probability: '据 ShowcaseClients.cs:45-64、ModEntry.cs:28'
related:
  - 'dragon_display_case'
  - 'fantasy_dragon_1'
  - 'electric_dildo'
  - 'box_condom_001'
  - "Amethyst'Heart"
notes: '价格 200、3×3;四级容量依次是 8×4、12×8、16×12、24×12,满级提示固定写 24×12(据 DragonCase.cs:25-29、389-401)。等级按物品唯一 ID 存进模组数据,重载后恢复尺寸(据 ItemSheet.cs:198-201、DragonCase.cs:72-96、376-387)。'
---
