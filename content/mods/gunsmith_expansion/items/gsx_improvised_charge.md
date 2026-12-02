---
item_id: 'gsx_improvised_charge'
mod: 'gunsmith_expansion'
usage:
  - type: 'sell'
    text: 'III 级合同起，每 5 天最多安排一次（50% 概率）：只要你店里至少有 2 件爆炸物，维克丝会派军火贩来收 2 到 4 件，预算按你最有价值的那几件柜台价上浮 30%。'
    source: '据 Explosives.cs:89-107、Explosives.cs:393-419、Explosives.cs:454-509'
  - type: 'sell'
    text: '卖给他会在档案里记一笔 WEAPON_TRAFFICKING，金额是货价的 50%；他只收土制炸药、塑性炸药（以及装了核 mod 的小炸弹）。'
    source: '据 Explosives.cs:116-131、Explosives.cs:477-483、Explosives.cs:544-562'
  - type: 'craft'
    text: '由炸药坯打印：3 坯加 1 个电子件加 1 份耗材，进度 24，出 3 件；同一套原料也能改做塑性炸药，6 坯加 2 个电子件加 2 份耗材，进度 48，出 2 件。'
    source: '据 Explosives.cs:57-87；zh.csv:1027-1028'
  - type: 'limit'
    text: '违禁 2 级；普通顾客不收，唯一的稳定买家就是维克丝安排的军火贩。'
    source: '据 Explosives.cs:43-47、Explosives.cs:477-483'
sources:
  - source: '维克丝的军火订单'
    detail: 'III 级合同后，只要店里有 2 件以上爆炸物，每隔 5 天就有机会接到 2 到 4 件的收购订单。（据 Explosives.cs:89-107、Explosives.cs:393-419）'
  - source: '3D 打印机'
    detail: '土制炸药芯片（II 级合同，标价 480）装进打印机，吃 3 份炸药坯、1 个电子件、1 份耗材出 3 件。（据 NightShop.cs:151、Explosives.cs:57-72）'
related:
  - 'gsx_raw_charge'
  - 'gsx_charge_mold'
  - 'gsx_vex_card'
  - 'gsx_material_bin'
notes: '价值 70、占 2×2；WEAPON 与 MUNITION，违禁 2 级（据 Explosives.cs:43-47、Explosives.cs:187-196）。'
---
