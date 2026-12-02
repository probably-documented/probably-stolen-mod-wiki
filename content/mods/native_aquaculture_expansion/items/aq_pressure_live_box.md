---
item_id: 'aq_pressure_live_box'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '深海出海的两件必备装备之一：重型深海钓竿加它，且鱼箱里要有能容纳捕获物的连续空位，夜间地图才开深海钓点；浅水也能用'
    source: '据 FishingRules.cs:19-31;AquacultureHandbook.cs:216'
  - type: 'process'
    text: '箱内 8×4 格，比普通箱多两列，可暂存活鱼、鱼尸与打捞物，不能放容器；同样不能当养殖缸长期养鱼'
    source: '据 ExtensionItemDirectory.cs:136-156'
  - type: 'limit'
    text: '过夜掉血按最大健康 5% 算，深海鱼也是 5%，而普通箱装深海鱼是 20%；海贝和海螺新鲜度只 -1，是两件运输箱里较轻的一档'
    source: '据 DailyTransport.cs:76-112,59-70'
sources:
  - source: '水产供货商高级批次'
    detail: '只有解锁水产养殖 II 后供货商才会带高级批次，它和高压深水养殖舱、重型深海钓竿同批；供货商第 1、4、7……天来访，高级批次约每 9 天轮到一次（第 7、16、25……天）；据 AquacultureSupplier.cs:29,40,57-67'
    probability: '每次来访 1 件'
related:
  - 'aq_deep_rod'
  - 'aq_live_box'
  - 'aq_pressure_sturgeon'
  - 'aq_pressure_chamber'
notes: '价格 260，占 4×3 格；比普通箱多带 AQ_ADVANCED_BOX_TAG，运输结算按这个标记走 5% 的掉血档，但没有养殖与繁殖能力（据 ExtensionItemDirectory.cs:141-153;ItemFootprints.cs:24-27;DailyTransport.cs:94）。'
---
