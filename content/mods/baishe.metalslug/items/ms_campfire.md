---
item_id: 'ms_campfire'
mod: 'baishe.metalslug'
usage:
  - type: 'process'
    text: '通电后每晚加工一批: 放进 1 只鸡出 1 只烤鸡; 放生肉按占格出肉, 1 格生肉两件凑 1 份, 6 格生肉出 3 份'
    source: '据 MsCampfire.cs:169-227, 274-302 与 MsFarmRules.cs:15-25'
  - type: 'drag-target'
    text: '把原版高炉模组 furnace_module_blast 装进模组槽, 每晚可烤 3 批, 但烤肉质量固定 -100; 鸡仍然只烤 1 只, 当夜即停'
    source: '据 MsCampfire.cs:9-21, 239-256'
  - type: 'limit'
    text: '输入区只收带 MS_CAMPFIRE_INPUT_TAG 的鸡与原版生肉, 输出区只收肉, 烤鸡和漏斗; 输出放不下时这一批整批作废, 不扣原料'
    source: '据 MsCampfire.cs:31-51, 124-129, 293-320'
  - type: 'sell'
    text: '整台当 TOOL 与 MACHINE 上柜, 基础价 180; 机器要电池供电, 基础耗电 15, 模组性能越高越省电'
    source: '据 MsItemCatalog.cs:11, MsCampfire.cs:131, MsCampfireRules.cs:7-12'
sources:
  - source: '菲奥周五货单'
    detail: '菲奥周五的固定货单里篝火 1 件, 第 9 天起并拿到相框后才会来 (据 MsFioWeekly.cs:14-25, 51-62)'
    probability: '每单 1 件'
related:
  - 'ms_chicken'
  - 'ms_item_071'
  - 'ms_roast_chicken'
  - 'ms_man_eater'
  - 'ms_bird_nest'
notes: '4×3 格, 价格 180; 内部输入区与输出区各 6×4, 另有电池槽与模组槽; 基础耗电 15, 每晚只跑一批 (据 MsCampfire.cs:97-132; MsCampfireRules.cs:7)。'
---
