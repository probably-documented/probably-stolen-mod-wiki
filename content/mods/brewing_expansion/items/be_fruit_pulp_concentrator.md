---
item_id: 'be_fruit_pulp_concentrator'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '原料区放 4 颗同种果实(混装不行), 点「浓缩」出一份 4 次用量的原浆; 手动压不耗电, 不装电池也能用'
    source: '据 PulpConcentrator.cs:281-284,382-386;FruitPulp.cs:9;zh.csv `be_fruit_pulp_concentrator_guide_body`'
  - type: 'process'
    text: '巨大果实区单独收 1 颗巨大果, 一颗就换一份原浆; 它的品质分按普通果的四倍记进原浆'
    source: '据 PulpConcentrator.cs:287-299,329-333'
  - type: 'process'
    text: '电源槽装上带电池后自动工作: 放料、输出区腾空或电量变化都会再压一份, 每份扣 8 kJ; 料、空位或电量不够就停, 已完成的才结算'
    source: '据 PulpConcentrator.cs:19,300-305,334-357;ConcentratorPowerChanged.cs:8-24'
  - type: 'limit'
    text: '原浆品质分是四颗果实分数相加: 单颗先夹在 −2…2, 负分折半计(−2 记 −1、−1 记 0); 进桶后两份总分 ÷4 四舍五入, 同批酒加分一致'
    source: '据 PulpConcentrator.cs:324-333;BrewingBarrel.cs:485-490'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上一台(坐标 9,0), 基础价 500; 每次进店补一次货, 买走后要等下一趟（据 FormalShopLayout.cs:31;FormalShop.cs:170-189;PulpConcentrator.cs:138）'
related:
  - 'be_brewing_fruit_pulp'
  - 'be_large_brewing_barrel'
  - 'be_xuxu_connection_pliers'
  - 'be_xuxu_basic_battery'
  - 'be_bayberry_fruit_huge'
notes: '价格 500, 占 2×3 格; 果实区 8×2、输出区 2×2、巨大果区 3×3, 自动每份 8 kJ, 可用传输线把原浆补进相连酿造桶。(据 PulpConcentrator.cs:19,142-154;zh.csv `be_fruit_pulp_concentrator_guide_body`)'
---
