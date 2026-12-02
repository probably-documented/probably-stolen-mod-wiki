---
item_id: 'gf_spicy_pickled_fish'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '封装罐头配方「辣味鱼肉」：至少 1 条整鱼或鱼片，加 1–2 份辣椒，跑 2 个日历日，成品保留投入重量的 90%；可选再放 1 份火爆辣椒（品质 +2、价值 +30%）。另有一条「高级辣味鱼肉（火爆辣椒）」，必须放 1 份火爆辣椒，效果相同；取出成品时消耗容器'
    source: '据 TackleShop.assets.fish_processing.json:549-583,1537-1580'
  - type: 'eat'
    text: '食物，IsCanned=true；热量按重量 600 千卡/公斤算，100 克 60 千卡、满重 8 公斤 4800 千卡；定义里的 100 千卡只在没有重量时才会用到'
    source: '据 Fishing.Items.food-weight-tools.json:52-80; TackleShop.Logic.Items/ItemCreationRules.cs:7-18'
  - type: 'sell'
    text: '按重量计价：70 信用点/公斤，100 克约 7 信用点，8 公斤约 560 信用点；带 GF_CANNED_STORAGE，可以直接摆上罐头架'
    source: '据 Fishing.Items.food-weight-tools.json:68-79; TackleShop/CannedRackNativeRuntime.cs:10,59'
sources:
  - source: '封装罐头（旧版）里腌制'
    detail: '容器 6×4 格、上限 50000 克；鱼料可整鱼也可鱼片，2 天后取出。辣味配方对整条星星豚在价值上扣 5%、整条太空火箭鱼扣 20%，换成鱼片就没有这条惩罚（据 TackleShop.assets.fish_processing.json:203-230,549-583,648-662）'
related:
  - 'gf_chili_pepper'
  - 'gf_blazing_chili_pepper'
  - 'gf_salted_fish'
  - 'gf_oil_packed_fish'
  - 'gf_sealed_can'
notes: '价格按重量 70/公斤（100–8000 克）；占 2×3 格，类型 FOOD，带 GF_CANNED_STORAGE；热量 600/公斤；品质阈值 3，达标再 +25% 价值（据 Fishing.Items.food-weight-tools.json:52-80; TackleShop.assets.fish_processing.json:549-583）'
---
