---
item_id: 'vce_well_lens'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '核装置装配台「内爆-助爆式」页的炸药透镜槽: 容量 2000 mL 的液体容器, 拖入液体容器倒入奥克托今(HMX)与 TNT 混合液, 拖入空容器把槽内液体倒回; 只有 HMX 与 TNT 算有效炸药, 其它液体虽不计入炸药量却计入总体积并拉低炸药纯度; 提示显示奥克托今占比(理想 40%)与炸药纯度。'
    source: '据 AssemblyBench.cs:352,900-903,2353-2360;AssemblyWellTransferPatch.cs:13-49;zh.csv:796,804,811,818'
  - type: 'process'
    text: '透镜品质 = 聚焦系数 v × 炸药纯度: v 在 HMX 占 HMX+TNT 比例 ≤40% 时为 比例/0.4, 超过 40% 时为 (1-比例)/0.6, 即 HMX:TNT=4:6(40% HMX)时为 100%; 炸药纯度 = (HMX+TNT) 体积/槽内液体总体积; 4 块雷管电池都至少 100 kJ 且品质≥80% 时才开始压缩, 压缩率 = 1+(品质-0.8)/0.2, 满品质 100% 时达 2 倍, 临界质量按压缩率平方的倒数下降; 品质低于 80% 仍可装配但只有 1 倍压缩并提示透镜品质不足。'
    source: '据 AssemblyBench.cs:718-724,737,753-756,776-779,895-915;zh.csv:705,857,868'
  - type: 'process'
    text: '内爆 K 值里还要乘上聚焦系数 v 与装药系数: 装药需求为 43.75 mL 炸药混合液/kg 裂变燃料(弹芯与点火器合计质量), 槽内 (HMX+TNT) 不足需求时按 该比值 的立方重罚, 超过时只线性微增最多 +5%; 其它液体不计入 HMX/TNT, 既拉低炸药纯度也不顶装药量; 装配内爆或助爆装置时槽内液体全部消耗清空。'
    source: '据 AssemblyBench.cs:714-724,742-752,2134-2137,2187-2196;zh.csv:703,705-706,869'
sources:
  - source: '核装置装配台自带'
    detail: '每台装配台初始化与每秒补齐时自动把炸药透镜凹槽放进「内爆-助爆式」页的炸药透镜槽, 凹槽不可取出; 它随装配台来自革命军首次供货的 machine_bay。(据 AssemblyBench.cs:352,1248-1267,1284-1354;RevRadical.cs:1121-1142)'
related:
  - 'vce_well_core'
  - 'vce_well_initiator'
  - 'vce_well_tamper_ring'
  - 'vce_assembly_bench'
  - 'vce_device_implosion'
  - 'vce.implosion_device_notes'
notes: '价格 0, 占 2×2; TOOL; 容量 2000 mL, 装药需求 43.75 mL/kg 裂变燃料; 理想配比 HMX:TNT=4:6, 品质≥80% 起压、100% 满额 2 倍压缩; 提示显示奥克托今占比与炸药纯度。(据 AssemblyBench.cs:352,718-724,742-745,2353-2360;zh.csv:811)'
---
