---
item_id: 'vce_well_slug'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '核装置装配台「枪式」页的弹丸槽: 本身是容量 3120 mL 的液体容器, 把装有裂变燃料的液体容器拖到凹槽上倒入, 拖空容器可倒出; 只统计铀-235、铀-238、钚-239、钚-240, 铀按 52 mL/kg、钚按 50 mL/kg 折算质量, 其它液体也计入总容积并稀释纯度。'
    source: '据 AssemblyBench.cs:347,533-556,868-893;AssemblyWellTransferPatch.cs:13-49;zh.csv:791,802'
  - type: 'limit'
    text: '枪式要求弹丸与靶块合计不超过 60 kg, 超过 60.05 kg 时拒绝装配; 弹丸质量不得低于靶块的 50%(低于时按比例惩罚当量); 钚-240 会按 exp(-钚-240占比/0.03) 造成提前起爆, 所以枪式忌用高钚-240 增殖钚。'
    source: '据 AssemblyBench.cs:657-705;zh.csv:698-700,802'
  - type: 'process'
    text: '装配枪式装置时弹丸槽里的燃料会被全部消耗并清空归零; 槽本身留在装配台里不能取出, 提示里会显示装填的裂变燃料质量、铀丰度或钚-240 占比。'
    source: '据 AssemblyBench.cs:1291-1292,2117-2122,2187-2195,2366-2385;zh.csv:814-816'
sources:
  - source: '核装置装配台自带'
    detail: '每台装配台初始化和每秒补齐时自动把弹丸凹槽放进「枪式」页的弹丸槽, 凹槽不可从槽中拿出; 它随装配台一起属于革命军首次供货里 machine_bay 附带的装配台。(据 AssemblyBench.cs:1284-1321,1323-1354;RevRadical.cs:1121-1142)'
related:
  - 'vce_well_target'
  - 'vce_well_tamper_top'
  - 'vce_well_tamper_bot'
  - 'vce_assembly_bench'
  - 'vce_device_gun'
  - 'vce.gun_device_notes'
notes: '价格 0, 占 2×2; TOOL; 容量 3120 mL, 最多计 60 kg 裂变燃料; 与靶块槽/上下惰层槽一起用于「枪式」页。(据 AssemblyBench.cs:345-348,1381-1414,533-556)'
---
