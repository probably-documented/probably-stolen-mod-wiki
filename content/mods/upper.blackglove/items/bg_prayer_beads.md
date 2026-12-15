---
item_id: 'bg_prayer_beads'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '持有即生效：SecData.CommitCrime 结算罪证金额时，犯罪 id 含 TRAFFICKING、SMUGGL、POSSESS、STOLEN 或 CONTRABAND 的，金额按 50% 四舍五入（RNG.MultiplyAndRound 0.5）计。'
    source: '据 RelicEvidencePatch.cs:12-37'
  - type: 'limit'
    text: '多串不叠加，只按有没有来判；并且它的分支优先于红头骨藏品：命中上述犯罪 id 时只减半，不再叠加红头骨的 -15%，只有未命中的犯罪 id 才会轮到红头骨。'
    source: '据 RelicEvidencePatch.cs:28-47;Contraband.cs:805-808'
  - type: 'use'
    text: '放在店内任一库存区、背包、文件袋或容器里都算持有，不用摆柜台，也不消耗；上锁的补给箱里面的不算。'
    source: '据 Contraband.cs:987-1005,1012-1061,1068-1098'
  - type: 'story'
    text: '在卡特尔第三环结算时拒绝继续，第二天给上门求助的化学家 3000 路费，14 天后他回来送谢礼就会交出这 1 串。'
    source: '据 CartelArc.cs:380-419,130-141,464-502,582-612;Contraband.cs:1617-1649'
sources:
  - source: '化学家的谢礼'
    detail: '销赃人开局信用点首次达到 8000 后卡特尔接头人次日上门；完成第二轮羁押化学家任务后的结算若选拒绝，会把 ChemistStage 置 1 并让化学家次日趁快关门时来求助；选择支付 3000 路费后 ChemistGiftDay 设为当天 +14，满 14 天化学家回来送谢礼时调用 GivePrayerBeads(1)，放到前柜台，放不下则进背包.(据 CartelArc.cs:65-78,614-648,380-419,130-141,464-502,582-612;Contraband.cs:1617-1649)'
    probability: '条件限定：第三环结算拒绝并支付 3000 路费'
related:
  - 'bg_collector_relic'
  - 'bg_black_ledger'
  - 'bg_shell_fossil'
notes: '价格 2000，占 2×2 格；没有 CONTRABAND 或 LUXURY_ITEM 标签，也未挂使用回调；减半只作用于 CommitCrime 传入的犯罪 id 字符串匹配，不是只在卖违禁品时生效；amount 不大于 0 或 id 为空时不处理.(据 Contraband.cs:1544-1553;RelicEvidencePatch.cs:12-37)'
---
