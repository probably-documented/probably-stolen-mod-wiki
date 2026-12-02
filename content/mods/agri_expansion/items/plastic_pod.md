---
item_id: 'plastic_pod'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'print'
    text: '收获物带聚塑基因:普通规格每级给 100 点塑脂,3 件凑够 300 点;在纤维加工机选「塑脂成型」,放原料和电池过夜,每 300 点制 1 份 3D 打印耗材,余量保留,基础耗电 10'
    source: '据 AgriNextEffects.cs:77-90;AgriPlasticRules.cs:8-42;AgriPlasticProduction.cs:12-22,24-150;AgriCropHandbook.cs:40'
  - type: 'scent'
    text: '香水线里塑脂荚只能做油膏,没有粉末和精华;普通规格计 10 点,凑够 100 点出一份'
    source: '据 AgriPerfumeCatalog.cs:40;AgriPerfumeManualText.cs:40'
sources:
  - source: '种植收获(据 AgriNextCatalog.cs:225-244,355-364,300-309)'
    detail: '用水培装置种塑脂荚种子,收获时按植株健康度分档;普通株占 1×2 格、系数 1、单价 3'
  - source: '种子来源(据 AgriNextItems.cs:114-124;AgriLootPatch.cs:20-25;AgriEleanorStockRules.cs:10-15)'
    detail: '解锁水培后退休农夫出售该种子;水培掉落表以权重 10 收录;埃诺莉的货单也按访问次数轮换到它'
  - source: '收获返种(据 AgriSeedPropagation.cs:57-66;AgriSeedPropagationRules.cs:21)'
    detail: '非多年生,每次收获固定返 1 颗种子;命中增殖时改返 2 颗'
    probability: '7%'
related:
  - 'plastic_pod_s'
  - 'plastic_pod_l'
  - 'plastic_pod_seed'
  - 'agri_scent_plastic_pod_paste'
  - 'agri_fiber_processor'
  - 'agri_crop_handbook'
notes: '本件为普通规格,系数 1。塑脂荚没有巨大株(据 AgriNextCatalog.cs:239);初始基因聚塑Ⅰ、生长缓慢Ⅰ(据 AgriNextCatalog.cs:242);300 点换 1 份打印耗材,余量留在机器里(据 AgriPlasticRules.cs:15-44)。'
---
