---
item_id: 'agri_crop_handbook'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'read'
    text: '把手册放进槽位或直接使用就翻开纸质书：先目录，再十九种作物各一页，写用途和加工方法；翻到哪页会记在书上，下次打开回到该页'
    source: '据 AgriCropHandbook.cs:87-105,146-178'
  - type: 'contents'
    text: '目录页列电浆草、空气藻、止血藤、倭瓜、铁果、磁流花、酸囊果、碱蓬、黄金穗、旱地荆藤、酒葫芦、塑脂荚、阔叶菜、赤瓤果、厚荚豆、脆节瓜、星髓兰、拟似花、命轮树，共十九种'
    source: '据 AgriCropHandbook.cs:15-35,146-157'
  - type: 'reference'
    text: '书里讲的都是用途：电浆草充能与制还原剂、空气藻净水、止血藤做绷带、铁果冶炼、磁流花吸重金属、酸／碱植物搅液体、酒葫芦酿酒、塑脂荚出打印耗材等；种植条件与基因要另翻《水培手册》'
    source: '据 AgriCropHandbook.cs:37-41,158-165'
  - type: 'cover'
    text: '手册按 2×3 格的书本外形存放；换新版封面时如果周围放不下，会先留着旧封面并在物品说明里提示腾出 2×3 格'
    source: '据 AgriCropHandbook.cs:185,204-242'
sources:
  - source: '博士柜台出售'
    detail: '没有这本手册、且柜台上也没有现成一本时，博士会直接上架一本，价格 80（据 AgriCropHandbook.cs:244-250;ModEntry.cs:55-63）'
  - source: '售价与占格'
    detail: '价格 80、占 2×3 格、属于 DOCUMENT，使用不受耐久限制（据 AgriCropHandbook.cs:77-80）'
related:
  - 'agri_farm_handbook'
  - 'agri_integrated_farm'
  - 'wine_gourd'
  - 'golden_ear'
notes: '书本页索引存在 AGRI_CROP_HANDBOOK_PAGE 标签里，换语言或重开界面都回到上次那页；手册本身价格 80、可反复阅读（据 AgriCropHandbook.cs:21,101-103,172-178）。'
---
