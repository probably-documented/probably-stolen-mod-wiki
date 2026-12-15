---
item_id: 'gw_collapse_perfume'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '在物品格启用喷一次：要求物品已拥有、当前有到店顾客且其 perfumeInfluence 还是 0；若当前已是重伤状态会提示伤得太重用不了且不扣次数；否则消耗 1 次使用次数，把当前顾客蓝图的 perfumeInfluence 设为 3、刷新柜台并播放喷雾音效，同时对自己触发两次 HealthData.ReceiveMajorWound()。'
    source: '据 CollapsePerfume.cs:30-74'
  - type: 'mod'
    text: '香水效果存在时（顾客 perfumeInfluence=3），每件被放到称重区/柜台上且不属于玩家的商品，只要当前顾客 intent 是 2 或 3 且还没挂 discountedBuy50，就会被补上 ItemFeatureList.DiscountedBuy50()，该件购买价降低 50%。'
    source: '据 CollapsePerfumePatch.cs:6-31、CollapsePerfume.cs:45-47'
  - type: 'limit'
    text: '每位顾客只能用一次（perfumeInfluence 必须为 0），整瓶共 5 次使用次数；违禁等级 2，ArmoryPermits 只给零件、民用芯片、古董枪和 gw_mag_ 弹匣做枪证豁免，本件没有任何转受限的分支；价格 1000，是 LUXURY_ITEM，占 2×2。'
    source: '据 CollapsePerfume.cs:20-59、CollapsePerfume.cs:63-74、ArmoryPermits.cs:11-53'
sources:
  - source: '梦想家'
    detail: '梦想家每次到店固定摆 1 瓶香水，另带压缩机、结晶槽、昙花种子与 2 到 3 颗晶种；首次开店第 6 天必来，之后每日 5% 概率自然到访，电话召唤冷却 2 天（据 Suppliers.cs:572-589、Suppliers.cs:2995-3002、NaturalVisits.cs:65、DreamerPhone.cs:162-174）。'
    probability: '每次到店必带 1 瓶；自然到访每日 5%'
  - source: '铁血仰慕者礼物'
    detail: '需要铁血声望 100 的 ironblood_home 技能；每天开店按连续未收礼天数掷概率：第 1 到 3 天 3%，之后每天加 6%，第 12 天必出；命中后在 9 个等权预设里抽，第 7 个预设「坍塌液香水」给 1 瓶（据 IronbloodAdmirerGifts.cs:26-90、IronbloodAdmirerGifts.cs:143-183、IronbloodFaction.cs:55-59）。'
    probability: '当天触发概率 3% 起每日 +6%，第 12 天 100%；命中后 1/9'
related:
  - 'gw_collapse_crystal'
  - 'gw_collapse_pure'
  - 'gw_collapse_crystallizer'
  - 'gw_collapse_filter'
  - 'gw_dreamer_note'
notes: '价格 1000、占 2×2；物品类型 LUXURY_ITEM，违禁等级 2，创建即设为已拥有；UseCountHelper 初始化 5 次使用次数；使用后对自己施加两次重伤，重伤时不能使用；ArmoryPermits 里没有本件的枪证豁免分支（据 CollapsePerfume.cs:17-60、ArmoryPermits.cs:11-53）。'
---
