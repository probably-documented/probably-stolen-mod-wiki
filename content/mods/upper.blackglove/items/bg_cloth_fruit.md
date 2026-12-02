---
item_id: 'bg_cloth_fruit'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '持有即生效：柜台上卖出的食物（FOOD、PROCESSED_FOOD、TREAT 三类）报价 +100%，多件布质果实也只算一次，不消耗。'
    source: '据 ClothFruitFeaturePatch.cs:12-77;Contraband.cs:400-411'
  - type: 'use'
    text: '放在店里任何库存区都算拥有，不用摆在柜台上，也不用随身带；放进容器里同样会被点出来。'
    source: '据 Contraband.cs:413-437'
  - type: 'sell'
    text: '品类标成 FOOD，可以当普通货物摆柜台；它本身是布和线缝出来的假果子，没有食用效果。'
    source: '据 Contraband.cs:385-397'
  - type: 'limit'
    text: '只有三个卖种子的农夫都到访且都没被举报，第三个农夫回访时才送；举报过任何一个农夫，回访只给 3 个巨型营养果。'
    source: '据 PasteurArc.cs:170-199,610-646'
sources:
  - source: '农夫三的回访礼'
    detail: '农夫在第 9、17、26 天来卖营养果种子，回访时送 3 个巨型营养果；第 26 天来的第三个农夫若三个都没被举报（AllFarmersSpared），改送布质果实，落在柜台外，放不下就进背包.(据 PasteurArc.cs:24-28,170-199,610-646)'
    probability: '条件限定：三个农夫都到访且都没被举报'
related:
  - 'bg_pasteur_card'
  - 'bg_golden_idol'
  - 'bg_rare_hat'
  - 'bg_bingbong'
notes: '价格 600，占 3×3 格；FOOD 品类，不消耗；加价只作用于卖出去的食物报价，多件不叠加.(据 Contraband.cs:385-397;ClothFruitFeaturePatch.cs:12-44)'
---
