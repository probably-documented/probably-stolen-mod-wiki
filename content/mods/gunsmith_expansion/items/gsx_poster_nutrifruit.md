---
item_id: 'gsx_poster_nutrifruit'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '在店里激活（双击）它：墙上换回这张营养果旧海报，墙上的维克丝海报同时回到手中；一张换一张，两张都留着。'
    source: '据 VexPoster.cs:200-265'
  - type: 'limit'
    text: '只能在店里用：激活前提是这件归你、且当前不在店外，店外点不开；墙上已经是营养果海报时也不发生交换。'
    source: '据 VexPoster.cs:200-235'
sources:
  - source: '与维克丝海报交换'
    detail: '把维克丝海报贴到墙上时，这张会连原来的格子一起回到手里；原位置放不下就落进店里。（据 VexPoster.cs:237-282）'
related:
  - 'gsx_poster_vex'
  - 'gsx_vex_card'
  - 'gsx_gunsmith_guide'
notes: '价值 0、占 3×3；DOCUMENT，另挂 IMPORTANT 标签，纸页音效（据 VexPoster.cs:195-199）。图标没有打包成图：运行时从游戏原版海报（代码按 960×540 找）缩成 48×48 生成，取不到就先用「契约」图标，下次读档再修（据 VexPoster.cs:284-352、VexPoster.cs:115-154）。'
---
