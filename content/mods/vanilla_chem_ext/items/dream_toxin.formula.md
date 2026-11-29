---
item_id: 'dream_toxin.formula'
mod: 'vanilla_chem_ext'
usage:
  - type: 'learn'
    text: '按六步写全梦魔菌毒素:分别制取梦帽菇萃取液与梦魇帽菇萃取液,1:1 混合后让酸占容器内液体总量的 0.5%-5%,放进 2-8°C 冷藏区等反应;之后可加热到 100°C 以上烧掉多余萃取液,加等量碱中和并过滤残渣,再进蒸发器过夜蒸干。'
    source: '据 zh.csv:6-11(formula_step_1..6);Notes.cs:3-10'
  - type: 'craft'
    text: '最后一步是封装:待水和酒精全部蒸发后,容器里要有 5000 微升(5 毫升)干燥的梦魔菌毒素,放进化学制剂成型机选「梦魔菌毒素注射剂」配方;该配方要求必须干燥。'
    source: '据 zh.csv:11;ToxinProduct.cs:47-56'
  - type: 'limit'
    text: '独立物品形态不进入正常流通:只在调试菜单的「Spawn formula note」和展示台出现;正文与《进阶化学手册》的同名章节共用 formula_step_* 这组键,正常玩法读手册即可。'
    source: '据 DebugKit.cs:31-34;ShowcaseKit.cs:408-421;GuideBook.cs:443-447'
sources:
  - source: '进阶化学手册'
    detail: '手册正文收录同一篇步骤,共用 formula_step_* 键;手册价 200,化学家开局直接送一本,没有手册时卡特尔小贩每次来店都先摆一本(据 GuideBook.cs:443-447,2266-2302;DreamToxinMod.cs:176;CartelVendor.cs:112-113)'
  - source: '调试菜单'
    detail: '调试菜单的「Spawn formula note」直接把这张笔记放进玩家物品栏,游戏里没有商店出售(据 DebugKit.cs:31-34)'
related:
  - 'dream_toxin.injector'
  - 'vce.advanced_chem_guide'
  - 'vce_hplc'
notes: '价格 400,DOCUMENT 品类,克隆原版 handnote 版式;正文由本地化键逐行拼接,显示时去掉 [[section:]] 等排版标记。(据 HandNote.cs:15,17-26,36-38)'
---
