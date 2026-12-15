---
item_id: 'bg_golden_pearl'
mod: 'upper.blackglove'
usage:
  - type: 'process'
    text: '放在任意容器里都会生效：每晚过夜（PlayerStore.BeginDay 后置钩子）对每件金色珍珠各结算一次，随机吃掉一件与它相邻、数量大于 0 的物品（不挑价值，也不吃自己），再往前柜台生成一件产物（放不下则进背包）；没有相邻物品就什么都不做，不会去仓库找。'
    source: '据 PearlCurse.cs:74-117,152-165,192-221;PearlNightlyPatch.cs:5-13'
  - type: 'process'
    text: '产物从 15 件固定池随机抽一件：revolver、smg、shotgun、handmade_pistol、printed_gun、stun_gun、caviar、skincare_cream、neuroactive_perfume、pheromone_perfume、wine_bottle、galaxy_blend、fish_fillet、bottled_water_premium、turbo_booster_adv；单次生成失败会重试，最多试 8 次。'
    source: '据 PearlCurse.cs:21-25,280-305'
  - type: 'limit'
    text: '没有可主动使用或消耗入场的操作；每件金色珍珠每晚各自结算，多件放在一起会各自吃一件相邻物品，珍珠本身不会消失。'
    source: '据 PearlCurse.cs:96-111,192-215'
sources:
  - source: '诅咒珍珠质变'
    detail: '诅咒珍珠累计触发 10 次后消失，质变出一件金色珍珠并放到前柜台（放不下时进背包）.(据 PearlCurse.cs:145-148,167-190)'
  - source: '开发者测试选项'
    detail: '配置项 dev_golden_pearl 勾选后直接生成一件金色珍珠放到前柜台（放不下进背包），用一次自动关闭.(据 Dev.cs:289-311;BgConfig.cs:1811)'
related:
  - 'bg_cursed_pearl'
  - 'bg_burning_blood'
  - 'bg_stone_sword'
notes: '价格 0，占 2×2 格；只有诅咒珍珠质变和开发者测试选项能拿到，没有商店出售；被吃掉的相邻物品直接销毁，不返还价值。(据 PearlCurse.cs:50-52,159-162;Dev.cs:289-311)'
---
