---
item_id: 'eleanor_perfume_purity'
mod: probably_eleanor_followup
title: ''
usage:
  - type: 'spray'
    text: '柜台有客人时激活，消耗 1 次使用次数（共 5 次）向当前客人喷香水；按描述可获得 25% 的买卖折扣，每 3 天自动补满'
    source: '据 ItemRegistry.cs:32、:53-55、:59-89；data 描述'
  - type: 'spray'
    text: '升级款判定：喷的是这瓶（或妓女线款）时，mod 会记下「本次喷的是升级香水」，同一个客人依旧只能喷一次'
    source: '据 ItemRegistry.cs:84-85、:67-80'
  - type: 'home'
    text: '住进店里后喷过这瓶香水，做买卖时神经香水的买入折扣会被改成 25%（普通款是 15%），物品说明也换成对应分支的文案'
    source: '据 Patch_PerfumeBuying25.cs:8-16'
  - type: 'trade'
    text: '妓女线的埃莉诺到店交易时同样会拒收这瓶香水'
    source: '据 ItemRegistry.cs:91-102、ProstituteClients.cs:283-286'
sources:
  - source: '数据'
    detail: '价格 2000、占 2×3；类型 LUXURY_ITEM；制造商 solana；使用次数 5；每 3 天自动补满；与普通款、妓女线款同名'
    probability: '据 data/mods/probably_eleanor_followup.json 与 ItemRegistry.cs:30-33、:40-57'
  - source: '升级判定'
    detail: '喷这瓶会把 LastSprayedUpgraded 置为真；居家场景下 Patch 把 NeuroActivePerfumeBuying 的数值改成 -25，并按当前剧情分支换说明文字'
    probability: '固定生效（据 ItemRegistry.cs:84、Patch_PerfumeBuying25.cs:8-16）'
  - source: '获取途径'
    detail: 'v1.0.2 源码里只有注册（ItemRegistry.cs:21、:30-33），全项目找不到任何发放、掉落、商店或合成路径；正常游玩能否拿到待补充'
    probability: '未知（据全项目检索与 README「仍有少量未写内容」的说明）'
related:
  - 'eleanor_perfume'
  - 'eleanor_perfume_prostitute'
  - 'eleanor_sex_diary'
notes: '这版代码里只登记、没有发放路径，正常游玩可能拿不到；数据里的 2000 价格与 25% 折扣仍然有效。居家折扣的说明文字按剧情分支（纯洁线/妓女线）选择，不按物品款式选择。'
---
