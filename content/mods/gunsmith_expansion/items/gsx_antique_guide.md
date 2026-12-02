---
item_id: 'gsx_antique_guide'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '在格子里激活后打开鉴定手册：共 7 页，基础页先列“左轮手枪”“斗牛犬短管左轮”“打桩机”三型的参考价，后面依次讲制法、状态、系列钢印、换件、改装与套装。'
    source: '据 Appraisal.cs:338-355、AppraisalGuide.cs:23-94、AppraisalGuide.cs:109-129'
  - type: 'learn'
    text: '手册给出的加减项：原厂 0／竞赛合金 +75／走私仿品 −100；状态差 −50、一般 −25、良好 0、极佳 +25；系列 I +50、II +25、III 0，序列号磨掉 −75；换过零件 −50；换击锤扳机 +40、枪管开孔 +60；同套 +100、博物馆套 +150。'
    source: '据 Appraisal.cs:109-150、Appraisal.cs:206-218、Appraisal.cs:322-331、AppraisalGuide.cs:131-178'
  - type: 'limit'
    text: '估价结果不会低于该型号参考价的一半；参考价取自运行时物品单价，第一次读到后缓存。'
    source: '据 Appraisal.cs:286-305、Appraisal.cs:328-331'
  - type: 'limit'
    text: '它不卖也不收：价值 0，维克丝的货板上没有这一项，只在第一次生成古董左轮时自动送一本。'
    source: '据 Appraisal.cs:348、Appraisal.cs:358-371、NightShop.cs:47-160'
sources:
  - source: '首次鉴定古董左轮'
    detail: '鉴定系统第一次生成古董左轮时（CreateRandom），若你还没有这本、且它能放进直接售卖台，就放一本上去并把“已送”记下；之后不再补发。（据 Appraisal.cs:220-230、Appraisal.cs:358-371）'
related:
  - 'gsx_hand_cannon'
  - 'gsx_snub_revolver'
  - 'gsx_gunsmith_guide'
  - 'gsx_gilded_pistol'
notes: '价值 0、DOCUMENT，另挂 IMPORTANT 与 GUIDE_PAPER 标签；图标借用原版 Items/items_misc/manual5，没有自己的贴图（据 Appraisal.cs:340-347）。'
---
