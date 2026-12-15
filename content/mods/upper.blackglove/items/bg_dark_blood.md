---
item_id: 'bg_dark_blood'
mod: 'upper.blackglove'
usage:
  - type: 'process'
    text: '放在容器里即生效：每晚过夜时每件黑暗之血各调用一次 Crime.ReduceCrimeAmount(150)，从治安部档案当前罪额里抵掉最多 150，按罪额最大的罪名优先扣，没扣完的部分留在原罪名上。'
    source: '据 BloodCurse.cs:89-104;Crime.cs:39-65;Contraband.cs:2067-2118;PearlNightlyPatch.cs:5-13'
  - type: 'process'
    text: '多件黑暗之血在同一个晚上各自结算一次（最多 150×件数），物品不消耗也不消失；当前没有罪额可扣时不报错，物品原样保留。'
    source: '据 BloodCurse.cs:89-104;Crime.cs:39-65'
sources:
  - source: '燃烧之血质变'
    detail: '燃烧之血累计触发 10 次后消失、计数清零，质变出一件黑暗之血并放到前柜台（放不下进背包）.(据 BloodCurse.cs:134-157)'
  - source: '开发者测试选项'
    detail: '配置项 dev_dark_blood 勾选后直接生成一件黑暗之血放到前柜台（放不下进背包），用一次自动关闭.(据 Dev.cs:337-360;BgConfig.cs:1813)'
related:
  - 'bg_burning_blood'
  - 'bg_black_ledger'
  - 'bg_cursed_pearl'
notes: '价格 0，占 2×2 格；没有进度字段，永久保留；每件每晚固定抵 150 罪额，多件叠加，实际抵扣受当前罪额封顶。(据 BloodCurse.cs:45-48,103;Crime.cs:39-65)'
---
