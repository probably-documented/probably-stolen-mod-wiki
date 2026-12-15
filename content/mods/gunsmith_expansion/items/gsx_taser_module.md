---
item_id: 'gsx_taser_module'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进下挂槽：风格 +15、人机工效 −15，火力、可靠性、后坐力控制、精度不变；只适配 LONG_UNDERBARREL_GUNS 里的三把枪——原版“和平使者”冲锋枪（smg）、远瞻（gsx_carbine）和柳叶刀（gsx_lancet），与 masterkey 共用同一份枪型名单。'
    source: '据 GunsmithExpansion/GunMods.cs:75、GunsmithExpansion/Guns.cs:66-68、Guns.cs:202-209、Guns.cs:263-270'
  - type: 'limit'
    text: '没有附件芯片，3D 打印机造不出来；零件箱、收藏家箱的配件表与快递订料表都不含它，只能从维克丝军械库买。'
    source: '据 Production.cs:46-223、Crates.cs:30-66、VexPhone.cs:322-353、NightShop.cs:79'
  - type: 'sell'
    text: '把未安装的它放上柜台卖给枪械改装爱好者时，改装等级 2 级会触发 15% 的改装爱好者加价。'
    source: '据 GunsmithExpansion/Workshop.cs:155、Workshop.cs:159-173、Workshop.cs:504-528'
  - type: 'process'
    text: '未安装时用螺丝刀拆解回收：按价值 80 的 40% 结算为 32，只够返 1 个枪械零件（计 25），剩下的 7 点不够 10 点，不出废金属。'
    source: '据 GunMods.cs:75、Salvage.cs:31-65、ScrewdriverSalvagePatch.cs:14-23'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 2 的货（引导里标为 II 级），签下合同 II 并具备二级资格才挂板，基准价 110；她的板子只卖不收，买下后跟回店里。（据 NightShop.cs:79、NightShop.cs:510、NightShop.cs:550-615、NightShop.cs:675-686）'
related:
  - 'gsx_masterkey'
  - 'gsx_carbine'
  - 'gsx_lancet'
  - 'gsx_pulse_pistol'
  - 'gsx_gunsmith_guide'
notes: '价值 80、占 3×1；GUN_MOD 下挂件、无违禁；另登记一份 30% 基础值（风格 5、人机工效 −5）；有专属枪身贴图，按握把位绘制（据 GunsmithExpansion/GunMods.cs:75、GunMods.cs:110-111、GunMods.cs:128-131、Overlays.cs:84-89）。'
---
