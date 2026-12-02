---
item_id: 'agri_rat_hide'
mod: agri_expansion
title: ''
usage:
  - type: 'material'
    text: '畜牧者制服的配装材料：一次要交 6 张老鼠皮，另配医疗用品（普通）2、空气藻 4、线缆 2、卷绒 2、穗羽 2'
    source: '据 AgriTailoringRules.cs:150-158,216-240;AgriTailoringManual.cs:96-107'
  - type: 'material'
    text: '集成农场养殖区建「鼠鼠王座」改造时要用 4 张，另加高级布料 2、金属锭 2；王座让本区出生的直系后代必定随机优化一项基因约 5%'
    source: '据 AgriFarm.cs:896,923-928,993'
  - type: 'butcher'
    text: '被自动屠宰机当作托盘产物处理，和兽脂、短角豚皮同列，不会当成普通肉块混进产物里'
    source: '据 AgriButcherByproductPatch.cs:5-16'
sources:
  - source: '屠宰老鼠'
    detail: '割肉结算时，体重达到 1000g 及以上的老鼠会额外给 1 张老鼠皮；与是否穿畜牧者制服无关，制服只影响出肉量（据 AgriUniformRatCuts.cs:9-18;AgriUniformEffects.cs:65-82）'
    probability: '100%（每只达标老鼠固定 1 张）'
related:
  - 'agri_uniform_breeder'
  - 'agri_shorthog_hide'
  - 'agri_animal_fat'
  - 'agri_fleece'
  - 'agri_grainbird_feather'
notes: '价格 20，占 1×2 格，分类为 MATERIAL；老鼠要养到 1000g 以上才出皮，小体型屠宰没有这张（据 AgriUniformItems.cs:44-52;AgriUniformRatCuts.cs:14-17）。'
---
