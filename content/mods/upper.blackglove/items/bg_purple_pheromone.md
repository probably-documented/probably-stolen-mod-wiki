---
item_id: 'bg_purple_pheromone'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '柜台有当前顾客、且对方 perfumeInfluence 不等于 2 时才能激活；激活扣 1 次使用次数，把该顾客 perfumeInfluence 设为 2，刷新柜台价格、播放 perfume_spray 音效，并把当天和这位顾客记为紫晶目标。'
    source: '据 Contraband.cs:592-647;Contraband.cs:1770-1797'
  - type: 'use'
    text: '生效当天的同一位顾客：pheromonePerfumeSelling 的预加值、实际值修正与虚增值修正改为 +50，pheromonePerfumeBuying 改为 -50；只认同一个 StoreClient 对象且只在当天有效，换了顾客或过了一天就不再命中。'
    source: '据 PurplePerfumeSellBoostPatch.cs:6-34;PurplePerfumeBuyBoostPatch.cs:6-34;PurplePerfumeActualModPatch.cs:6-29;PurplePerfumeFakeModPatch.cs:6-29;Contraband.cs:1770-1797'
  - type: 'limit'
    text: '初始化为 5 次使用次数，每次激活扣 1 次；同一位顾客 perfumeInfluence 已经是 2 时激活回调返回 false，要等下一位或下批客人；只挡值为 2 的情况，其他值会被覆盖为 2。'
    source: '据 Contraband.cs:548-590,592-620'
  - type: 'sell'
    text: '同时带 CONTRABAND 与 LUXURY_ITEM：周三上门的违禁品高级商人按 -60% 批发折扣收且不计罪证；也符合奢侈品商人辰辰只收 LUXURY_ITEM 的收货范围。'
    source: '据 ContrabandBroker.cs:20-34,137-164;BrokerDiscountFeaturePatch.cs:42-115;LuxuryDealer.cs:921-928'
sources:
  - source: '辰辰的第二条支线'
    detail: '辰辰首次见面后，某个周四会带着“收购 3000 货值奢侈品”的请求上门；玩家卖给辰辰的奢侈品成交价会累计进 ChenFavorGold，累计满 3000 后到周四（或强制结算日）辰辰上门结算，对话结束置 ChenFavorDone=1 并调用 GivePurplePerfume(1) 给 1 瓶，放前柜台，放不下进背包；同时辰辰的收货折扣从 -30% 变成 0%.(据 LuxuryDealer.cs:45-55,209-228,796-825,827-866,868-878;ChenFavorSalePatch.cs:6-39;Contraband.cs:1808-1842)'
    probability: '整档一次'
related:
  - 'bg_chen_card'
  - 'bg_chen_treasure'
  - 'bg_collector_relic'
notes: '价格 1000，占 2×2 格；以原版 pheromone_perfume 为模板克隆，InitContrabandItem(val, 3) 登记违禁品并设为 LUXURY_ITEM，canUseOutsideCombat=false；源码还留着未接入当前物品回调的 UsePurplePerfume（写 +35% 并整件消耗），实际生效走 WireVanillaPerfumeUse 的 +50% 流程；初始化 5 次使用次数.(据 Contraband.cs:532-590)'
---
