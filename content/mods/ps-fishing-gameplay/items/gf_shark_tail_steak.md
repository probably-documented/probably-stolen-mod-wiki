---
item_id: 'gf_shark_tail_steak'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 IsMeat；基础 120 千卡、每公斤 120 千卡，和鱼头并列鲨鱼切块里热量密度最高的一档'
    source: '据 Fishing.Items.food-weight-tools.json:434-456'
  - type: 'process'
    text: '罐装：FishCanMeatReader 为鲨鱼额外放行尾排，可以单独进罐；大白鲨适性为辣味，配辣椒类调味料能加分，没放调味料则按 plain 批次计算'
    source: '据 TackleShop/FishCanMeatReader.cs:5-45; TackleShop/FishCanRecipeRules.cs:45-58; TackleShop/FishCanBatchCore.cs:37-47'
  - type: 'sell'
    text: '定价权重是 5，高于鱼头的 2 和躯干肉的 4，同重量下这块尾排分到的信用点最多；注意威利的鱼买家并不收它，头和翅才在收购名单里'
    source: '据 TackleShop/NativeBossFilletRuntime.cs:352-365; TackleShop/WillyFishBuyerRuntime.cs:27-31,203-222'
sources:
  - source: '分解大白鲨尸体'
    detail: '杀死的大白鲨片鱼时把尾部的 10% 切成 2 块尾排，每块单独计重；需要一次腾出整套产物的空位，否则不会生成（据 TackleShop/NativeBossFilletRuntime.cs:212-254,257-325）'
related:
  - 'gf_great_white_shark'
  - 'gf_shark_head'
  - 'gf_shark_meat'
  - 'gf_shark_fin'
notes: '价格按整鲨分摊：整鲨 30 信用点/公斤，分解后总价 ×1.25 再按「重量×权重」分配，尾排权重 5；占 2×2 格；定义重量带 50–100 公斤只用于直接生成，实际每块约为尸体的 5%（据 TackleShop/NativeBossFilletRuntime.cs:272,327-365; Fishing.Items.food-weight-tools.json:434-456）'
---
