---
item_id: 'agri_scent_meal_cap_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。与另一份粉末同排是 AA,取合并后的较高等级;与油膏同排是 AB 中和,同味相减;与精华同排是 AC 衬托,最弱减 1、最强加 1'
    source: '据 AgriPerfumeRules.cs:107-127,129-200;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是青草 2、烟熏 2。验收单里同时要这两味的有荒行(青草3/木质3/烟熏2)、彩霞·锈迹(青草2/木质4/烟熏3/金属2);青草 2 正好是锈迹的下限,烟熏 2 够荒行与干木的烟熏下限,荒行要的青草 3 还差一级'
    source: '据 AgriPerfumeCatalog.cs:46;AgriPerfumeRules.cs:39,51,61'
  - type: 'perfume'
    text: '它的香气档案与梦帽菇粉末逐项相同,两者在调香机里可以直接互换;但机器按作物分别记进度,梦帽菇的 90 点不能拿来补食用梦帽菇的 100 点'
    source: '据 AgriPerfumeCatalog.cs:44,46;AgriPerfumeProcessor.cs:259,288,294-299'
  - type: 'stack'
    text: '干燥机不出精加工货,粉末香气固定;叠放只认同一物品、同一香气档案与同一精加工状态'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '食用梦帽菇投进干燥机,小/普通/大/巨大分别记 5/10/20/30 点进度,凑满 100 出一份,即时、不耗电;同作物不同规格可混着凑。据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105'
  - source: '作物身份'
    detail: '食用梦帽菇在代码里还是梦帽菇这件物品,只是贴图以 meal_cap 开头,因此被单独认成 meal_cap 这一作物、单独记账,香气却与梦帽菇同源。据 AgriPerfumeItems.cs:278-283;AgriPerfumeCatalog.cs:46-47'
related:
  - 'agri_scent_meal_cap_paste'
  - 'agri_scent_dream_cap_powder'
  - 'agri_scent_dryer'
  - 'agri_perfume_14'
  - 'agri_perfume_24'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。香气与梦帽菇粉末完全一致,差别只在账本和贴图;想要哪种就按哪种投料,不能拿一种顶另一种的进度(据 AgriPerfumeCatalog.cs:44,46)。'
---
