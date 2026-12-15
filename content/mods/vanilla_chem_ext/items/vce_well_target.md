---
item_id: 'vce_well_target'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '核装置装配台「枪式」页的靶块槽, 与弹丸槽配对: 容量 3120 mL, 拖入液体容器倒入浓缩铀或钚溶液, 拖入空容器倒出; 液体中的铀-235、铀-238、钚-239、钚-240 折算为质量(铀 52 mL/kg、钚 50 mL/kg), 其它液体同样计入总容积而降低纯度。'
    source: '据 AssemblyBench.cs:348,533-556,868-893;AssemblyWellTransferPatch.cs:13-49;zh.csv:792,802'
  - type: 'limit'
    text: '靶块与弹丸两槽都装料才可装配, 合计不超过 60 kg; 弹丸/靶块比低于 50% 时按比例降低当量; 靶块与弹丸的燃料合并计算钚-240 提前起爆因子, 所以高钚-240 增殖钚放这里也会吃惩罚; 内爆弹芯的浓度因子不看钚-240 占比。'
    source: '据 AssemblyBench.cs:657-705;zh.csv:698-700,802'
  - type: 'process'
    text: '装配枪式装置时靶块槽会和弹丸槽一起清空归零; 凹槽固定在装配台里不能取出, 提示显示裂变燃料质量、铀丰度与钚-240 占比。'
    source: '据 AssemblyBench.cs:1291-1292,2117-2122,2187-2195,2366-2385;zh.csv:814-816'
sources:
  - source: '核装置装配台自带'
    detail: '每台装配台初始化和每秒补齐时自动把靶块凹槽放进「枪式」页的靶块槽, 凹槽不可从槽中拿出; 它随装配台一起属于革命军首次供货里 machine_bay 附带的装配台。(据 AssemblyBench.cs:1284-1321,1323-1354;RevRadical.cs:1121-1142)'
related:
  - 'vce_well_slug'
  - 'vce_well_tamper_top'
  - 'vce_well_tamper_bot'
  - 'vce_assembly_bench'
  - 'vce_device_gun'
  - 'vce.gun_device_notes'
notes: '价格 0, 占 2×2; TOOL; 容量 3120 mL, 与弹丸槽合计最多 60 kg 裂变燃料; 只用于「枪式」页, 两槽任一为空时装配会提示需装填弹丸与靶块。(据 AssemblyBench.cs:345-348,678-685,1381-1414)'
---
