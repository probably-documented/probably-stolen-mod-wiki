---
item_id: 'gsx_masterkey'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进下挂槽：火力 +55、风格 +20、人机工效 −60，可靠性、后坐力控制、精度不变；只适配 LONG_UNDERBARREL_GUNS 里的三把枪——原版“和平使者”冲锋枪（smg）、远瞻（gsx_carbine）和柳叶刀（gsx_lancet），奔牛、堡垒这类长枪也装不上。'
    source: '据 GunsmithExpansion/GunMods.cs:74、GunsmithExpansion/Guns.cs:66-68、Guns.cs:202-209、Guns.cs:263-270'
  - type: 'limit'
    text: '没有附件芯片：Production 的 15 条配件芯片配方里没有它，3D 打印机造不出来；零件箱、收藏家箱的配件表与快递订料表也不含它，唯一正常来路是维克丝军械库的货板。'
    source: '据 Production.cs:46-223、Crates.cs:30-66、VexPhone.cs:322-353、NightShop.cs:78'
  - type: 'sell'
    text: '把未安装的它放上柜台卖给枪械改装爱好者时，改装等级 3 级会触发 20% 的改装爱好者加价。'
    source: '据 GunsmithExpansion/Workshop.cs:155、Workshop.cs:159-173、Workshop.cs:504-528'
  - type: 'process'
    text: '未安装时用螺丝刀拆解回收：按价值 150 的 40% 结算为 60，返 2 个枪械零件（计 50）加 1 块废金属（计 10）。'
    source: '据 GunMods.cs:74、Salvage.cs:31-65、ScrewdriverSalvagePatch.cs:14-23'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 3 的货（引导里标为 III 级），签下合同 III 并具备三级资格才挂板，基准价 210；她的板子只卖不收，买下后跟回店里。（据 NightShop.cs:78、NightShop.cs:510、NightShop.cs:550-615、NightShop.cs:675-686）'
related:
  - 'gsx_taser_module'
  - 'gsx_carbine'
  - 'gsx_lancet'
  - 'gsx_angled_grip'
  - 'gsx_gunsmith_guide'
notes: '价值 150、占 4×1；GUN_MOD 下挂件、无违禁；另登记一份 30% 基础值（火力 17、外形 6、人机工效 −18）；有专属枪身贴图，按握把位绘制（据 GunsmithExpansion/GunMods.cs:74、GunMods.cs:110-111、GunMods.cs:128-131、Overlays.cs:72-77）。'
---
