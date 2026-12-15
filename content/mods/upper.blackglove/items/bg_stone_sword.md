---
item_id: 'bg_stone_sword'
mod: 'upper.blackglove'
usage:
  - type: 'process'
    text: '放在容器里即生效：每晚过夜时全局计数 +1，并扣除当前信用点的 10%（整数除法向下取整，信用点不足 10 时扣 0，但计数照样 +1）；即使有多件也只结算找到的第一件（list[0]）。'
    source: '据 SwordCurse.cs:68-85,110-145;Bg.cs:237-245;PearlNightlyPatch.cs:5-13'
  - type: 'process'
    text: '描述里会显示当前进度（n/10）；第 10 次触发时石中剑消失、进度清零，质变出一件玉之剑放到前柜台（放不下进背包）。'
    source: '据 SwordCurse.cs:50-53,141-144,167-190'
  - type: 'limit'
    text: '进度是所有石中剑共用的全局存档值（bg_stone_sword_charges）；有多件时每晚只推进一次进度，质变时也只销毁被结算的那一件。'
    source: '据 SwordCurse.cs:72-85,167-190;Save.cs:2933-2937'
sources:
  - source: '杰克逊博士的测试委托'
    detail: '销赃人开局、第 16 天起逢周二上门；听完委托后电话簿登记 6666，打通并同意测试，次日把测试品送到前柜台（放不下进背包）。测试品按诅咒珍珠→燃烧之血→石中剑的顺序发放，石中剑是第三件.(据 DrJackson.cs:20,24-49,79-84,204-222,244-262,278-321)'
  - source: '开发者测试选项'
    detail: '配置项 dev_stone_sword 勾选后直接生成一把石中剑放到前柜台（放不下进背包），用一次自动关闭.(据 Dev.cs:361-384;BgConfig.cs:1814)'
related:
  - 'bg_jade_sword'
  - 'bg_burning_blood'
  - 'bg_cursed_pearl'
notes: '价格 0，占 2×3 格；扣款通过 ModHelper.AddCredit(-num, true)，按结算时信用点的 10% 取整；累计 10 次固定质变为玉之剑。(据 SwordCurse.cs:17,44-46,116-124,173)'
---
