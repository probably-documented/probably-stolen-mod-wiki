---
item_id: 'bg_chen_treasure'
mod: 'upper.blackglove'
usage:
  - type: 'limit'
    text: '标价 5000 的奢侈品/重要物品，带 LUXURY_ITEM 与 IMPORTANT_ITEM 标签；没有挂使用回调且 canUseOutsideCombat=false，不能主动使用，占 2×2 格。'
    source: '据 Contraband.cs:717-749,400-483'
  - type: 'story'
    text: '当前版本正常游玩拿不到：辰辰第二条支线的奖励代码实际发的是「紫晶」费洛蒙香水；本地化旧文案和 AddFavorGold 的日志仍提到「压箱底的宝贝」，但整份源码没有调用 GiveChenTreasure，获得方式待补充。'
    source: '据 LuxuryDealer.cs:827-878;Contraband.cs:751-798;Localization/zh.csv:1390-1395'
sources:
  - source: '当前版本未接入发放'
    detail: 'Contraband.RegisterItems 注册了 bg_chen_treasure，并保留 GiveChenTreasure(count)（生成后放前柜台，放不下进背包），但整个反编译工程没有任何地方调用 GiveChenTreasure 或生成 bg_chen_treasure；辰辰第二条支线 CreateFavorSettle 完成时调用的是 Contraband.GivePurplePerfume(1)，AddFavorGold 日志却仍写着「下个周四他来给压箱底的宝贝」，以获得方式待补充.(据 Contraband.cs:192,717-798;LuxuryDealer.cs:827-878)'
related:
  - 'bg_purple_pheromone'
  - 'bg_chen_card'
  - 'bg_collector_relic'
notes: '价格 5000，占 2×2 格；在 CloneLuxuryTemplate 上创建（依次尝试原版 skincare_cream、neuroactive_perfume、pheromone_perfume、caviar 模板），再挂 LUXURY_ITEM 与 IMPORTANT_ITEM；当前版本源码中没有正常获得途径.(据 Contraband.cs:400-483,717-749)'
---
