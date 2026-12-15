---
item_id: 'gf_duel_manual'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '激活后打开 6 页《斗鱼手册》：报名参赛、四维数值（耐力/爆发/敏捷/抗性）、三种打法（攻击/防御/敏捷）、训练池培养、赛前用药、观战与领奖；角色能阅读时才会翻开'
    source: '据 TackleShop/DuelManual.cs:10,82-278; TackleShop/DuelManualDistribution.cs:52-57; TackleShop/DuelManualActivatePatch.cs:9-20'
  - type: 'use'
    text: '手册里的训练规则：每晚最多 1 次、每条鱼最多 8 次、每次消耗最大饱食度 10%，并要求鱼健康 50%、饱食 75% 以上；赛前药剂每日最多 3 针、过夜失效，三针分别扣 10/25/50 点耐力，斗鱼耐力最低 1 点'
    source: '据 TackleShop.localization.zh.json:1118-1167'
  - type: 'use'
    text: '打开报名板界面时，只要拥有这本手册且当前能阅读，面板上会出现手册按钮直接翻开，不必回物品栏找书'
    source: '据 TackleShop/FishTournamentRegistrationView.cs:460,656; TackleShop/DuelManualDistribution.cs:59-65'
  - type: 'limit'
    text: '价格 25，占 2×3 格，类型 DOCUMENT，带 IMPORTANT_TAG 与 GUIDE_PAPER_TAG；全档只保留一份，已持有时货架不再刷新'
    source: '据 Fishing.Items.tournament.json:18-30; TackleShop/WillyOwnedStockRuntime.cs:8-22; TackleShop/Runtime.cs:102-105'
sources:
  - source: '首次持有报名板后发放'
    detail: '赛事组织者到店或游戏加载完成时，若尚未发放过斗鱼手册且已持有 gf_duel_tournament_pass，就由 DeliverItem 直接送一本并写入 DuelManualDeliveredV1 回执；解锁后威利货架也会把它列入手册分类，单份限制防止重复领取（据 TackleShop/DuelManualDistribution.cs:28-50; TackleShop/FishTournamentOrganizer.cs:33-35; TackleShop/LocalItemsHost.cs:110; TackleShop/Runtime.cs:102-105; TackleShop/WillyOwnedStockRuntime.cs:14-21）'
    probability: '不随机：首次持有报名板后的加载或组织者到店时发放一次'
related:
  - 'gf_duel_tournament_pass'
  - 'gf_fish_training_tank'
  - 'gf_empty_reagent_injector'
notes: '价格 25，占 2×3 格，类型 DOCUMENT，带 IMPORTANT_TAG、GUIDE_PAPER_TAG；画册 ID 为 GoFishing_DuelManual、共 6 页，切换语言时会重建已打开的书页（据 Fishing.Items.tournament.json:18-30; TackleShop/DuelManual.cs:10,60-75）'
---
