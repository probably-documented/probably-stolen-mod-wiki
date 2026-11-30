---
item_id: 'gsx_corpo_data'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '拖到任意已拥有的武器上：芯片消失，枪拿到 GSX_FRIES_DISK 标签并记住原来的违禁或管制等级，随后被抬到违禁 3 级；装进“炸鸡”本体时她会重新上线。'
    source: '据 FriesSoul.cs:80-91、FriesSoul.cs:115-144'
  - type: 'use'
    text: '装进不同枪她会说不同的话：左轮、霰弹、冲锋枪、步枪、手枪、近战、电击各有台词，装回“炸鸡”是回家。'
    source: '据 FriesSoul.cs:15、FriesSoul.cs:207-214、FriesSoul.cs:216-257'
  - type: 'use'
    text: '用螺丝刀对装着她的枪使用可以取出：芯片重新落到店里或货架上，枪恢复成装之前的违禁等级和管制状态。'
    source: '据 FriesSoul.cs:93-113、FriesSoul.cs:146-178、FriesStory.cs:854-874'
  - type: 'limit'
    text: '一把枪只能装一张；芯片本身违禁 3 级，被搜查没收就没了。'
    source: '据 FriesSoul.cs:65-78、FriesSoul.cs:115-122、FriesStory.cs:881-892'
sources:
  - source: 'FR1-ES 剧情'
    detail: '剧情里拒绝把 FR1-ES 交给回收队，队伍空手离开后她会把这张存档盘吐出来。（据 FriesStory.cs:815-852）'
  - source: '螺丝刀取出'
    detail: '之后用螺丝刀从枪里取出时也是同一张盘；店里没地方放就留在枪里。（据 FriesSoul.cs:146-178、FriesStory.cs:854-874）'
related:
  - 'gsx_fries'
  - 'gsx_hand_cannon'
  - 'gsx_carbine'
  - 'gsx_compact_smg'
notes: '价值 140、占 2×1，违禁 3 级；没有品类标签，带轻小物品音效（据 FriesStory.cs:881-892、FriesSoul.cs:73-76）。'
---
