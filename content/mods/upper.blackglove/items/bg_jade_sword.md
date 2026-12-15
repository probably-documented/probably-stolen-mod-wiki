---
item_id: 'bg_jade_sword'
mod: 'upper.blackglove'
usage:
  - type: 'process'
    text: '放在容器里即生效：每晚过夜时每件玉之剑各把当前信用点增加 5%（整数除法向下取整，算出来是 0 时不加），不加进度也不消耗。'
    source: '据 SwordCurse.cs:87-102,147-165;Bg.cs:237-245;PearlNightlyPatch.cs:5-13'
  - type: 'process'
    text: '多件玉之剑同晚各自结算一次，收益按件数叠加；玉之剑是石中剑质变后的最终形态，没有后续质变。'
    source: '据 SwordCurse.cs:87-102,147-165,167-190'
sources:
  - source: '石中剑质变'
    detail: '石中剑累计触发 10 次后消失、计数清零，质变出一件玉之剑并放到前柜台（放不下进背包）.(据 SwordCurse.cs:141-144,167-190)'
  - source: '开发者测试选项'
    detail: '配置项 dev_jade_sword 勾选后直接生成一把玉之剑放到前柜台（放不下进背包），用一次自动关闭.(据 Dev.cs:385-408;BgConfig.cs:1815)'
related:
  - 'bg_stone_sword'
  - 'bg_burning_blood'
  - 'bg_cursed_pearl'
notes: '价格 0，占 2×3 格；没有进度字段，永久保留；每件每晚按结算时信用点的 5% 生息（向下取整）。(据 SwordCurse.cs:43-46,147-165)'
---
