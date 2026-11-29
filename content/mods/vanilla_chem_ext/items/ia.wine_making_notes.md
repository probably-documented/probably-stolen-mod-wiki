---
item_id: 'ia.wine_making_notes'
mod: 'vanilla_chem_ext'
usage:
  - type: 'learn'
    text: '前半篇是工业酒精:营养果搅成糊,加占溶液 0.5%-1% 的酸并加热到 90°C 以上水解成糖,加碱中和到酸碱总量低于 1%、冷却到 45°C 以下,20-35°C 过夜发酵(普通酵母在酒精 12%、超级酵母在 18% 时停),再把容器放进冷冻区冻掉水,使非水成分占到约 25%,需要更高浓度时用蒸发器精馏。'
    source: '据 zh.csv:65-70(making_alcohol..making_alcohol_5);Notes.cs:25-36'
  - type: 'learn'
    text: '后半篇是勾兑:把能产出植物质的原料(可食用梦帽菇、梦帽菇或梦魇帽菇)接上搅拌机搅出植物质,加热到 100°C 以上蒸干、再 150°C 以上干馏出乙酸;乙酸加等体积酒精和占总量 1% 的酸,60-75°C 酯化成乙酸乙酯,中和、过滤后按酒精占 20%-25%、每 1000 毫升加 1-2 毫升乙酸乙酯、杂质不超过 1% 勾兑。'
    source: '据 zh.csv:51-55(making_1..making_5);BlendedWine.cs:16-35'
  - type: 'craft'
    text: '最后一步给出成型条件:勾兑酒进化学制剂成型机选「勾兑葡萄酒」配方,每瓶 750 毫升,必须含酒精;勾兑酒不能陈酿,瓶上会如实标为勾兑。'
    source: '据 zh.csv:55;BlendedWine.cs:66-80;BlendedWineAgingPatch.cs:4-9'
  - type: 'limit'
    text: '页脚是警告:甲醇超过液体总量的 0.1% 会危害公共安全;发酵产生的甲醇要在 65-75°C 先蒸掉,再走后面的浓缩与勾兑。'
    source: '据 zh.csv:56,69;BlendedWine.cs:34,136-145'
sources:
  - source: '进阶化学手册'
    detail: '手册正文收录同一篇步骤,共用 making_* 键;手册价 200,化学家开局自带一本,没有手册时卡特尔小贩每次来店都先摆一本(据 GuideBook.cs:443-447,2266-2302;DreamToxinMod.cs:176;CartelVendor.cs:112-113)'
  - source: '调试菜单 / 展示台'
    detail: '独立笔记物品只在调试菜单的「Spawn notes」和展示台出现,正常玩法不流通;读手册即可看到同样的正文(据 IaDebugKit.cs:91-95;ShowcaseKit.cs:408-421)'
related:
  - 'ia.blended_wine'
  - 'ia.wine_selling_notes'
  - 'ia.beer_notes'
  - 'vce.advanced_chem_guide'
notes: '价格 400,DOCUMENT 品类,克隆原版 handnote;独立物品显示时去掉排版标记,正文与手册同名章节共用 making_* 键。(据 HandNote.cs:15,17-26,36-38;README.md:276)'
---
