---
item_id: 'ani_mech_heart'
mod: 'ani_companion'
usage:
  - type: 'story'
    text: '剧情以任一种结局收场、结局新闻发布之后，它会和一张写给店主的字条一起出现在柜台前；这是她留下的最后一件实物'
    source: '据 AniItems.cs:226-281、AniMod.cs:783-789'
  - type: 'sell'
    text: '类型是 LUXURY_ITEM、标价 520，可以摆上柜台卖给收奢侈品的客人；字条里也写明「你留着，或者卖掉。都行」'
    source: '据 AniItems.cs:71-73、AniItems.cs:278-281'
  - type: 'limit'
    text: '每个存档只掉一次（relic_given）；如果柜台和背包都放不下，不记为已发放，但游戏之后不会自动再补'
    source: '据 AniItems.cs:226-276'
sources:
  - source: '结局遗留物'
    detail: '剧情结束后，次日清晨发布结局新闻；之后开店或读档时，机械心脏与手写字条被放到柜台，放不下再塞进背包'
    probability: '每个存档 1 份（据 AniMod.cs:765-789、AniItems.cs:226-281）'
related:
  - 'ani_bear_sticker'
  - 'ani_pod_transcript'
  - 'ani_miner'
notes: '单价 520、占 2×2、LUXURY_ITEM；字条正文按结局分支（shot / reported / 其它）写，签名都是 Ani（据 AniItems.cs:71-74、AniItems.cs:278-281）。'
---
