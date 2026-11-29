---
item_id: 'gf_duel_tournament_pass'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '双击打开报名板，选今日赛事后放入一条成年活鱼再确认；参赛免费，八强三轮单败，确认后整届锁定，鱼缺席或不合格直接判负'
    source: '据 TackleShop/FishTournamentRuntime.cs:875,1289,1320-1335; TackleShop/FishDuelEntrants.cs:19-28'
  - type: 'use'
    text: '赛事每天一场、40 天一轮，第 8 天开放；冠军、亚军、四强分别拿信用点，部分场次冠军还附带物品奖励，奖励要回报名板领取'
    source: '据 Fishing.Tournament.daily-events.json:3-4,5-928; TackleShop/FishTournamentRuntime.cs:1277-1300'
  - type: 'limit'
    text: '价格 0，卖不出钱；报名板全档只有一块，已持有时组织者不会再发，领过一次后也不再上门'
    source: '据 TackleShop/FishTournamentRuntime.cs:1504-1513; TackleShop/FishTournamentOrganizer.cs:41-108'
sources:
  - source: '赛事组织者上门'
    detail: '第 8 天起，赛事组织者以可疑商人身份到店，对话里选「领取报名板」即可拿到；发放后记下 Delivered，之后不再上门（据 TackleShop/FishTournamentOrganizer.cs:41-108）'
related:
  - 'gf_eleanor_pocket_watch'
  - 'gf_pirate_gold_coin'
  - 'gf_durable_glass_bait'
notes: '价格 0，占 3×2 格，类型 DOCUMENT，带 IMPORTANT_TAG；参赛鱼要求成长阶段 ≥4（成年）、未死亡且该鱼种支持鱼斗属性；报名板本身不会被消耗（据 Fishing.Items.tournament.json:3-16; TackleShop/FishDuelEntrants.cs:19-28）'
---
