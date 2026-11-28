---
item_id: 'fantasy_dragon_1'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '放进幻龙陈列盒的第 1 格:九个格位按 Ⅰ 到 Ⅸ 排列,第 N 格只认 fantasy_dragon_N,放错型号会被拒绝。'
    source: '据 DragonDisplayCase.cs:11、37-43'
  - type: 'sell'
    text: '带成人用品、假阳具与幻龙类型,可以摆在柜台卖给成人用品买家;放进展示柜时按成人用品总值参与买家档位判定。'
    source: '据 ItemRegistry.cs:122-128、ShowcaseClients.cs:301-318'
  - type: 'drag-target'
    text: '也可以放进收藏柜:柜子只收带成人用品类型的物品,幻龙符合条件。'
    source: '据 ContainerFactory.cs:60'
sources:
  - source: '上层区代购'
    detail: '开场固定抽 1 件幻龙,预算 1500;之后按 40+max(-10,上层声望/2) 的概率再追加 1 件幻龙。'
    probability: '首批 100%,追加部分随声望'
  - source: '黑市皮条客'
    detail: '幻龙档位按 (60+max(-20,黑市声望/2))/4 的概率抽 1 件,货物带赃物标记。'
    probability: '黑市声望为 0 时 15%'
  - source: '成人用品供货商'
    detail: '开场固定抽 1 件 dildo 标签的商品,dildo 标签里包含幻龙;之后按 (25+max(-15,下层声望/2))/4 的概率追加幻龙。'
    probability: '首批 100% 抽 dildo 标签,追加部分随声望'
  - source: '拾荒'
    detail: '家居表的幻龙标签权重 1.5、垃圾场普通表的 dildo 标签权重 17;该型号在幻龙标签内占 1/9,在 dildo 标签内占 1/13。'
    probability: '幻龙标签内 1/9 或 dildo 标签内 1/13'
related:
  - 'dragon_display_case'
  - 'fantasy_dragon_2'
  - 'fantasy_dragon_3'
  - 'dragon_collection_case'
notes: '价格 180、3×4,商人权重按 1000/价格 算得 5;生成时带随机品质(权重 8/18/40/24/10),陈列盒只认 id、不检查品质(据 QualityHelper.cs:5-26、DragonDisplayCase.cs:43)。'
---
