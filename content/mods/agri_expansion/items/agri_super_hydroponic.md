---
item_id: 'agri_super_hydroponic'
mod: agri_expansion
title: ''
usage:
  - type: 'machine'
    text: '与普通水培装置一样摆放使用，电池、模组、种子、培养液和输出栏都沿用原版水培的布局；普通作物与三种超科技作物都能种'
    source: '据 AgriSuperHydro.cs:11,50-56；AgriSuperManual.cs:5'
  - type: 'bonus'
    text: '机器自带性能、效率、质量各 +100%，载入或重算模组时都会重新叠加一次，可以再装普通模组继续往上加'
    source: '据 AgriSuperHydro.cs:15,48-49,57-62,72-86；AgriSuperInnateStatsPatch.cs'
  - type: 'supertech'
    text: '这是两种能种超科技种子的地方之一，另一种是Ⅴ级终端的集成农场；种超科技作物时按各自的培养要求耗料，普通作物仍走原版水培规则'
    source: '据 AgriSuperCrops.cs:165-177；AgriSuperGrowth.cs:17-21,52-101；AgriSuperStartPatch.cs'
  - type: 'manual'
    text: '设备里自带一本《超科技水培使用手册》，放在第 6 个槽位（索引 5），写着三种作物的周期、培养要求与产量'
    source: '据 AgriSuperHydro.cs:50-56；AgriSuperManual.cs:5'
sources:
  - source: '超科技走私商'
    detail: '与超科技走私商把话谈完，超科技水培系统和三种超科技种子会一起出现在它的直售货单上，机器标价 8000（据 AgriSuperHydro.cs:88-113）'
related:
  - 'star_marrow_orchid_seed'
  - 'mimic_flower_seed'
  - 'fate_wheel_fruit_seed'
  - 'agri_integrated_farm'
notes: '单价 8000，是三种超科技作物唯一不依赖终端等级的种植设备；源码没有给出制作配方，只从走私商处上架。内置加成写在机器标签上，重新载入存档时由 onLoaded 再算一次，不会丢失（据 AgriSuperHydro.cs:57-62,72-86）。'
---
