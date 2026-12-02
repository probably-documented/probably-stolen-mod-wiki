---
item_id: 'nc.reprocessing_notes'
mod: 'vanilla_chem_ext'
usage:
  - type: 'learn'
    text: '第 1-2 步:用撬棍撬开核废料桶;向桶里注入约 500 毫升浓酸,酸纯度要在 98% 以上,并让酸占到桶内非放射性液体的 98% 以上,等反应完全。'
    source: '据 zh.csv:111-112(nc_notes_1, nc_notes_2);Barrel.cs:160-180'
  - type: 'learn'
    text: '第 3-5 步:注入约 20 毫升还原剂调整价态;按裂变产物约 2 倍的体积注入乙酸乙酯(约 100 毫升);再把桶里液体倒进干净容器,只有钚萃取物和易挥发液体过得去,酸与杂质留在原桶。'
    source: '据 zh.csv:113-115(nc_notes_3..nc_notes_5);Barrel.cs:84-91,127-138'
  - type: 'learn'
    text: '第 6-7 步:把倒出的容器放上加热板,加热到 100°C 以上除去水分、有机质和酒精;倒干桶内液体后衰变热会让桶温升到 300°C 以上,此时注入 50 毫升水玻璃,裂变产物熔进玻璃并自动封存。'
    source: '据 zh.csv:116-117(nc_notes_6, nc_notes_7);Barrel.cs:140-158,190-227'
  - type: 'learn'
    text: '第 8 步:含纯钚溶液的容器放进化学制剂成型机选「钚安瓿」输出。篇末警告:别和处理到一半的废料同处过夜,否则会患上只能用免疫宁治愈的辐射病。'
    source: '据 zh.csv:118-119(nc_notes_8, nc_notes_9);Ampoule.cs:96-110;Radiation.cs:27-45'
sources:
  - source: '进阶化学手册'
    detail: '手册的「核废料后处理笔记」一章收录这篇正文,共用 nc_notes_* 键;手册价 200,化学家开局自带。(据 GuideBook.cs:443-447;GuideBook.cs:2304-2322)'
  - source: '展示台'
    detail: '独立笔记物品只在展示台出现,正常玩法不流通;手册里有同样的章节。(据 ShowcaseKit.cs:408-421)'
related:
  - 'nc.opened_waste'
  - 'nc.vitrified_waste'
  - 'nc.pu_ampoule'
  - 'vce.advanced_chem_guide'
notes: '价格 400,DOCUMENT 品类;克隆原版 handnote,正文与手册同名章节共用 nc_notes_* 键。按正文流程走完一轮约需 500 毫升浓酸、20 毫升还原剂、100 毫升乙酸乙酯和 50 毫升水玻璃。(据 HandNote.cs:15,36-38;Notes.cs:47-54)'
---
