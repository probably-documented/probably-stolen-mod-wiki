---
item_id: 'ia.blended_wine'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '化学制剂成型机配方「勾兑葡萄酒(750 毫升)」:每瓶 750 毫升、必须含酒精,不要求干燥;灌出来的外观和原版葡萄酒一样,但不能陈酿。'
    source: '据 BlendedWine.cs:8,66-80;BlendedWineAgingPatch.cs:4-9'
  - type: 'process'
    text: '成型时按配方组成打分:基础 1 分;酒精 20%-25% +3、5%-20% 或超过 25% +2、不足 5% -3;完全没有乙酸乙酯 -2,每升少于 0.5 或多于 4 毫升 -1,每升 1-2 毫升 +1;杂质超过 2% -1、不超过 1% +1。分数换成 0-5 级,价格修正从 -100% 到 +75%。'
    source: '据 BlendedWine.cs:149-212;BlendedWineLabels.cs:11-13'
  - type: 'sell'
    text: '默认标为勾兑,勾兑标签再降 15%,上层区客人直接拒收;用贴标机能改成纯酿或改品质等级,被识破就按实际品质结算,并把不实标签的成交价记进欺诈记录。'
    source: '据 BlendedWineLabels.cs:34-35;BlendedWineRefusePatch.cs:14-26;BlendedWine.cs:297-335;BlendedWineFraudPatch.cs:11-22'
sources:
  - source: '化学制剂成型机'
    detail: '唯一来源:把含酒精的 750 毫升液体放进成型机选「勾兑葡萄酒」配方,品质和两个标签在成型时按液体组成算好(据 BlendedWine.cs:66-80,149-212)'
related:
  - 'ia.wine_making_notes'
  - 'ia.wine_selling_notes'
  - 'vce_hplc'
  - 'vce.advanced_chem_guide'
notes: '价格 100,瓶装 750 毫升;贴图按等级换成原版 bottle0-bottle5;甲醇超过总量 0.1% 会打上危害公共安全标记;勾兑酒不能陈酿,放酒柜不升值。(据 BlendedWine.cs:8,136-145,244-260;BlendedWineAgingPatch.cs:4-9)'
---
