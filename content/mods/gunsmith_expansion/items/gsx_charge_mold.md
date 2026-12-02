---
item_id: 'gsx_charge_mold'
mod: 'gunsmith_expansion'
usage:
  - type: 'process'
    text: '对已拥有的液体容器（非酒）使用：容器必须干燥，还原剂每 25 毫升、酸每 10 毫升浇出 1 个炸药坯；一次浇完能做的份数，坯子放进模具所在容器或店里。'
    source: '据 Explosives.cs:221-264、Explosives.cs:266-293、Explosives.cs:321-342'
  - type: 'craft'
    text: '坯子只是中间品，还要进打印机：土制炸药芯片吃 3 坯加 1 个电子件加 1 份耗材出 3 件，塑性炸药芯片吃 6 坯加 2 个电子件加 2 份耗材出 2 件。'
    source: '据 Explosives.cs:57-87；zh.csv:1027-1028'
  - type: 'use'
    text: '容器提示：湿的是“干燥后可得 N 个”，酸不够是“还缺酸”，都够了是“现可得 N 个”；没还原剂的容器不提示。'
    source: '据 Explosives.cs:353-371；zh.csv:1001-1003'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2，标价 140；合同 II 之后才挂。（据 NightShop.cs:130、NightShop.cs:587）'
related:
  - 'gsx_filament_die'
  - 'gsx_raw_charge'
  - 'gsx_improvised_charge'
  - 'gsx_material_bin'
notes: '价值 100、占 2×1；TOOL；和耗材模头一样不吃折扣（140×0.75=105，低于 100×1.2=120）（据 Explosives.cs:39、Explosives.cs:160-166、NightShop.cs:303-330）。'
---
