---
item_id: 'eleanor_heels'
mod: probably_eleanor_followup
title: ''
usage:
  - type: 'showcase'
    text: '放到寄售行（Emporium）的展示柜里；妓女线第 4/5 阶段的次日，埃莉诺会循着这双鞋上门（收留剧情），接受后住进店里、剧情进入新家阶段'
    source: '据 HomeNight.cs:232-243、VisitScheduler.cs:73-80、ProstituteClients.cs:1209-1220'
  - type: 'quest'
    text: '找到后 mod 会临时给它挂上 VENDING_BLACKLISTED / HAZARDOUS_WASTE 保护：卖不掉，也不会被当危险废物处理；直到收留剧情开通新家时自动解除'
    source: '据 ItemRegistry.cs:130-131、HeelsGuard.cs:10-41、Patch_HeelsNotSellable.cs:10-12'
  - type: 'sell'
    text: '保护解除后就是普通的家居旧物/垃圾，可以按 20 信用点卖掉'
    source: '据 ItemRegistry.cs:128-129'
sources:
  - source: '垃圾场拾荒'
    detail: '妓女线第 4 阶段、三件「被丢弃」物品都捡到之后，在垃圾场（dumpingGroundTG / dumpingGroundFreshTG）拾荒时替换掉落；同一天最多出一件，鞋只会出一次'
    probability: '基础 1.2951%（PitySpec 0.012951），第 80 次保底（据 DownfallLoot.cs:18-53、:90-109）'
  - source: '乔治奥送回'
    detail: '第 4 阶段花 2000 信用点请乔治奥打听，到期他上门把鞋放到柜台上；柜台满则次日重试'
    probability: '固定剧情（据 ProstituteClients.cs:1010-1026、:1055-1096、VisitScheduler.cs:29-32）'
  - source: '数据'
    detail: '价格 20、占 2×2；类型 HOUSEHOLD_GOOD / JUNK；图标为 mod 自带 eleanor_heels'
    probability: '据 data/mods/probably_eleanor_followup.json 与 ItemRegistry.cs:119-133'
related:
  - 'eleanor_downfall_intel'
  - 'eleanor_downfall_pistol'
  - 'eleanor_downfall_dogtag'
notes: '鞋是妓女线的关键道具：拾荒掉落和乔治奥送回二选一，拿到后必须放上展示柜才会触发收留剧情。保护没解除前卖不掉也扔不掉。'
---
