---
item_id: 'vce_fermenter'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '双击打开:碳源格只收原版饲料分配器(往里放任意食物换算成千卡),菌种格放一支枝顶孢霉菌菌种,电池格装电池;菌种在本轮结束时被消耗,收获的菌种进 9×6 输出格。'
    source: '据 Fermenter.cs:104-150,364-396;zh.csv:424-426'
  - type: 'process'
    text: '标准性状两晚一轮,每晚耗电 12 并吃掉菌种对应的千卡(标准性状 50 千卡);生长速度越高轮次越短,产量越高收获越多(基础 4 支),收获的子代相对亲本会自然突变,长期多半变差。'
    source: '据 Fermenter.cs:29-35,353-361,364-434;StrainTraits.cs:225-248;zh.csv:426'
  - type: 'limit'
    text: '碳源格里的分配器放进去就拿不出来,千卡耗尽就停机;效率、性能、质量三类模组只降低耗电,合计能把 12 点降到 0。'
    source: '据 Fermenter.cs:133-137,234-239,269-293;zh.csv:426'
sources:
  - source: '卡特尔小贩'
    detail: '小贩摆货时对发酵罐抽一次,未拥有时 70%、已拥有时 25% 上架,售价 400;卖出的机器附带锁定的饲料分配器和一张说明书。(据 CartelVendor.cs:114-117,200-211;Fermenter.cs:436-478)'
    probability: '未拥有 70%,已拥有 25%'
related:
  - 'vce_strain'
  - 'vce_strain_frozen'
  - 'vce_antibiotic'
  - 'vce.antibiotic_notes'
notes: '价格 400,占 3×4;MACHINE;每晚 12 电;碳源格只收饲料分配器且不可取出;卖出时附带分配器与说明书。(据 Fermenter.cs:29-35,133-137,473-478)'
---
