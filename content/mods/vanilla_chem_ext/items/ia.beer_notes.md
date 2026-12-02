---
item_id: 'ia.beer_notes'
mod: 'vanilla_chem_ext'
usage:
  - type: 'learn'
    text: '五页讲完啤酒:600-750 克营养果搅成糊,按《勾兑酒酿造笔记》第 2-3 步水解与中和,先兑水到 1200 毫升,加一包酵母发酵两晚,再兑水到 2000 毫升;加基础水得普通啤酒,加优质水或纯水才有望上等。'
    source: '据 zh.csv:145,148-151(beer_1、beer_4..7);Notes.cs:56-63'
  - type: 'craft'
    text: '封装那页给出成型条件:液体必须高于 2000 毫升且含酒精,进成型机选「桶装啤酒」;成型机输出桶时不会混入杂质,不需要额外的化学设备模组。'
    source: '据 zh.csv:148-149;Beer.cs:461-475;BeerNoFinisherImpurityPatch.cs:4-9'
  - type: 'limit'
    text: '另外记了倒酒与保质期:常温桶倒 1 罐、每桶最多 6 罐;冷藏到 2-8°C 倒 1 杯、每桶最多 4 杯;扎啤只有当天有效,过夜跑气后按罐装啤酒价卖;冰箱要扩容两次才放得下桶。'
    source: '据 zh.csv:150-151;Beer.cs:346-428'
sources:
  - source: '进阶化学手册'
    detail: '手册正文收录同一篇步骤,共用 beer_* 键;手册价 200,化学家开局直接送一本,没有手册时卡特尔小贩每次来店都先摆一本(据 GuideBook.cs:443-447,2266-2302;DreamToxinMod.cs:176;CartelVendor.cs:112-113)'
  - source: '展示台 / 调试'
    detail: '独立笔记物品只在展示台和调试入口出现,正常玩法不流通;读手册即可看到同样的正文(据 ShowcaseKit.cs:408-421)'
related:
  - 'ia.beer_keg'
  - 'ia.beer_quality_notes'
  - 'ia.wine_making_notes'
  - 'vce.advanced_chem_guide'
notes: '价格 400,DOCUMENT 品类,克隆原版 handnote;独立物品显示时由 GuideBook.StripLayoutMarkup 去掉 [[section:]]、[[image:]] 等排版标记,只有手册会解释它们。(据 HandNote.cs:15,17-26,36-38;README.md:276)'
---
