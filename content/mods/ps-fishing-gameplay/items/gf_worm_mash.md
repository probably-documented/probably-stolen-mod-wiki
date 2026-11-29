---
item_id: 'gf_worm_mash'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '可作为肉类食物直接食用；物品数据里的基准是 100 千卡，但蚯蚓盒收成时会把热量改写成被收走蚯蚓的总热量（幼蚯蚓 100、成年蚯蚓 500 千卡）'
    source: '据 Fishing.Items.worm.json:82-87; TackleShop.Mod.Items.Worms/WormHouseOperations.cs:300-303; TackleShop.Mod.Items.Worms/WormAnimal.cs:111-120'
  - type: 'sell'
    text: '没有固定卖价：收成时售价会被设成被收走蚯蚓的单价之和，幼蚯蚓按 10、成年蚯蚓按 15 计'
    source: '据 TackleShop.Mod.Items.Worms/WormHouseOperations.cs:303; TackleShop.Mod.Items.Worms/WormAnimal.cs:111-120'
  - type: 'limit'
    text: '蚯蚓盒的产出格只接受蚯蚓糊饲料、工业肉饲料和工业鱼饲料；本物品不能堆叠，每件单独占 2×2 格'
    source: '据 TackleShop.Mod.Items.Worms/WormHouseSession.cs:115-123; TackleShop.Mod.Items.Setup.Attachments/WormMashAttachment.cs:9-12'
sources:
  - source: '蚯蚓培育盒收成'
    detail: '夜间结算时，成年蚯蚓、超出保留数的幼蚯蚓和老死蚯蚓会被移出饲养格，合并成一件蚯蚓糊饲料放进产出格；产出格满则本次收成被挡下（据 TackleShop.Mod.Items.Worms/WormHouseOperations.cs:285-328）'
related:
  - 'gf_worm_culture_box'
  - 'gf_worm'
  - 'gf_industrial_meat_feed'
  - 'gf_fishery_ecosystem'
notes: '价格 1，占 2×2 格，类型 FOOD、IsMeat=true；不能堆叠；源码里没有把它登记为鱼饵或鱼饲料配方，用途是从蚯蚓盒导出过剩蚯蚓（据 Fishing.Items.worm.json:71-93; TackleShop.Mod.Items.Setup.Attachments/WormMashAttachment.cs:9-12）'
---
