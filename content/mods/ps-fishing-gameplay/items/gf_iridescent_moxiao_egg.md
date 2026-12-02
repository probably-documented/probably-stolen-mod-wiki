---
item_id: 'gf_iridescent_moxiao_egg'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '单件基础价 888 信用点，是打捞收藏品里价位最高的一档；数据里没有使用、加工或交付它的配方，价值只体现在买卖上'
    source: '据 Fishing.Items.loot.json:227-241; Fishing.Gameplay.metadata.json:5669-5723'
  - type: 'limit'
    text: '市场挂单关闭（ExchangeEnabled=false），类型只有 LUXURY_ITEM、ConsumableKind=None：不能吃、不能当医疗品，也不能上架寄售'
    source: '据 Fishing.Gameplay.metadata.json:5669-5723'
  - type: 'limit'
    text: '远征货舱按固定粉色货档（价值带 5）显示与结算，不看 888 信用点除以 6 格的密度档'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:23406-23431,23460-23475'
sources:
  - source: '远洋打捞（幽灵船、隐藏出口）'
    detail: '登记为收藏品来源，只在幽灵船与隐藏出口两类节点出现，钓鱼节点不出（CollectibleSource 没有开 Fishing）；逐节点出现权重待补充（据 TackleShop/TidalExpeditionRuntime.cs:4465-4469,4598）'
related:
  - 'gf_aming_sunshine_potato_mine'
  - 'gf_ledx_transilluminator'
  - 'gf_gilded_card'
  - 'gf_automated_defibrillator'
notes: '价格 888，占 2×3 格，类型 LUXURY_ITEM；无附加标签与违禁等级；打捞收藏品的价值上限 1000，888 未被截断（据 Fishing.Items.loot.json:227-241; TackleShop/TidalExpeditionRuntime.cs:4598）'
---
