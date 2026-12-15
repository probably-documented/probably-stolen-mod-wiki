---
item_id: 'bg_chen_card'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '双击打开名片大图 chen_card.png，同时显示名片名称与描述；名片不消耗，不会从物品栏消失。'
    source: '据 LuxuryDealer.cs:96-120;CardViewer.cs:27-79'
  - type: 'use'
    text: '背面写着 4321；辰辰首次见面后 4321 会写进电话簿，拨通可约他第二天上门收货，两次预约之间冷却 6 天（冷却中选项显示剩余天数）。'
    source: '据 LuxuryDealer.cs:957-1026,1028-1045,1099-1164'
  - type: 'story'
    text: '辰辰第一次上门推销自己时，3 段对话结束就把这张名片放前柜台；首次见面后他每周四会来店收货，只收 LUXURY_ITEM，完成第二条支线前按 -30% 压价。'
    source: '据 LuxuryDealer.cs:163-176,464-489,881-928,1166-1198'
sources:
  - source: '辰辰的首次上门'
    detail: '销赃人开局里辰辰第一次在周四（day % 7 == 4）排到队首上门；对话结束的 EndAction 置 ChenMet=1 并调用 GiveCard，生成 1 张辰辰的名片放前柜台，柜台放不下就进背包.(据 LuxuryDealer.cs:163-176,464-489,1166-1198)'
    probability: '一次性（首次见面）'
related:
  - 'bg_chen_treasure'
  - 'bg_purple_pheromone'
  - 'bg_collector_relic'
notes: '价格 0，占 2×1 格；DOCUMENT 类，canUseOutsideCombat=false；双击只打开查看器、不消耗；首次见面后电话簿 4321 的记录会按存档状态自动补写和修正.(据 LuxuryDealer.cs:96-120,957-1026)'
---
