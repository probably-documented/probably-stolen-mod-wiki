---
item_id: 'bg_shell_fossil'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '持有即生效：SecData 的调查进度 evidenceLevel 达到 100 时清零，并消耗 1 枚未失效的化石；每日结算前后、提交犯罪后都会检查，派治安官前检查命中时还会直接拦下这次 SendOfficer。'
    source: '据 ShellFossilPatch.cs:8-79'
  - type: 'limit'
    text: '每枚只挡一次：触发后该件贴图换成 shell_fossil_used、unitValue/unitBaseValue 变 1、描述换成已触发版；若身上还有别的未失效化石，下次重新涨到 100 还能再挡；最后 1 枚用掉时写存档标记 ShellFossilSpent=1，之后新生成的化石也直接是失效态。'
    source: '据 Contraband.cs:1277-1346,1348-1438,1521-1542;ShellFossilPatch.cs:64-70'
  - type: 'use'
    text: '放在店内任一库存区、背包、文件袋或容器里都算持有，不需要摆在柜台，也不能主动使用；判定条件之一是至少有一枚 unitValue 大于 1 的化石。'
    source: '据 Contraband.cs:1265-1346;ShellFossilPatch.cs:44-63'
sources:
  - source: '黑心商贩的养病鼠委托'
    detail: '销赃人开局第 11 周起，黑心商贩每周有 25% 概率上门；接下委托会得到 5 只活鼠并把上缴日设到当天 +14。到期清点时，店里各库存和背包中带 ANIMAL_DISEASED_TAG 或 ANIMAL_PRION_TAG、且没有 ANIMAL_IS_DEAD_TAG 的 rat 满 5 只，他就收走 5 只、付 4000 信用点和黑市声望 5，并在对话结束后给 1 枚螺类化石（放前柜台，放不下进背包）；不足 5 只则这条线按失败收场且不给化石.(据 BlackheartMerchant.cs:34-80,198-250,253-369,432-493)'
    probability: '每周 25%（第 11 周起）；交出 5 只活病鼠后必给'
related:
  - 'bg_prayer_beads'
  - 'bg_collector_relic'
  - 'bg_black_ledger'
notes: '未失效时价格 4444、占 3×3 格；触发门槛写作“首次达到 100”，源码实际是每次检查到 evidenceLevel >= 100 且仍有未失效化石就清零一枚，多枚可分别触发；失效后价值只剩 1；读档维护时 RefreshFossils 会补回失效贴图和描述.(据 Contraband.cs:1485-1542;ShellFossilPatch.cs:44-72;Maintenance.cs:276)'
---
