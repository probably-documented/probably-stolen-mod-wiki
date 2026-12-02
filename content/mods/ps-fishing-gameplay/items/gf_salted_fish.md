---
item_id: 'gf_salted_fish'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，热量按重量 600 千卡/公斤算：100 克 60 千卡，满重 8 公斤 4800 千卡；定义里的 100 千卡只有在没有重量时才会用到'
    source: '据 Fishing.Items.food-weight-tools.json:40-50; TackleShop.Logic.Items/ItemCreationRules.cs:7-18'
  - type: 'sell'
    text: '按重量计价：70 信用点/公斤，100 克约 7 信用点，8 公斤约 560 信用点；带 GF_CANNED_STORAGE，可以直接摆上罐头架'
    source: '据 Fishing.Items.food-weight-tools.json:45-49; TackleShop/CannedRackNativeRuntime.cs:10,59'
  - type: 'craft'
    text: '只能从封装罐头里腌出来：鱼肉或鱼片加盐，跑满 2 个游戏日，成品保留投入重量的 80%，容器取出成品时消耗；换超级盐的高级配方固定要 1 份超级盐'
    source: '据 TackleShop.assets.fish_processing.json:203-224,544-547,1216-1250'
sources:
  - source: '封装罐头里腌制'
    detail: '把鱼料和盐放进封装罐头容器后按日历日结算，2 天后取出腌制鱼肉；投入的鱼肉可以是整鱼也可以是鱼片，成品重量取投入重量的 80%（据 TackleShop.assets.fish_processing.json:219-254,544-547）'
related:
  - 'gf_salt'
  - 'gf_super_salt'
  - 'gf_sealed_can'
  - 'gf_canned_goods_rack'
notes: '占 2×3 格，类型 FOOD，带 GF_CANNED_STORAGE；重量 100–8000 克，价值 70/公斤、热量 600 千卡/公斤；数据价格为空，价格完全按重量算（据 Fishing.Items.food-weight-tools.json:21-51）'
---
