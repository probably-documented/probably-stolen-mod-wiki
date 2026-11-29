---
item_id: 'gf_automated_defibrillator'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '基础价 270 信用点，可以当医疗类贵重品出售；远征打捞里按收藏品结算，不按药品回收'
    source: '据 Fishing.Items.loot.json:36-46; TackleShop/TidalExpeditionRuntime.cs:4596'
  - type: 'limit'
    text: '不能当急救用品用：医疗模板为空（MedicalTemplateId 是空串），数据里没有槽位激活或治疗效果，只有 MEDICAL 类型和售价'
    source: '据 Fishing.Gameplay.metadata.json:4442-4497'
sources:
  - source: '远洋打捞（漂浮木箱/沉船/平台/隐藏出口）'
    detail: '出海远征时只在漂浮木箱、沉船、平台、隐藏出口四类节点的战利品里随机出现；它被列为固定金级货（IsFixedGoldCargo），货值档固定为 3（据 TackleShop/TidalExpeditionRuntime.cs:4494-4500,23371-23379）'
related:
  - 'gf_ledx_transilluminator'
  - 'gf_aming_sunshine_potato_mine'
  - 'gf_advanced_ammunition_parts'
notes: '价格 270，占 2×3 格，类型 MEDICAL；无医疗模板，不能使用；货值固定为档 3（据 Fishing.Gameplay.metadata.json:4442-4497; TackleShop/TidalExpeditionRuntime.cs:23371-23379）'
---
