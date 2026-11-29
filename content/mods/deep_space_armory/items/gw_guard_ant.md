---
item_id: 'gw_guard_ant'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '只要拥有就生效：放在背包、左右口袋或雇工背包里都算，店铺吸引力 +100，客人会因此变多；不用双击，也不用摆上展示柜。'
    source: '据 GuardAnt.cs:28-67、GuardAntAttractivenessPatch.cs:6-22'
  - type: 'limit'
    text: '丢不进垃圾桶：原版判断「是否留在垃圾桶里」时对兵蚁强制返回真，手滑选中也删不掉，只能留在库存里。'
    source: '据 TerminalTrashPatch.cs:6-14'
sources:
  - source: '铁血心意礼包'
    detail: '礼包右格 5×4 固定放一只兵蚁，和左格的誓约之证一起送来；礼包由声望 100 后的代理人投递（据 GiftBox.cs:90-99、Suppliers.cs:2352-2369）。'
related:
  - 'gw_gift_ironblood'
  - 'gw_oath_token'
  - 'gw_terminal'
notes: '占 5×4、类型 TOOL、价值 0；吸引力只看「有没有」，多只兵蚁也只加一次 100（据 GuardAnt.cs:10、GuardAnt.cs:13-17、GuardAnt.cs:28-39）。'
---
