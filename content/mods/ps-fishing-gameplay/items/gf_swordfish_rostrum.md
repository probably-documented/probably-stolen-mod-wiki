---
item_id: 'gf_swordfish_rostrum'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'story'
    text: '威利修旧渔网的电话委托点名要 1 个剑鱼吻突；交给他后剧情推进到第 3 阶段，渔具铺随之上架加工台、加工手册与风干架'
    source: '据 TackleShop/StoryRuntime.cs:41,113,195-210,1636-1657'
  - type: 'craft'
    text: '加工台合成：剑鱼吻突×1 + 常见医疗用品×1 + 金属螺母×1 + 枪械零件×1 换外科手术工具套装'
    source: '据 Fishing.Items.station.json:179-202; Fishing.Gameplay.metadata.json:1123-1150'
  - type: 'sell'
    text: '按重量计价：30 信用点/公斤，600–2250 克折 18–67 信用点，实际价格随重量浮动'
    source: '据 Fishing.Items.food-weight-tools.json:203-226'
sources:
  - source: '处理独角剑鱼'
    detail: '用刀具切带鱼种来源的独角剑鱼时按体重结算副产物：每满 9500 克出 1 个吻突；剑鱼体重 4–15 公斤，所以 4–9.5 公斤的出不了、9500 克以上最多 1 个（据 Fishing.Fish.products.json:36-42; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:9-34; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62; Fishing.Fish.fish.json:320-339）'
related:
  - 'gf_horned_swordfish'
  - 'gf_purple_fillet'
  - 'gf_processing_station'
  - 'gf_drying_rack'
notes: '数据价格为空，运行时按 30 信用点/公斤重算（基础 Value 80）；占 3×1 格，类型 WEAPON、MATERIAL，带 blade 附件；600–2250 克（据 Fishing.Items.food-weight-tools.json:203-226）'
---
