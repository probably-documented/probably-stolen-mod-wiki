---
item_id: 'gsx_poster_vex'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '在店里激活（双击）它：贴到墙上，换下原来那张海报，原海报回到手中；墙的状态存进 mod data 的 vex_poster_up，读档后墙上仍是这张。'
    source: '据 VexPoster.cs:237-265、VexPoster.cs:69'
  - type: 'limit'
    text: '墙上已经是它，或你手里已经有一张时，她不再上架这张；另外墙上海报被别的 mod 换掉（贴图不是原版）时也贴不上，只会留在手里。'
    source: '据 VexPoster.cs:166-173、VexPoster.cs:209-235、VexPoster.cs:529-540'
  - type: 'sell'
    text: '她按 35 标价，比 25 的物品价值高 10；她的板子只卖不收，买下后会跟回店里。'
    source: '据 NightShop.cs:150、NightShop.cs:550-609、VexPoster.cs:36-38'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，标价 35，不需要合同；把它贴上墙之后货板上就不再出现第二张。（据 NightShop.cs:150、NightShop.cs:585）'
  - source: '老存档补发'
    detail: '1.1.x 的存档里已经认识维克丝、却没有这张海报时，第一次读档会直接补发一张。（据 VexPoster.cs:93-113）'
related:
  - 'gsx_poster_nutrifruit'
  - 'gsx_vex_card'
  - 'gsx_gunsmith_guide'
notes: '价值 25、占 3×3；DOCUMENT，另挂 IMPORTANT 标签（据 VexPoster.cs:195-199）。贴图 Recipes/vex_poster.png 必须和游戏海报同尺寸（代码按 960×540 找原版），尺寸不对就整张生成失败、墙上仍是营养果海报（据 VexPoster.cs:769-810）。'
---
