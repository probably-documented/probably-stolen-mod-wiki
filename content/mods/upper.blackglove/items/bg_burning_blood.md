---
item_id: 'bg_burning_blood'
mod: 'upper.blackglove'
usage:
  - type: 'process'
    text: '放在容器里即生效：每晚过夜时全局计数 +1，并向治安部档案的「涉嫌杀害（BG_MURDER）」罪额加 300；即使身上有多件也只结算找到的第一件（list[0]），一晚只涨一次计数。'
    source: '据 BloodCurse.cs:70-88,112-131;Crime.cs:14-37;PearlNightlyPatch.cs:5-13'
  - type: 'process'
    text: '描述里会显示当前进度（n/10）；第 10 次触发时燃烧之血消失、进度清零，质变出一件黑暗之血放到前柜台（放不下进背包）。'
    source: '据 BloodCurse.cs:52-55,127-157'
  - type: 'limit'
    text: '进度是所有燃烧之血共用的全局存档值（bg_burning_blood_charges）；有多件时质变只销毁被结算的那一件，其余燃烧之血从 0 重新累计。'
    source: '据 BloodCurse.cs:74-88,134-157;Save.cs:2909-2913'
sources:
  - source: '杰克逊博士的测试委托'
    detail: '销赃人开局、第 16 天起逢周二上门；听完委托后电话簿登记 6666，打通并同意测试，次日把测试品送到前柜台（放不下进背包）。测试品发放顺序固定为诅咒珍珠→燃烧之血→石中剑，燃烧之血是第二件.(据 DrJackson.cs:20,24-49,79-84,204-222,244-262,278-321)'
  - source: '开发者测试选项'
    detail: '配置项 dev_burning_blood 勾选后直接生成一件燃烧之血放到前柜台（放不下进背包），用一次自动关闭.(据 Dev.cs:313-336;BgConfig.cs:1812)'
related:
  - 'bg_dark_blood'
  - 'bg_cursed_pearl'
  - 'bg_stone_sword'
notes: '价格 0，占 2×2 格；每晚加的是治安部「涉嫌谋杀」罪名金额而非当场罚款；累计 10 次固定质变为黑暗之血。(据 BloodCurse.cs:17-19,46-48,116;Crime.cs:7,28)'
---
