---
item_id: 'nc.pu_ampoule'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '化学制剂成型机的「钚安瓿」配方:容器内液体至少 100 微升,活性成分是钚,不要求干燥;额外要求钚占容器液体总量的 90% 以上。一份产出 0.1 毫升,直接封成一支安瓿。'
    source: '据 Ampoule.cs:7,96-110;AmpouleRecipePatch.cs:8-14'
  - type: 'use'
    text: '对任意饮料(饮品类型)或状态为 2 的葡萄酒容器使用,安瓿被消耗,饮料价值 +50、挂上核子饮料标记并改名为「核子饮料」。同一瓶只能加一次。'
    source: '据 Ampoule.cs:13,78-94'
  - type: 'use'
    text: '对钚化学电池使用可为电池加料:每支让电池每晚多自充 2(电池容量 200),最多叠 10 支、合计每晚自充 20;每支同时把电池基础价抬高 40。'
    source: '据 PuBattery.cs:9-13,108-135,150-172;zh.csv:96(ampoule_desc)'
  - type: 'limit'
    text: '三级违禁品:放在店里会被当作违禁物,出售要承担相应风险。'
    source: '据 Ampoule.cs:26-27'
sources:
  - source: '核废料后处理'
    detail: '从打开的核废料里溶出钚、倒出钚萃取物并加热除去水分后,把容器放进化学制剂成型机选「钚安瓿」输出;后处理笔记第 8 步写的就是这一步。(据 nc.reprocessing_notes 正文 zh.csv:118;Barrel.cs:160-188)'
  - source: '调试菜单'
    detail: '核废料工具里的「Nuclear: plutonium ampoule」直接给一支,正常玩法要靠自己后处理。(据 NuclearWaste.cs:16;NcDebugKit.cs:25-28)'
related:
  - 'nc.opened_waste'
  - 'vce_pu_battery'
  - 'nc.reprocessing_notes'
  - 'ia.blended_wine'
notes: '价格 40,MEDICAL 品类,占地 1x1,三级违禁品;单支剂量 0.1 毫升。给电池加料时按每支 40 计入电池基础价。(据 Ampoule.cs:7-13,25;PuBattery.cs:11,150-156)'
---
