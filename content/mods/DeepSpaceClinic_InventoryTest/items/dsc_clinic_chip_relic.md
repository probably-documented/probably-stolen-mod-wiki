---
item_id: 'dsc_clinic_chip_relic'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '植入条件最严的一枚：先听完荒坂的 Relic 项目介绍，手术前还要单独向该病人说明风险并取得实验同意，实验暂停期间不能植入；术区必须是后颈／枕骨，等级要和病人需求一致，完成后芯片消耗。成功且未出现 AI 人格覆盖时，神经负荷压到不超过 20。'
    source: '据 TestMod.cs:18359-18377、2884-2912、2928-2936、1758-1761、12054-12060'
  - type: 'order'
    text: '也可以直接买：完成义体金刚项目后，手机联系「荒坂项目代表」，10000 信用点一枚，每次成交后 3 天才能再拿货；要先把库存腾出 2×2 空位，钱才扣。'
    source: '据 TestMod.cs:11889-11951、BrainChipAcquisition.cs:13-17'
  - type: 'story'
    text: '植入成功后这例病人进入 Relic 复诊链：先缓解、再进入碎片化、最后可能被 AI 覆盖，碎片化阶段每两天复诊一次；每成功植入一例按 21000 结算，自己破解出来的 Relic 也算数。'
    source: '据 TestMod.cs:1758-1761、RelicCase.cs:35-58、ClinicPricing.cs:109-117'
  - type: 'limit'
    text: '从破解器里掷出来的概率只有 5%，而且必须医疗声望 200 以上并已解锁 Relic 剧情；声望不够时这个档位根本不参与抽签。'
    source: '据 BrainChipAcquisition.cs:19-34、36-53'
sources:
  - source: '荒坂项目代表（电话）'
    detail: '完成义体金刚项目后对方会上门介绍 Relic 项目，听完解锁；此后用手机购买，10000 C 一枚，冷却 3 天，库存满时交易作废且不扣钱。(据 TestMod.cs:1754-1771、1775-1791、11889-11951)'
  - source: '芯片破解器'
    detail: '医疗声望 200 以上且已解锁 Relic 剧情时，加密原胚有 5% 掷出 Relic 原型芯片；它是四档里唯一会走这条低概率路径的。(据 BrainChipAcquisition.cs:19-34)'
related:
  - 'dsc_clinic_chip_military'
  - 'dsc_clinic_chip_coprocessor'
  - 'dsc_clinic_chip_decoder'
  - 'dsc_clinic_mold_brain'
  - 'dsc_clinic_titan_full'
notes: '占 2×2；破解得到的标价 10050 C（成本 2000 加 50），买来的加工成本记 10000；成色固定「未知规格级」、纯度 100%；Relic 手术固定收费 21000（据 TestMod.cs:2621-2633、11940-11944、ClinicPricing.cs:109-117、BrainChipAcquisition.cs:15）。'
---
