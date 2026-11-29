---
item_id: 'pcrepair.contact_card_0504'
mod: 'pcexpansion'
usage:
  - type: 'story'
    text: '第一次买到这张名片，或把名片实际留在手里，就会永久解锁 0504 联系人；只有到店把名片卖出去、从未持有过，不会写入解锁标记。解锁后名片丢失也不影响拨号，联系人仍留在电话簿里。'
    source: '据 AssemblerHooks.cs:161-181、NpcCommerceRuntime.cs:123-141、StartingGiftsRuntime.cs:236-244'
  - type: 'order'
    text: '拨 0504 找洛夕来店里，电话联系人冷却 3 天；她每次带 3 件货：2 台破损 T1–T3 机箱加 1 台完好 T1–T5 机箱，订货预算 18000 C。'
    source: '据 AssemblerClients.cs:28-30、AssemblerClients.cs:264-311、AssemblerCommerceRules.cs:121-129、NpcCommerceRuntime.cs:461'
  - type: 'sell'
    text: '名片本身只值 50 C，可以当普通文件卖掉；出售不会补写 0504 的永久解锁标记，解锁只认购买或持有。'
    source: '据 NpcItemDefinitions.cs:86-89、AssemblerHooks.cs:161-181'
sources:
  - source: '下层装机佬的货架'
    detail: '还没解锁 0504、身上也没有这张名片时，下层装机佬的货单会额外留一个只出现一次的名片位置，把名片摆上柜台；下层装机佬按周五排班固定来访（据 NpcCommerceRuntime.cs:415-429、AssemblerCommerceRules.cs:30-37、NpcCommerceRuntime.cs:563-598）。'
    probability: '未解锁时只补一次'
  - source: 'DIY 电脑商开局赠品'
    detail: '选电脑商开局时，赠品清单里固定有 0504 名片和电脑灯牌；名片被放进店里时会同时写入永久解锁标记（据 StartingPerkRules.cs:51-63、StartingGiftsRuntime.cs:236-244、zh.csv:1509-1513）。'
    probability: '开局固定 1 张'
related:
  - 'pcrepair.contact_card_27571'
  - 'pcrepair.sign_computer'
  - 'pcrepair.component_cpu_t4'
  - 'pcrepair.computer_case_t4'
  - 'pcrepair.assembly_handbook'
notes: '价值 50 C、占 2×1；DOCUMENT 类，没有装备或消耗用途。电话号码 504，电话来访冷却 3 天；永久解锁状态由存档记录（据 NpcItemDefinitions.cs:86-89、AssemblerClients.cs:291-311、NpcCommerceRuntime.cs:140-152）。'
---
