---
item_id: 'agri_wine_starter_0'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在酿酒终端的「制作酒曲」页合成：普通酵母×1＋黄金穗×3，得一份普通谷曲；成品进酒曲存放栏，栏满则原料不扣'
    source: '据 AgriWineTerminal.cs:791-814;AgriWineCatalog.cs:58,74-82'
  - type: 'ferment'
    text: '发酵时选它当酒曲，谷曲把发酵时间压到 2 夜（果曲、药曲为 4 夜）；所需份数等于水箱档位，3 L 档要 1 份、18 L 档要 6 份，开始发酵时一次性消耗'
    source: '据 AgriWineCatalog.cs:99-106;AgriWineTerminal.cs:489-496,816-879'
  - type: 'limit'
    text: '一次性使用，发完一批就没了；能反复使用的是高级谷曲（agri_wine_starter_3），要普通酵母生物反应器来做'
    source: '据 AgriWineItems.cs:118-137;AgriWineCatalog.cs:79-82'
sources:
  - source: '酒曲制作机'
    detail: '普通酵母加黄金穗在酿酒终端的酒曲制作页混合，普通谷曲配方固定为 1＋3（据 AgriWineTerminal.cs:791-814;AgriWineItems.cs:118-137）'
  - source: '售价与占格'
    detail: '价格 35、占 1×1 格、属于材料，带 WINE_YEAST_TAG，不带可重复使用标签（据 AgriWineItems.cs:122-129）'
related:
  - 'agri_wine_starter_1'
  - 'agri_wine_starter_3'
  - 'golden_ear'
  - 'agri_brewing_terminal'
notes: '谷曲、果曲、药曲分别影响发酵速度、品质和回头客；谷曲是三者里唯一的加速款，不额外提品质也不加成瘾概率（据 AgriWineCatalog.cs:99-126;AgriWineItems.cs:135-136）。'
---
