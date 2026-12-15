---
item_id: 'vce_well_fusion'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '核装置装配台「泰勒–乌拉姆式」页的聚变燃料槽: 容量 15000 mL(15 L) 的液体容器, 拖入液体容器倒入压缩氘化锂, 拖入空容器倒回; 只统计槽内的压缩氘化锂(10 mL 折 1 kg), 其它液体计入总体积并拉低聚变燃料纯度; 提示显示压缩氘化锂质量 / 1500 kg 与纯度百分比。'
    source: '据 AssemblyBench.cs:356,281,917-929,2348-2351;AssemblyWellTransferPatch.cs:13-49;zh.csv:800,807,810,818'
  - type: 'process'
    text: '聚变燃料质量 = 槽内压缩氘化锂体积 / 10(mL 折 kg), 超过 1500.5 kg 拒绝装配并提示上限 1500 kg; 聚变纯度 = 压缩氘化锂体积/槽内液体总体积, 以 90% 为标准按 min(1,纯度/0.9) 的立方乘进次级 K 值(低于 90% 重罚, 高于 90% 不再加成); 次级当量 = 0.0975 × min(1500,质量kg) × exp(8×(次级K-1)) × 维持时间, 初级在场且本槽与火花塞槽都有料才可装配。'
    source: '据 AssemblyBench.cs:807-856,917-929;zh.csv:709-710,712,856,862,864,872'
  - type: 'process'
    text: '聚变燃料质量还是火花塞加成比例的基准: 火花塞质量为聚变燃料的 1% 时满额, 3% 以上无加成; 本槽只收液体, 不接收金属锭, 也不参与惰层计算; 提示栏实时显示「压缩氘化锂：x / 1500 kg（纯度 y%）」; 装配泰勒–乌拉姆装置时槽内液体全部消耗清空。'
    source: '据 AssemblyBench.cs:818-832,1491,2148-2159,2187-2196,2348-2351;zh.csv:808,810,862'
sources:
  - source: '核装置装配台自带'
    detail: '每台装配台初始化与每秒补齐时自动把聚变燃料凹槽放进「泰勒–乌拉姆式」页的聚变燃料槽, 凹槽不可取出; 它随装配台来自革命军首次供货的 machine_bay。(据 AssemblyBench.cs:356,1248-1267,1284-1354;RevRadical.cs:1121-1142)'
related:
  - 'vce_well_sparkplug'
  - 'vce_well_tamper_sec'
  - 'vce_assembly_bench'
  - 'vce_device_thermo'
  - 'vce.thermo_device_notes'
  - 'vce_isotope_separator'
notes: '价格 0, 占 2×3; TOOL; 容量 15000 mL(1500 kg 压缩氘化锂), 10 mL=1 kg; 纯度标准 90%; 只用于「泰勒–乌拉姆式」页; 压缩氘化锂由激光同位素分离机在 2600 MW 以上仅放纯水制取。(据 AssemblyBench.cs:356,281,817,830-841;zh.csv:769,807;IsotopeSeparator.cs:800-872)'
---
