---
item_id: 'gf_shark_meat'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 IsMeat；基础 110 千卡、每公斤 110 千卡，一块就是几百克到几公斤，实际热量按切下来的重量走'
    source: '据 Fishing.Items.food-weight-tools.json:463-485'
  - type: 'process'
    text: '罐装：它是大白鲨的主产物，FishCanMeatReader 按主产物识别成鲨鱼来源；罐装评分按辣味适性计算，和尾排、鱼头、鱼翅走同一套辣味规则'
    source: '据 TackleShop/FishCanMeatReader.cs:5-45; Fishing.Fish.products.json:9; TackleShop/FishCanRecipeRules.cs:45-58'
  - type: 'sell'
    text: '威利的鱼买家收主产物鱼肉（NativeFishProducts 认鲨鱼主产物），按价值结算，和只收特定材料的鱼头、鱼翅不同，不需要额外标记'
    source: '据 TackleShop/WillyFishBuyerRuntime.cs:203-212,309-310; TackleShop/NativeFishProducts.cs:11-37'
sources:
  - source: '分解大白鲨尸体'
    detail: '杀死的大白鲨片鱼时把躯干的 45% 切成 4 块，每块单独记重；鱼舱或背包放不下全部 7 件产物时整批不落地（据 TackleShop/NativeBossFilletRuntime.cs:212-254,257-325）'
related:
  - 'gf_great_white_shark'
  - 'gf_shark_head'
  - 'gf_shark_tail_steak'
  - 'gf_shark_fin'
notes: '价格按整鲨分摊：整鲨 30 信用点/公斤，分解后总价 ×1.25，再按「重量×权重」分配，躯干肉权重 4；占 3×2 格；定义重量带 250–500 公斤只对直接生成生效，实际每块约为尸体的 11%（据 TackleShop/NativeBossFilletRuntime.cs:270-272,327-365; Fishing.Items.food-weight-tools.json:463-485）'
---
