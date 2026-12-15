---
item_id: 'vce_well_initiator'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '核装置装配台「内爆-助爆式」页的点火器槽: 容量 150 mL 的液体容器, 拖入含钚或浓缩铀的液体容器倒入, 拖入空容器倒回; 铀 52 mL/kg、钚 50 mL/kg 折算质量, 其它液体计入总体积并稀释纯度; 提示显示点火器裂变燃料质量(上限 2 kg)、铀/钚质量与丰度/钚-240 占比。'
    source: '据 AssemblyBench.cs:354,533-556,898,2368-2377;AssemblyWellTransferPatch.cs:13-49;zh.csv:798,806,814-816,818'
  - type: 'process'
    text: '点火器有效质量倍率 = 1 + 2 × 比例系数 × 材料系数: 以 点火器质量/弹芯质量 计, ≤10% 时按 比例/0.1 线性上升(10% 满倍率), 10%-30% 按 (0.3-比例)/0.2 线性回落, >30% 归零; 材料系数铀为 0.7, 钚为 max(0, 1-3×钚-240占比), 所以纯低钚-240 钚在 10% 时有效质量最高为 3 倍, 浓缩铀最高 2.4 倍, 高钚-240 钚会大幅缩水。'
    source: '据 AssemblyBench.cs:633-644,730-735;zh.csv:706'
  - type: 'limit'
    text: '点火器质量取 min(2 kg, 实际燃料质量) 乘以倍率后加进内爆总裂变质量; 点火器自身超过 2.05 kg 拒绝装配并提示上限 2 kg, 点火器与弹芯合计超过 20.05 kg 同样拒绝; 点火器的裂变燃料也计入合并样本的纯度/浓度/混合因子, 装配时槽内液体清空归零。'
    source: '据 AssemblyBench.cs:714-715,735-738,757-764,2134-2137,2187-2196;zh.csv:706,854,858'
sources:
  - source: '核装置装配台自带'
    detail: '每台装配台初始化与每秒补齐时自动把点火器凹槽放进「内爆-助爆式」页的点火器槽, 凹槽不可取出; 它随装配台来自革命军首次供货的 machine_bay。(据 AssemblyBench.cs:354,1248-1267,1284-1354;RevRadical.cs:1121-1142)'
related:
  - 'vce_well_core'
  - 'vce_well_lens'
  - 'vce_well_tamper_ring'
  - 'vce_assembly_bench'
  - 'vce_device_implosion'
  - 'vce.implosion_device_notes'
notes: '价格 0, 占 1×1; TOOL; 容量 150 mL(最多 2 kg), 理想质量为弹芯的 10%; 超过 2.05 kg 拒绝装配; 钚-240 只在点火器这里惩罚材料系数; 提示显示裂变燃料质量、铀/钚占比。(据 AssemblyBench.cs:354,633-644,730-738,761-764,2368-2377)'
---
