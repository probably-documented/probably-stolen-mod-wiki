---
item_id: 'gf_shark_fin'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 IsMeat；基础 80 千卡，按重量是每公斤 80 千卡，切下来有多重就按比例算热量'
    source: '据 Fishing.Items.food-weight-tools.json:492-514'
  - type: 'process'
    text: '罐装：系统认它为鲨鱼来源的材料，FishCanMeatReader 专门放行鱼翅；大白鲨的适性调味是辣味，配辣椒或烈焰辣椒能把该罐的评分拉高，成品名按「辣味大白鲨罐头」这一类拼接'
    source: '据 TackleShop/FishCanMeatReader.cs:5-45; TackleShop/FishCanRecipeRules.cs:45-58; TackleShop/FishCanRuntime.cs:260-290'
  - type: 'sell'
    text: '威利的鱼买家点名收鱼翅（收购名单里和鱼头、鱼油、鱼子酱并列）；按物品价值成交，买家价格修正为 0，没有额外折扣'
    source: '据 TackleShop/WillyFishBuyerRuntime.cs:27-31,203-212,309-310'
sources:
  - source: '分解大白鲨尸体'
    detail: '把杀死的大白鲨片鱼时整套产物一次放下：鱼翅 ×1，占尸体重量的 2%；同一批还有鱼头 ×1（15%）、大块鲨鱼肉 ×4（45%）、鲨鱼尾排 ×2（10%）和鱼废料 ×1（8%），空位不够会整批回滚（据 TackleShop/NativeBossFilletRuntime.cs:177-255,257-325）'
related:
  - 'gf_great_white_shark'
  - 'gf_shark_head'
  - 'gf_shark_meat'
  - 'gf_shark_tail_steak'
notes: '价格由整条鲨鱼分摊：整鲨 30 信用点/公斤，分解后总价值放大到 1.25 倍，再按「重量×权重」分给各产物，鱼翅权重 50，是四种切块里最高的；占 2×2 格，定义重量带 10–20 公斤只是直接生成时的参数（据 TackleShop/NativeBossFilletRuntime.cs:327-365; Fishing.Items.food-weight-tools.json:492-514）'
---
