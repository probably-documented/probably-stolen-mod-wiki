---
item_id: 'gf_shark_head'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 IsMeat；基础 120 千卡、每公斤 120 千卡，是鲨鱼四种切块里热量密度与尾排并列最高的一块'
    source: '据 Fishing.Items.food-weight-tools.json:405-429'
  - type: 'process'
    text: '罐装：FishCanMeatReader 对大白鲨只额外承认尾排、鱼头和鱼翅三件，鱼头可以单独进罐；大白鲨适性为辣味，用辣味调味料时评分更高'
    source: '据 TackleShop/FishCanMeatReader.cs:5-45; TackleShop/FishCanRecipeRules.cs:45-58'
  - type: 'sell'
    text: '威利的鱼买家明确收鱼头，和鱼翅、鱼油、鱼子酱同列一张鱼类材料收购表，按价值成交且价格修正为 0'
    source: '据 TackleShop/WillyFishBuyerRuntime.cs:27-31,203-212,309-310'
sources:
  - source: '分解大白鲨尸体'
    detail: '杀死的大白鲨片鱼时产出 1 个鱼头，按尸体重量的 15% 计重；同批产物必须一次放下，否则整批回滚并提示留出空位（据 TackleShop/NativeBossFilletRuntime.cs:177-255,257-325）'
related:
  - 'gf_great_white_shark'
  - 'gf_shark_meat'
  - 'gf_shark_tail_steak'
  - 'gf_shark_fin'
notes: '价格由整鲨分摊：整鲨 30 信用点/公斤，分解后总价 ×1.25 后按「重量×权重」分配，鱼头权重 2；占 2×2 格；定义里的 75–150 公斤重量带只用于直接生成，实际切块约 7.5–15 公斤（据 TackleShop/NativeBossFilletRuntime.cs:257-365; Fishing.Items.food-weight-tools.json:405-429）'
---
