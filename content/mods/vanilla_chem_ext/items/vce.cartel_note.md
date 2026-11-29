---
item_id: 'vce.cartel_note'
mod: 'vanilla_chem_ext'
usage:
  - type: 'story'
    text: '卡特尔网络盯上你的店之后(非化学家开局、还没入伙、也没拒绝过),卖出的违禁医疗品和麻醉品累计满 500 信用点,次日醒来柜台上会多出这只信封,同时弹出「柜台上多了一只信封。」;同一档存档只送一次。'
    source: '据 CartelNetwork.cs:157-168,270-282,296-306;zh.csv:290(cartel_note_found)'
  - type: 'use'
    text: '在货架或物品栏里激活即可拆阅,打开的是单页纸本书,内容直接画在背景图上,没有额外文字页;需要能阅读。带 IMPORTANT_TAG,属于不可忽略的重要文件。'
    source: '据 CartelNote.cs:23-45,60-65'
  - type: 'limit'
    text: '客人一律拒收这只信封,也没有基础价:没法当商品卖出去。收到后信封优先进里/外柜台,放不下才进主物品栏。'
    source: '据 CartelNoteRefusalPatch.cs:4-12;CartelNote.cs:59,75-89'
sources:
  - source: '卡特尔网络'
    detail: '加入前的观察期内,违禁医疗品与麻醉品的销售额被记账;满 500 后次日送来这只「我们看着你」的信封,之后满 1000 会有卡特尔联系人上门。(据 CartelNetwork.cs:157-168,184-220,270-306)'
  - source: '调试菜单'
    detail: '调试菜单的「Cartel Network: "we see" note」直接塞一只,用来提前看信。(据 CartelNetwork.cs:47-51)'
related:
  - 'vce_cartel_pack_acid'
  - 'vce_cartel_pack_reducing_agent'
  - 'vce.crackine_notes'
  - 'vce.advanced_chem_guide'
notes: '价格 0,DOCUMENT 品类,占地 2x2;带 IMPORTANT_TAG;纸本书 314x402,背景图按语言取 vce_cartel_note_zh。(据 CartelNote.cs:10-12,30-38,56-59;zh.csv:287-289)'
---
