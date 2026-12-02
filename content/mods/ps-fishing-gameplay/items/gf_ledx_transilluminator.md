---
item_id: 'gf_ledx_transilluminator'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '单件基础价 300 信用点；类型只挂 MEDICAL，但没有对应医疗模板（MedicalTemplateId 为空、ConsumableKind=None），实际没有治疗效果，只能当收藏品卖掉'
    source: '据 Fishing.Items.loot.json:19-33; Fishing.Gameplay.metadata.json:4386-4440'
  - type: 'limit'
    text: '市场挂单关闭（ExchangeEnabled=false），不能上架寄售；数据里也没有使用、加工或交付它的配方'
    source: '据 Fishing.Gameplay.metadata.json:4386-4440'
  - type: 'limit'
    text: '远征打捞归为收藏品（Collectible）结算，该类别价值上限 1000；本体 300 在线上，不会被截断'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:4595'
sources:
  - source: '远洋打捞（沉船、平台、幽灵船、隐藏出口）'
    detail: '登记为收藏品来源，上述四类节点都会出，而且 CollectibleSource 开了 Fishing=true，钓鱼节点也参与抽取；逐节点出现权重待补充（据 TackleShop/TidalExpeditionRuntime.cs:4487-4493,4595）'
related:
  - 'gf_automated_defibrillator'
  - 'gf_iridescent_moxiao_egg'
  - 'gf_eleanor_pocket_watch'
  - 'gf_advanced_ammunition_parts'
notes: '价格 300，占 1×1 格，类型 MEDICAL；无违禁等级、市场挂单关闭；简介里的皮下静脉定位只是设定，数据里没有触发治疗的效果（据 Fishing.Items.loot.json:19-33; Fishing.Gameplay.metadata.json:4386-4440）'
---
