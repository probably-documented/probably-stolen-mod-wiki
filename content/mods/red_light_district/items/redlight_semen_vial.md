---
item_id: 'redlight_semen_vial'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖给好感不低于 90 的人才喝下：按瓶内纯度掷 0 到 100，命中则随机提升颜值、身材或气质 1 点；好感不足会被拒绝且不消耗，好感够则无论是否命中都会消耗这一瓶'
    source: '据 TalentTarget.cs:2385-2408、2410-2445、2480-2488'
  - type: 'produce'
    text: '在[[redlight_chem_finisher]]里选「一小瓶“精液”」配方产出：液体槽放入装有至少 2 ml 精液、且不带水的容器，点「产出」后扣掉 2 ml 精液并做一次品质评级'
    source: '据 RedLightChemFinisher.cs:33、56-63、428-464、467-493'
  - type: 'consume'
    text: '物品同时登记为医疗、毒品与化学物质三类，并按毒品与化学品做过初始化，可当作需要精液活性成分的化学品处理；本 mod 没有给它安排注射器那样拖给人才立即生效的用法，唯一直接用途就是给人才喝'
    source: '据 SemenVial.cs:91-157'
sources:
  - source: '化学制剂成型机'
    detail: '六条配方之一，原料为 2 ml 精液；容器必须干燥、精液量足够，否则点产出没有反应'
    probability: '原料足量且容器干燥即产出，不掷骰（据 RedLightChemFinisher.cs:440-464）'
  - source: '数据'
    detail: '价值 10，占 1×1 格，图标为单独的玻璃小瓶'
    probability: '固定值（据数据与 SemenVial.cs:13、60-81）'
related:
  - 'redlight_chem_finisher'
  - 'redlight_injector_lactation'
  - 'redlight_injector_rejuvenation'
  - 'redlight_milking'
notes: '瓶内初始成分为 2000、纯度 60 到 80（据 SemenVial.cs:27-31、136），但产出后还会被 `GradeProduct` 重新评级，最终纯度以评级结果为准（据 RedLightChemFinisher.cs:488）。喝下时未命中概率也会消耗；外观已经封顶时仍会喝掉，只是不再有增量（据 TalentTarget.cs:2459-2480）。'
---
