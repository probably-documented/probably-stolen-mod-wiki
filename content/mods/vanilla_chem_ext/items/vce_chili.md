---
item_id: 'vce_chili'
mod: 'vanilla_chem_ext'
usage:
  - type: 'process'
    text: '把液体容器接到搅拌机上,放入若干空心灯搅碎,果肉里注入的辣椒素会溶进容器,得到辣椒素液。'
    source: '据 zh.csv:271(失能剂笔记第 1 步);Lantern.cs:202-219,312'
  - type: 'craft'
    text: '把含辣椒素的容器放上加热板,补入相当于辣椒素 4 倍体积的酒精,加热到 50°C 以上,辣椒素按每份消耗 0.1 份酒精的速率转成辣酯;酒精不足 4 倍时按 (4 − 酒精/辣椒素)/4 的比例留下物理污染物,超过 78°C 酒精开始沸腾损耗,最好保持在 50-78°C。'
    source: '据 zh.csv:272(Lantern: 第 2 步);Lantern.cs:70-78,413-451'
  - type: 'sell'
    text: '按果实大小分三档标价:小空心灯 3、普通 5、大空心灯 7;大小也决定收获时注入的辣椒素量,按 0.5 毫升 × 产量性状等级倍率 × 大小/100 计算。'
    source: '据 Lantern.cs:58-62,217,337-358'
sources:
  - source: '空心灯植株'
    detail: '用空心灯种子种出的果实,一次收获 8 个,按植株健康度分成小、普通、大三档,同时返还 1-2 颗种子;产量性状等级越高,每颗注入的辣椒素越多。(据 zh.csv:198-205;Lantern.cs:28-30,217,225-257)'
related:
  - 'vce_chili_seed'
  - 'vce_incapacitant_vial'
  - 'vce.lantern_notes'
  - 'vce.advanced_chem_guide'
notes: '价格 5(小 3、大 7),占 1×2;CHEMICAL_SUPPLIES,创建时补上 CHEM_ITEM_TAG 并继承种子基因;已经无法当调味料,只能用作物料。(据 Lantern.cs:58-62,298-321,355-358)'
---
