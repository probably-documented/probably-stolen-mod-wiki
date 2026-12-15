---
item_id: 'bg_cursed_pearl'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '每晚过夜（PlayerStore.BeginDay）时结算：先在同一个格盘里随机挑一件与珍珠相邻、unitValue 不低于 100 的物品直接销毁；没有相邻目标时，才从店里库存、背包、柜台、展示柜、仓库等 14 个库存里随机销毁一件价值不低于 100 的物品（排除诅咒珍珠与金色珍珠）；都没有就不触发、不累计次数。'
    source: '据 PearlNightlyPatch.cs:5-14;PearlCurse.cs:74-150,192-278'
  - type: 'use'
    text: '每吃掉 1 件，存档里的 CursedPearlCharges 加 1，珍珠描述会实时追加（n/10）；累计满 10 次触发质变：销毁这枚诅咒珍珠、把 CursedPearlCharges 清零，并在前柜台（放不下进背包）生成 1 枚金色珍珠。'
    source: '据 PearlCurse.cs:56-59,119-190'
  - type: 'limit'
    text: '同一时间有多枚诅咒珍珠时，每晚只处理列表里的第一枚，但累计次数是全档共用的；没有挂使用回调、单价 0，不能主动使用。'
    source: '据 PearlCurse.cs:45-54,74-95'
sources:
  - source: '杰克逊博士的测试委托'
    detail: '销赃人开局第 16 天起的周二，尚未见过面的杰克逊博士会上门讲测试委托并把电话 6666 写进电话簿；拨 6666 同意后第二天他会把第一件测试品「诅咒珍珠」送到柜台（柜台放不下进背包）。必须先让上一件测试品用明白（当前没有未结束的诅咒珍珠/燃烧之血/石中剑）才能约下一件，三件依次为诅咒珍珠、燃烧之血、石中剑.(据 DrJackson.cs:24-49,52-90,157-276,278-326;PearlNightlyPatch.cs:5-14)'
    probability: '整档一次（测试品三件依次发放）'
related:
  - 'bg_golden_pearl'
  - 'bg_burning_blood'
  - 'bg_stone_sword'
notes: '价格 0，占 2×2 格；没有标签、没有使用回调；描述里的（n/10）由 ProgressText 拼接；被吃掉的物品直接 Destroy（不转移给玩家）；仓库搜索用 14 个库存并排除两种珍珠；金色珍珠由质变生成，方向不可逆.(据 PearlCurse.cs:45-59,124-190,223-278)'
---
