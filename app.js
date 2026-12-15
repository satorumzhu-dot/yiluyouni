(() => {
  const views = [...document.querySelectorAll('[data-view]')];
  const home = document.getElementById('home');
  const menu = document.querySelector('.site-menu');
  if (!home) return;
  function showView(moveFocus = false) {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ''; }
    if (id === 'main') return;
    const target = id ? document.getElementById(id) : null;
    const active = target?.closest('[data-view]') || home;
    for (const view of views) view.hidden = view !== active;
    const route = active.dataset.module || 'home';
    const heading = active.querySelector('h1, h2');
    document.title = route === 'home' ? '一路邮你｜西邮新生导航' : active.querySelector('[aria-current="page"]').textContent + '｜一路邮你';
    for (const item of menu.querySelectorAll('a')) {
      if (item.getAttribute('href') === '#' + route) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    }
    menu.open = false;
    const nested = target && target !== active && target.id !== route && active.contains(target);
    if (moveFocus || nested) requestAnimationFrame(() => {
      if (active.hidden) return;
      const focusTarget = nested ? (target.querySelector('h2, h3') || target) : heading;
      if (moveFocus && focusTarget) {
        focusTarget.setAttribute('tabindex','-1');
        focusTarget.focus({preventScroll:true});
      }
      if (nested) target.scrollIntoView({behavior:'instant'});
      else window.scrollTo({top:0,behavior:'instant'});
    });
  }
  for (const a of menu.querySelectorAll('a')) a.addEventListener('click',() => { menu.open = false; });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  window.addEventListener('hashchange', () => showView(true));
  if (location.hash === '#main') history.replaceState(null, '', '#home');
  showView();
})();
'use strict';
const J='https://jyc.xupt.edu.cn/', R=J+'gzzd/jwgl.htm', C='https://cet.neea.edu.cn/', Y='https://youth.xupt.edu.cn/xszz/stglzx.htm', X='https://www.xupt.edu.cn/', I='https://52xy.xupt.edu.cn/info/1113/1756.htm';
const M='https://www.moe.gov.cn/jyb_xxgk/xxgk/zhengce/guizhang/202112/t20211206_585064.html', L='https://libweb.xupt.edu.cn/', DB=L+'zy1/sjkzl.htm', LOAN='https://www.moe.gov.cn/jyb_xxgk/moe_1777/moe_1779/202411/t20241104_1160686.html', MOE='https://www.moe.gov.cn/jyb_xxgk/xxgk/zhengce/index_1.html', JOB='https://www.ncss.cn/', CHSI='https://www.chsi.com.cn/', AID='https://52xy.xupt.edu.cn/';
const entries=[
 ['国家政策','西邮奖学金多少钱？按绩点还是综测？','等级奖一等奖1500元、二等奖1000元、三等奖500元，按上学年综测排名并看基本条件。国奖和励志奖在西邮要同时看学习排名和综测排名。','国奖 励志 奖学金 校级 校长 助学金 10000 6000 1500 1000 500 综测 排名 申请',[['站内奖学金金额与申请指南','#scholarships'],['西邮 2026 奖助公开细则','https://52xy.xupt.edu.cn/info/1119/1806.htm']],'西邮规则'],
 ['学业教务','综测是什么？参加活动会加绩点吗？','综测是学年综合评价。符合本院认定规则的活动可能计入综测，但不会直接加课程绩点。学分另按培养方案和学分认定办法核算。','综测 综合测评 学分 绩点 奖学金 活动 加分',[['看站内完整对照与试算','#scores'],['西邮奖学金实施办法','https://52xy.xupt.edu.cn/info/1132/1363.htm']],'西邮规则'],
 ['学业教务','西邮实验班招多少人、考什么？','2026 级开设通信、集成电路、计算机三个方向，每班计划 35 人，合计 105 人。笔试考数学和英语，笔试 60%、面试 40%。2026 级已结束，不等于下届规则。','实验班 拔尖 产教融合 101 西邮 新生 选拔 数学 英语 招生 名额',[['站内实验班数据','#lab-classes'],['西邮教务处选拔通知','https://jyc.xupt.edu.cn/info/1195/3701.htm']],'西邮规则'],
 ['学习方法','高数网课太长，跟不上怎么办？','先把老师最近一节的标题和作业对上。用两题判断是概念、选方法还是运算出了问题，只回看对应片段。留一道同类题第二天闭卷重做；做得出比“听完了”更能说明进度。','高数 数学 网课 学习 诊断 听课 复习',[], '通用常识'],
 ['学习方法','四级背词总忘，怎么安排？','每天给旧词一点回忆时间：盖住释义先说出意思，再核对，混淆的词记在例句里。第一周可以每天做 10 分钟，周末用一小段真题阅读看看能不能认出词，不只统计背过多少。','英语 四级 背词 单词 复习 阅读',[], '通用常识'],
 ['学习方法','笔记抄了很多，复习用不上怎么办？','每节课记三个东西：今天解决了什么问题、一道例题的关键转折、一个你还没搞懂的地方。下次复习先遮住笔记试着复述，再补缺口。','笔记 复习 记忆 回顾 学习方法',[], '通用常识'],
 ['学习方法','专业方向太多，怎么选第一个探索目标？','不用立刻决定职业。先看培养方案的核心课，再选一个两周内能试出来的方向，也选一个对照方向。比如电子信息新生可以做一个简单传感器仿真，再做一个小 Python 数据处理练习，记下自己更愿意继续钻哪一步。','专业方向 电子信息 编程 嵌入式 实验室 Python 路线',[], '通用常识'],
 ['学习方法','期末复习先补哪门课？','先列考试日期、当前最没把握的章节和最近一次失分题。最近考试优先；同一门课里先补会影响多类题的基础，再处理零散难题。每天结束前留十分钟闭卷自测。','期末 考试 复习 时间安排 优先级',[], '通用常识'],
 ['考试证书','第一次报四级，从哪儿开始？','先在西邮教务处找当期通知，确认本校资格和报名窗口。再按通知进入报名系统。别把外校的报名日期当成自己的。','四六级 CET 英语 报名 四级 六级 资格',[['西邮教务处',J],['中国教育考试网 CET',C]],'西邮规则'],
 ['考试证书','准考证和成绩在哪查？','先打开中国教育考试网的 CET 入口，按当期通知找到准考证打印或成绩查询。是否能打印、什么时候能查，以当期安排为准。','四级 六级 成绩 考试 准考证',[['CET 官方入口',C]],'全国入口'],
 ['学业教务','学分和绩点有啥区别？','学分可以理解成课程在培养方案里的学习份量；绩点反映课程成绩水平。想知道毕业要修多少学分，找本专业培养方案；想知道绩点怎么算，找本校当前适用的学籍管理办法。','GPA 学分 绩点 毕业 培养方案',[['西邮教务管理规定',R]],'西邮规则'],
 ['学业教务','补考、重修、缓考怎么区分？','补考一般是课程未通过后按规定补一次考核，重修是重新修读课程，缓考是符合条件时申请推迟考试。具体资格、办理方式和期限，查教务通知或问学院教务，不要默认可以事后补办。','挂科 补考 重修 缓考 课程',[['西邮教务管理规定',R],['西邮教务处',J]],'西邮规则'],
 ['社团组织','社团和学生组织该怎么选？','先从你想获得的体验出发：兴趣练习、项目实践还是组织活动。加入前问清每周花多少时间、新成员做什么、有无费用及退出方式，再决定是否报名。','学生会 社团 组织 招新 时间 费用',[['西邮团委 · 社团管理中心',Y]],'西邮规则'],
 ['社团组织','社团招新信息从哪里核对？','先看校团委、学院或社团的正式通知，再核对招新对象、时间和联系方式。遇到收费、收集个人信息的表单，先核对发布方，不把敏感信息填进来路不明的表格。','社团 报名 招新 校团委',[['西邮团委 · 社团管理中心',Y]],'西邮规则'],
 ['竞赛实践','第一次参赛，去哪找比赛？','从学校、教务处和学院官网的通知公告找起。点开原文后先看参赛资格、队伍人数、提交物、报名入口和时间。先收藏一场你做得到的小赛，不用一上来追求大比赛。','比赛 学科竞赛 校赛 通知 竞赛 报名',[['西邮教务处',J],['西安邮电大学官网',X]],'西邮规则'],
 ['竞赛实践','大一能不能报？一定要组队吗？','不能按别的比赛经验猜。打开你想报的那一场公告，找“参赛对象”和“组队要求”，确认年级、专业、人数和指导老师条件。找不到时以主办单位答复为准。','组队 大一 年级 参赛资格 校赛 导师 竞赛',[['西安邮电大学官网',X]],'通用常识'],
 ['校园生活','官方学生手册和入学教育去哪找？','先从学校学工部门、学院或辅导员提供的入口获取学生手册。这个站是查询导航，不替代官方手册。报名和手续类信息，最好回到原文再确认一遍。','入学 新生 学生手册 宣讲 辅导员',[['西邮学工部 · 入学教育',I]],'西邮规则'],
 ['学术科研','第一次找论文，从哪里搜？','先把题目拆成对象、方法、应用三个关键词，再到图书馆文献检索或数据库总览找入口。先看综述熟悉领域，再选与你问题最相关的几篇读。','论文 文献 学术 数据库 知网 综述',[['西邮图书馆 · 查找文献',L+'zn1/czwx.htm'],['数据库总览',DB]],'通用常识'],
 ['学术科研','校外打不开图书馆数据库怎么办？','先查图书馆的校外访问说明，确认资源是否支持校外访问，以及官方身份认证方式。遇到不明登录页，不要输入校园账号。','图书馆 校外 CARSI 数据库 登录',[['西邮图书馆 · 校外访问说明',L+'info/1019/2165.htm']], '西邮规则'],
 ['学术科研','第一次读论文，先看哪几部分？','先看标题、摘要、图表和结论，判断它是否真的回答你的问题。确认相关后，再读方法和实验，记下样本、比较对象和局限。把你自己的理解和作者的原话分开。','阅读论文 摘要 方法 实验 图表 文献',[['西邮图书馆 · 文献入口',L+'zn1/czwx.htm']], '通用常识'],
 ['学术科研','用 AI 写作业，哪些地方得自己核对？','先问清课程对 AI 辅助的规定。提交前亲自核对每条引文、数据和引用出处；不要把生成的引用当成真实文献，也不要用模型替代自己的实验记录。','AI 学术规范 引用 作业 学术诚信',[['西邮图书馆 · 查找文献',L+'zn1/czwx.htm']], '通用常识'],
 ['国家政策','国家助学贷款和助学金有啥区别？','助学贷款是借款，要按合同和政策偿还；助学金是符合条件后获得的资助，不是借款。适用对象、额度与办理时间可能变化，先核对当前文件，再找本校资助部门。','贷款 助学金 资助 国家政策 学费 绿色通道',[['教育部 · 国家助学贷款政策',LOAN],['西邮学生工作部',AID]],'国家政策'],
 ['国家政策','全国高校学生管理规定在哪看？','可以先查教育部《普通高等学校学生管理规定》了解全国层面的框架，再看本校配套办法。具体办理对象、材料、时间和入口，还需要核对学校通知。','教育部 学籍 管理规定 国家政策 高校 学生 权益',[['教育部 · 普通高等学校学生管理规定',M],['西邮教务管理规定',R]],'国家政策'],
 ['国家政策','看到「新政策」截图，怎么判断是不是现行的？','用文件标题或文号找发布机构原文。核对发布日期、生效日期、适用对象，再找有没有更新、废止或配套通知。媒体摘要只能当线索。','政策 核验 文件 文号 生效 现行 教育部',[['教育部 · 政策公开',MOE]],'通用常识'],
 ['校园生活','校园卡、校历、办事入口先找哪？','从学校官网的常用服务、一网通办或对应职能部门查询。出发前确认校区、办理时段和材料；截图转发的旧地点不一定还有效。','校园卡 校历 一网通办 长安 雁塔 办事 服务',[['西安邮电大学官网',X],['西邮教务处 · 常用信息',J]],'西邮规则'],
 ['校园生活','遇到「先交押金再入群」该怎么办？','不要急着付款或交验证码。先查发布方是否有可独立核实的机构入口，再核对活动、收费项目与退款规则。校园活动可以向学院或校团委核实。','押金 兼职 招新 诈骗 付款 验证码 防骗',[['西邮学生工作部',AID]],'通用常识'],
 ['升学就业','第一次找实习，哪里看岗位？','从学校就业渠道和国家大学生就业服务平台找线索，再到招聘单位正式渠道复核岗位、城市、时间和投递要求。可以先做一张投递表，记下岗位链接和下一步。','实习 校招 职业 招聘 简历 就业',[['国家大学生就业服务平台',JOB],['西安邮电大学官网',X]],'全国入口'],
 ['升学就业','准备考研，招生简章要看哪几项？','先在研招网和目标院校研究生招生网站找当年简章与专业目录。对照报考条件、考试科目、专业代码和院系通知，别只看往年的经验帖。','考研 升学 研招 考试 专业目录 招生简章',[['中国研究生招生信息网','https://yz.chsi.com.cn/']], '全国入口'],
 ['学业教务','自己的学籍信息去哪核对？','从学信网的学信档案入口查看本人信息。发现问题时，保留差异说明，通过学校教务部门的公开渠道核实处理方式。不要把身份证照片发给陌生人代查。','学信网 学籍 学信档案 学历 信息 核对',[['中国高等教育学生信息网',CHSI],['西邮教务处',J]],'全国入口'],
 ['竞赛实践','想进实验室，需要先准备什么？','先看学院或实验室是否有公开招募。准备一句你想做的方向、一个能展示你动手过程的小作品，以及能稳定投入的时间。具体要求以对应团队的招募为准。','实验室 科研 电子设计 项目 实践 招募',[['西安邮电大学官网 · 学院入口',X]],'通用常识'],
 ['考试证书','要不要先考证，再决定学什么？','先反过来问：目标岗位或升学材料到底要不要这个证？若没有明确要求，比较考试成本与能实际练到的技能。报名、资格和发证机构从官方原文核对。','考证 资格证 计算机等级 英语证书 报名',[['中国教育考试网','https://www.neea.edu.cn/']], '通用常识']
];
const cet2026a=C+'xhtml1/report/2603/2-1.htm', cet2026b=C+'xhtml1/report/2609/1-1.htm', grad='https://yzst.chsi.com.cn/kyzx/other/202609/20260927/2293973606.html', gradDate='https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202609/t20260924_1451846.html', opt=X+'info/2104/87158.htm', ti='https://dianxin.xupt.edu.cn/info/1158/5783.htm', mcm='https://www.mcm.edu.cn/';
const campusCal='https://jyc.xupt.edu.cn/__local/5/9F/06/3EDAB73DD73287A79313714A785_77276560_2F262.pdf';
const dates=[
 ['校历放假','西邮 2027 年寒假与返校','教务处校历 · 预排','1 月 18 日起寒假；2 月 28 日报到','按校历周次，秋季期末考试周为 1 月 4–17 日；寒假栏从 1 月 18 日开始。2 月 28 日报到注册，3 月 1 日正式上课。','个人离校时间还要看最后一场考试、学院安排和学校正式通知。此处是校历预排，不等于学校单独发布的放假通知。',[['教务处 2026–2027 校历 PDF',campusCal]]],
 ['校历放假','西邮 2027 春季期末与暑假','教务处校历 · 预排','7 月 5–18 日考试周；7 月 19 日起暑假','按校历周次，7 月 5 日至 18 日是第 19–20 周，暑假栏从 7 月 19 日开始。这份校历排到 8 月 29 日，未据此推定下一学年报到日。','实习或返家计划先用校历估时间；订票前看个人考表和新的正式通知。',[['教务处校历 PDF · 第二学期',campusCal+'#page=2']]],
 ['校历放假','元旦及春季节日','校历标注节日 · 放假调课另核对','2027/01/01 元旦；04/05 清明；05/01 劳动节；06/09 端午','这些是校历标出的节日当天，不代表会放几天，也不代表没补课。此次未查到西邮正式的 2027 年元旦调课安排，不先填为连续假期。','临近假期看教务处本科教学安排，重点核对调课当天按星期几的课表上课。',[['教务处校历 PDF',campusCal],['西邮教务处通知',J+'index/tzgg.htm']]],
 ['校历放假','2026 年中秋、国庆放假与调课','学校正式通知 · 已结束','9 月 25–27 日中秋；10 月 1–7 日国庆','西邮本科教学通知规定，9 月 20 日补 10 月 6 日的课，10 月 10 日补 10 月 7 日的课。','保留作往届参考，不用来推算 2027 年假期。',[['西邮本科教学正式通知',J+'info/1195/3706.htm']]],

 ['校内选拔','西邮 2026 级实验班选拔','已结束 · 西邮往届参考','2026/09/06–07 报名；09/10 笔试','2026 级选拔在新生入学初期完成，每人限报一个实验班。','下一届报到前看教务处的当届选拔通知，不要沿用往届的日期。',[['三班名额及考法','#lab-classes'],['2026 级选拔通知','https://jyc.xupt.edu.cn/info/1195/3701.htm']]],
 ['竞赛','蓝桥杯第十八届电子赛 · 西邮报名','已公布 · 西邮','2026/12/18 14:00 报名与缴费截止','2027 年省赛：单片机、嵌入式、EDA 和 FPGA 为 4 月 11 日；物联网和 5G 赛项为 4 月 24 日。西邮通知列出的报名费为 300 元/人/科目。','先选科目、阅读规程并试做一题，再决定是否报名。此为西邮电子赛通知，不套用到软件赛。',[['西邮电子赛报名原文','https://dianxin.xupt.edu.cn/info/1157/6168.htm']]],
 ['竞赛','西邮光电设计校级选拔赛','已公布 · 西邮','2026/12/31 报名；2027/01/14 校赛','西邮在籍本、研可参加，专业不限。每队最多 3 人，队长须为本科生，需 1～2 位指导教师。','先组队找指导老师；12 月 31 日由组长按通知交报名表。2027 年 1 月 7 日还要交策划书，1 月 10 日要确认签字。',[['西邮校赛原文及附件',opt]]],
 ['考研','2027 年硕士研究生招生考试','已公布 · 全国','2026/12/19–20 初试','这里的「2027」是招生年份，初试在 2026 年。预报名 10 月 9–12 日，正式报名 10 月 15–24 日，本轮网报已结束。','已报名且通过确认的，下载准考证核对考点、科目和入场要求。准备下一届的同学把这组月份当规划参考，不照抄日期。',[['教育部 · 初试日期',gradDate],['研招网 · 网报与确认公告',grad]]],
 ['四六级','全国大学英语四六级笔试','2026 已结束 · 节奏参考','2026/06/13、2026/12/12 笔试','2026 年有上、下半年两场。全国公布的是考试日期；你能否报、哪天开始报、几时缴费由各考点安排。','想参加下一场，可把春季、秋季开学后设为主动查本校通知的时间。本站暂未收录 2027 年笔试日期。',[['上半年原文',cet2026a],['下半年原文',cet2026b]]],
 ['竞赛','西邮 TI 杯电子设计竞赛','2026 已结束 · 往年参考','2026/04/17–19 校赛','这是西邮 2026 年校赛，不是下一届报名日期，也不是全国竞赛时间。','感兴趣的新生可在春季开学后关注学院通知，先做一个能演示的传感器或单片机小项目，了解自己更擅长软硬件哪一块。',[['西邮电子工程学院 · 2026 校赛记录',ti],['2026 校赛报名通知',X+'info/2104/85910.htm']]],
 ['竞赛','全国大学生数学建模竞赛','2026 已结束 · 往年参考','2026/09/10 18:00 开赛','2026 年赛事在 9 月开赛。全国开赛日不是学校报名截止日，校内组队或选拔要另查。','暑假可以先约同学用一套旧题试合作：明确谁理模型、谁写程序、谁整理报告，再去看学校的新通知。',[['全国大学生数学建模竞赛官网',mcm]]]
];
const detailGuides={
 '第一次报四级，从哪儿开始？':['先确认能不能报，再操作报名。','看通知时只找四行：报名对象、开始与截止、缴费截止、资格有误找谁。登录全国报名系统后，核对学校和个人信息，选科目、缴费，并确认页面显示报名成功。','下一次：春秋学期开学后看西邮教务通知；考试日与报名窗口别混在一起。',cet2026b,'国家考试院报名说明'],
 '准考证和成绩在哪查？':['准考证和成绩不是同一个步骤。','报名结束后等当期准考证开放，下载后核对考试级别、校区和考场。考完等官方成绩查询公告，再用对应入口查分。不要给第三方交查分费。','考前一天备好准考证和考点要求的有效证件，并确认从宿舍到考场的路线。',C,'CET 考试入口'],
 '学分和绩点有啥区别？':['学分看修了多少，绩点看成绩表现。','举个不代表西邮换算规则的例子：一门 3 学分课的课程绩点是 4，一门 1 学分课的课程绩点是 2，按学分加权得到（3×4＋1×2）÷4＝3.5。不是把 4 和 2 直接平均。','排课时看培养方案的毕业要求和课程类别；也可以在本站学分绩点区跟着两门课的示例算一遍。','#scores','看西邮换算规则和试算'],
 '补考、重修、缓考怎么区分？':['还没考但确实去不了，先问缓考；已经没通过，再查补考或重修。','例如考试前突发情况，先联系学院教务，确认要什么证明、能否提前办理。不能按「没去考反正有补考」处理。出分后没通过，要查这门课是否安排补考，没补考或补考没通过再问重修。','别只问“能不能补”。带上课程名、考试日期和成绩，问清申请截止和办理入口。',R,'西邮教务管理规定'],
 '第一次参赛，去哪找比赛？':['和专业匹配、能做到提交，比先找级别最高的比赛重要。','电子信息新生可以先试 TI 杯或光电类校赛。比如 2026 年西邮 TI 杯校赛在 4 月 17–19 日；新一届光电选拔赛公告则写了 12 月 31 日组队报名，两者不是同一场比赛。','用表格记「比赛／谁能报／队员与老师／报名日／交什么」。找同学组队前先把这五格填齐。',opt,'西邮光电校赛原文'],
 '大一能不能报？一定要组队吗？':['大一能不能参加，按具体赛事判断。','以西邮这届光电校赛为例，通知面向在籍本科生、研究生，未限制本科年级，且专业不限。每队最多 3 人，队长要是本科生，需有 1～2 位指导老师。其他比赛不能照搬。','先确认你能报什么组别、有没有老师，再约队友。别组完队才发现方向或人数不合规。',opt,'西邮本届光电校赛资格'],
 '准备考研，招生简章要看哪几项？':['先查你想报的专业考什么，再决定用哪本教材。','同一个专业名称，不同学校可能考不同数学、英语和专业课。对照「学校、专业代码、考试科目、方向、招生条件」五项，专业课再看学院有没有参考书或考试大纲。','大一先把数学、英语和专业基础打牢。到了实际报考那年，在 9～10 月关注新公告，并把网报和网上确认记成两个动作。',grad,'研招网 · 网报与确认公告'],
 '第一次找论文，从哪里搜？':['从一个具体问题开始，不要直接搜整个专业名。','例如想做宿舍环境监测，把问题拆成「温湿度」「ESP32」「宿舍」三个词。不够就放宽到「室内环境监测」，找到一篇相关论文后再顺着参考文献找前人的办法。','先保存 3 篇：一篇综述、一篇与你方法接近的、一篇结果能比较的。记下标题、作者、年份和原文。',DB,'西邮图书馆数据库总览'],
 '高数网课太长，跟不上怎么办？':['先做题定位卡点，再回去看片段。','比如极限题不会，先看是没认出未定式、忘了可用的变形，还是中途算错。只有第一种需要重听概念；运算错就先重写那一步，别把两小时网课重放一遍。','今天选两道作业题：一道找卡点，一道明天闭卷复测。每题最多记一句错因。'],
 '四级背词总忘，怎么安排？':['先练想起来，再核对意思；只顺着词表读一遍不算会了。','今天选 10 个新词和 15 个旧词。先遮住中文试着回忆；想不起来的，写进你看得懂的一条例句。第二天先测错词，不急着加量。','每周拿一小段真题阅读检验：能不能在句子里读懂，而不是只会认单词卡。'],
 '专业方向太多，怎么选第一个探索目标？':['大一先试做两个小任务，不用现在押定一个职业方向。','电子信息可以拿同一个题目比较软硬件：先模拟 ESP32 读一个传感器，再用 Python 把模拟数据画成图。卡住时记下自己想继续研究的是电路接线、程序逻辑，还是数据解释。','两周后保留更愿意继续做的方向，再从培养方案里找一门能补基础的课。'],
 '期末复习先补哪门课？':['先保最近的考试，再补一补就能带动多类题的基础。','如果高数三天后考、英语一周后考，今晚先给高数一整块时间，英语保留短听力和旧词回顾。高数按「重做错题→找同类题→闭卷写步骤」来，而不是按书从第一页读。','用考试日期倒推，给每科写一个能验收的目标，例如独立做对两道换元积分。']
};
const modules=[
 ['看懂课程 · 1 分钟','拿出一门专业基础课，找课程大纲和最近作业，写下老师现在讲哪一章、这一章大概要学会什么。','#study','打开始学路线'],
 ['做个小诊断 · 2 分钟','随手挑一道作业题，先不看答案，说出自己卡在读题、选方法还是计算。试讲时请同学选一项，讲清楚下一步要补哪里。','#study','查看短练法'],
 ['定个小动作 · 2 分钟','让同学从下列动作里选一个今晚做：查培养方案、独立重做一道错题、搜一个专业方向小练习。完成后记下自己还有哪个问题。','#manual','查看校园手册']
];
const options=['全部','学习方法','学业教务','学术科研','考试证书','校园生活','社团组织','竞赛实践','国家政策','升学就业'];
let category='全部', slideIndex=0;
const scope=document.querySelector('#scope'), q=document.querySelector('#q'), filters=document.querySelector('#filters'), cards=document.querySelector('#cards'), count=document.querySelector('#count'), reset=document.querySelector('#reset');
function el(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function link(url,label){const a=el('a',label);a.href=url;if(!url.startsWith('#')){a.target='_blank';a.rel='noopener noreferrer'}return a}
function match(entry,term,cat,range){return (cat==='全部'||entry[0]===cat)&&(range==='全部范围'||entry[5]===range)&&term.toLowerCase().trim().split(/\s+/).every(word=>[...entry.slice(0,4),entry[5]].join(' ').toLowerCase().includes(word))}
function render(){const found=entries.filter(x=>match(x,q.value,category,scope.value));count.textContent='共 '+found.length+' 条';reset.hidden=!q.value;
for(const b of filters.children)b.setAttribute('aria-pressed',String(b.textContent===category));
cards.replaceChildren();if(!found.length){cards.append(el('p','没找到对应内容。试试换个词，或放宽主题和信息范围。','empty'));return}
for(const [cat,title,body,,links,range] of found){const d=el('details',null,'card'), s=el('summary'), titleBox=el('span');titleBox.append(el('span',cat+' · '+range,'tag'),el('span',title));s.append(titleBox);const detail=el('div',null,'details');const guide=detailGuides[title];
if(guide){const [answer,example,next,source,label]=guide;detail.append(el('p',answer,'quick-answer'),el('p',example),el('p','下一步：'+next,'next-action'));if(source)detail.append(link(source,label));else detail.append(el('small','学习方法建议，可按课程和个人情况调整。'))}
else{detail.append(el('p',body));for(const [label,url] of links)detail.append(link(url,label));if(!links.length)detail.append(el('small','学习方法建议，可按课程和个人情况调整。'))}d.append(s,detail);cards.append(d)}}
function select(c){category=c;render()}
for(const c of options){const b=el('button',c);b.type='button';b.addEventListener('click',()=>select(c));filters.append(b)}
q.addEventListener('input',render);scope.addEventListener('change',render);reset.addEventListener('click',()=>{q.value='';render();q.focus()});
for(const b of document.querySelectorAll('[data-pick]'))b.addEventListener('click',()=>{q.value='';scope.value='全部范围';select(b.dataset.pick);document.querySelector('#manual').scrollIntoView();q.focus({preventScroll:true})});
render();
const steps=document.querySelector('#steps'), slide=document.querySelector('#slide'), back=document.querySelector('#back'), forward=document.querySelector('#forward');
function showSlide(n){slideIndex=Math.max(0,Math.min(n,modules.length-1));const [title,body,url,caption]=modules[slideIndex];slide.replaceChildren(el('h3',title),el('p',body),link(url,caption));for(const [i,b] of [...steps.children].entries())b.setAttribute('aria-pressed',String(i===slideIndex));back.disabled=slideIndex===0;forward.disabled=slideIndex===modules.length-1}
for(const [i,[t]] of modules.entries()){const b=el('button',t.split(' · ')[0]);b.type='button';b.addEventListener('click',()=>showSlide(i));steps.append(b)}
back.addEventListener('click',()=>showSlide(slideIndex-1));forward.addEventListener('click',()=>showSlide(slideIndex+1));showSlide(0);
const boxes=[...document.querySelectorAll('[data-check]')], progress=document.querySelector('#progress'), key='xupt-guide-checklist-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
function showProgress(){progress.textContent='已完成 '+boxes.filter(b=>b.checked).length+' / '+boxes.length}
for(const b of boxes){b.checked=saved[b.dataset.check]===true;b.addEventListener('change',()=>{saved[b.dataset.check]=b.checked;try{localStorage.setItem(key,JSON.stringify(saved))}catch{}showProgress()})}showProgress();

const routes=[
 ['不懂课程有啥用','先看课程和培养方案','拿一门当前在上的课，看它属于通识、学科基础还是专业课。再对照课程大纲和作业，弄清本学期要学会什么。','今天：写下这门课的一项能力目标，以及老师最新讲到哪一章。'],
 ['上课懂，做题不会','从一题里找卡点','合上答案独立做一道课后题。卡住时标记是条件看不懂、方法选不出，还是会方法但算错。不同的卡点用不同的补法。','今天：挑一道高数错题，补一个卡点，再用同类题复测。'],
 ['不知道专业方向','给感兴趣的方向做个小试验','选两个感兴趣的方向，不急着比较前景。每个方向找一种你能做的小任务。做完记下你最感兴趣、也最愿意继续补的环节。','这两周：例如试一次传感器仿真，再做一次 Python 数据练习。']
];
const studyTabs=document.querySelector('#study-tabs'),studyPanel=document.querySelector('#study-panel');
function chooseRoute(i){const [,title,detail,action]=routes[i];studyPanel.replaceChildren(el('h3',title),el('p',detail),el('p',action,'action-note'));for(const [j,b] of [...studyTabs.children].entries())b.setAttribute('aria-pressed',String(j===i))}
for(const [i,[label]] of routes.entries()){const b=el('button',label);b.type='button';b.addEventListener('click',()=>chooseRoute(i));studyTabs.append(b)}
chooseRoute(0);

const cf=document.querySelector('#calendar-filter'), ci=document.querySelector('#calendar-items');
function calendar(category){for(const b of cf.children)b.setAttribute('aria-pressed',String(b.textContent===category));ci.replaceChildren();for(const [type,title,state,date,info,next,links] of dates){if(category!=='全部'&&category!==type)continue;const article=el('article',null,'date-card');article.append(el('p',type+' · '+state,'eyebrow'),el('h3',title),el('p',date,'date-line'),el('p',info),el('p','下一步：'+next,'next-action'));const sources=el('div',null,'date-sources');for(const [name,url] of links)sources.append(link(url,name));article.append(sources);ci.append(article)}}
for(const category of ['全部','校历放假','四六级','考研','竞赛','校内选拔']){const b=el('button',category);b.type='button';b.addEventListener('click',()=>calendar(category));cf.append(b)}calendar('全部');

const papers=[
 ['竞赛','全国大学生数学建模竞赛','正式赛题 · 主办方发布','2026、2025 年都有单独的原题下载页；更早的题可在历年目录查。大一第一次试，先选本科组一道题，用 30 分钟写出已知条件、需要交付什么，不必马上做完整赛题。',[['2026 年赛题','https://www.mcm.edu.cn/html_cn/node/27b6e148f8113f09b0269f64a02629fb.html'],['2025 年赛题','https://www.mcm.edu.cn/html_cn/node/03c91a444e62eee81a3740fa97a461a6.html'],['往年赛题目录','https://www.mcm.edu.cn/html_cn/block/8579f5fce999cdc896f78bca5d4f8237.html']]],
 ['竞赛','全国大学生电子设计竞赛','历届赛题 · 第三方存档','可按年份和题号看全国电赛历届题。练习时先找一种熟悉器件的题，拆成采集、处理、输出三个部分，先做能测出来的一小块。全国电赛题不等于西邮 TI 杯校赛题。',[['历届试题存档（第三方）','https://nuedc.org/problems/']]],
 ['四六级','CET 四级／六级笔试','官方大纲及样题 · 非历年整卷','先选对应级别看题型与时长，再按官方大纲里的样题做一次听读诊断。没有核实到官方公开的历年完整试卷下载入口，不把样题标成真题。',[['官方大纲下载页','https://cet.neea.edu.cn/html1/folder/16113/1588-1.htm'],['四级笔试结构','https://www.neea.edu.cn/html1/report/16123/196-1.htm'],['六级笔试结构','https://cet.neea.edu.cn/html1/report/16123/201-1.htm']]],
 ['考研','2025 年考研数学（二）','试卷 PDF · 高校网站转载','适合目标专业考试科目为 302 数学（二）的同学。先核对专业目录；英语一／二、数学一／二／三都不要混做成一套。此链接不是考试院首发，也未核对配套答案。',[['2025 数学（二）试卷 PDF','https://edu.xaiu.edu.cn/__local/3/0D/19/B4D5520F03FC57305C10AE7A14F_A8C628A7_45CE3.pdf']]],
 ['考研','西邮考研专业课','学校官方考试大纲 · 非真题','先按报考专业目录确认自命题科目代码，再下载简章附件里的考试大纲。暂未核实西邮公开的历年专业课试卷，不把考试大纲当成试题。',[['2027 招生简章及大纲附件','https://gr.xupt.edu.cn/info/1173/9530.htm']]]
];
const paperFilters=document.querySelector('#paper-filters'), paperItems=document.querySelector('#paper-items');
function renderPapers(group){
 for(const b of paperFilters.children)b.setAttribute('aria-pressed',String(b.textContent===group));
 paperItems.replaceChildren();
 for(const [type,title,state,body,links] of papers){
  if(group!=='全部'&&group!==type)continue;
  const article=el('article',null,'date-card');article.append(el('p',type+' · '+state,'eyebrow'),el('h3',title),el('p',body));
  const sources=el('div',null,'date-sources');for(const [label,url] of links)sources.append(link(url,label));article.append(sources);paperItems.append(article)
 }
}
for(const group of ['全部','四六级','考研','竞赛']){const b=el('button',group);b.type='button';b.addEventListener('click',()=>renderPapers(group));paperFilters.append(b)}
renderPapers('全部');

const raceData=[
 ['电子硬件','蓝桥杯电子赛','全国赛事 · 西邮本届报名已核实','按科目报名。西邮第十八届通知列出单片机、嵌入式、EDA、FPGA、物联网、5G 等科目；不是所有科目都要学。','大一先选单片机或嵌入式，用仿真做按键、显示和计时，试完再考虑买板和交费。','https://dianxin.xupt.edu.cn/info/1157/6168.htm','西邮本届电子赛通知'],
 ['电子硬件','全国大学生电子设计竞赛（全国电赛）','全国赛事 · 团队','拿到题目后，团队要完成设计、制作、调试和实测，通常还需要写技术报告。全国赛与西邮年度 TI 杯校赛不是同一场。','先做一个可测的简单模块，记录电路、误差和复现步骤；看看自己更擅长电路、程序还是调试。','https://news.xupt.edu.cn/info/1002/25524.htm','西邮全国电赛陕西赛区报道'],
 ['电子硬件','西邮 TI 杯大学生电子设计竞赛','西邮校赛 · 团队','用实际作品检验电路、程序和调试能力。可作为参加电子设计竞赛的本校起点，校赛具体选拔安排看当届公告。','先和同学一起把小项目做到可演示，分一个人记录测试，另一个人对照题目验收。','https://www.xupt.edu.cn/info/2104/85910.htm','西邮往届校赛通知'],
 ['电子硬件','全国大学生智能汽车竞赛','全国赛事 · 西邮有校内选拔','按赛道要求完成模型车相关工程任务，常见工作包括传感、控制、机械装配与调试。不同车辆和赛道要求不同。','先在仿真里练简单循迹控制，比较两套参数的稳定性；真车和赛道器材可先问有没有现成团队。','https://www.xupt.edu.cn/info/2104/86200.htm','西邮校内选拔通知'],
 ['电子硬件','嵌入式芯片与系统设计竞赛','全国赛事 · 多赛道','围绕芯片平台实现作品，具体任务和器件按赛道规定。FPGA 创新方向与常见单片机方向的工具链不同。','嵌入式先练传感器数据采集；FPGA 可从时序模块仿真入手，不必一开始两个方向都学。','https://www.xupt.edu.cn/info/2104/85948.htm','西邮参赛通知'],
 ['电子硬件','彼睿杯 FPGA 模型机／龙芯杯选拔','西邮校赛 · 对应全国赛选拔','重点是用硬件描述语言实现数字逻辑和模型机，和用 C 操作单片机不是同一类任务。','先仿真计数器和 ALU，再试着解释一条指令怎样经过取指、译码和执行。','https://cxcy.xupt.edu.cn/info/1009/1847.htm','校赛与选拔说明'],
 ['电子硬件','全国大学生光电设计竞赛','全国赛事 · 西邮有选拔','面向光电测量、感知等任务。西邮本届通知对队长、人数和指导老师有明确要求，不要套用电赛规则。','先看两道本届赛题各要求测什么，用一页纸拆出指标、能做出的原型及所缺器材。','https://www.xupt.edu.cn/info/2104/87158.htm','西邮本届光电校赛通知'],
 ['电子硬件','中国大学生工程实践与创新能力大赛','全国赛事 · 西邮有校赛','包含工程制作及虚拟仿真等赛道。应按自己能接触到的设备、人手和赛道任务选题。','没设备可先看虚拟仿真赛道的交付要求，再决定是查资料、找同伴还是报名训练。','https://xupt.edu.cn/info/2104/87283.htm','西邮 2027 校赛通知'],
 ['编程软件','蓝桥杯软件赛','全国赛事 · 程序设计科目以个人为主','按赛道选科目，例如 C/C++、Java 或 Python。程序设计类核心是读题、设计算法并写程序；不能把电子赛的报名窗口套用到软件赛。','会基础 C 就先选熟悉语言，练循环、数组、字符串、排序、枚举，再用一道旧题做限时测试。','https://www.lanqiao.cn/cup/select-subject/','蓝桥官方各科目备赛'],
 ['编程软件','ICPC／ACM 程序设计竞赛','团队算法 · 西邮有校赛','通常以团队限时做算法题。校内活动可能有单独组别与报名规则，别照搬区域赛的资格。','先练输入输出、排序和搜索，约同学做一次 90 分钟练习，分工读题、写代码和检查边界。','https://xupt.edu.cn/info/2104/85950.htm','西邮 ICPC 校赛通知'],
 ['编程软件','团体程序设计天梯赛','中国高校计算机大赛 · 团体','以学校组织的团体形式参赛，队员独立做题、成绩计入团队。它不是 ICPC 那种同队共用一台机的做法。','先做低难度输入输出、模拟、字符串题，找稳定拿分的方法。查本校是否组织组队。','https://ccst.jlu.edu.cn/info/1056/20842.htm','赛事通知参考（吉林大学）'],
 ['编程软件','中国大学生计算机设计大赛（4C）','全国赛事 · 作品类','看能否做出完整作品并说明应用价值，可按当届赛项看软件、数据、人工智能或数字媒体等方向。','先做一个有人能用的小功能，并录下操作过程。不要只有 PPT，没有能演示的作品。','https://jsjds.blcu.edu.cn/info/1042/2294.htm','大赛组委会通知'],
 ['编程软件','中国高校计算机大赛网络技术挑战赛','全国赛事 · 西邮有组织通知','围绕当届赛题设计并展示网络相关应用，赛项和主题以通知为准。','先用仿真画拓扑，练子网划分和基本连通性，再看具体赛项要交演示、报告还是其他成果。','https://www.xupt.edu.cn/info/2104/85909.htm','西邮校内通知'],
 ['编程软件','西邮之星 C 语言程序设计大赛','西邮校赛 · 新生可关注','适合拿 C 语言基础做一次实战自测，往届记录可参考，但下届对象与要求要查新通知。','先练输入输出、数组和字符串，能写出完整程序并自己构造测试数据就可以开始。','https://cs.xupt.edu.cn/info/1054/3559.htm','西邮计算机学院往届记录'],
 ['数模数据','全国大学生数学建模竞赛（高教社杯）','全国赛事 · 团队论文','从开放问题里定义变量和假设，用数学模型和数据回答问题，最后交论文。不是只有把数算对。','先选一道往年题，只做问题拆解、数据整理和结果图，和队友一起写一页简报。','https://www.mcm.edu.cn/html_cn/block/8579f5fce999cdc896f78bca5d4f8237.html','主办方历年赛题'],
 ['数模数据','全国大学生数学竞赛（CMC）','全国赛事 · 个人数学','这是数学解题竞赛，不是组队交论文的数模。按数学类、非数学类等当届分组查要求。','电子信息新生可以先拿一组极限、导数和积分题自测，再判断是适合先打基础，还是开始限时训练。','https://www.cmathc.org.cn/tzgg/545.html','全国大学生数学竞赛通知'],
 ['创新创业','中国国际大学生创新大赛','全国赛事 · 西邮有校赛','围绕真实问题准备项目、可演示成果和验证记录。不同组别对项目阶段和资格有不同要求。','可以先访谈几位目标用户，再做小样本测试；有真实反馈比把项目包装得很大更有用。','https://cxcy.xupt.edu.cn/info/1009/1854.htm','西邮往届校赛通知'],
 ['创新创业','挑战杯','全国赛事 · 西邮有校赛','先分清课外学术科技作品竞赛和创业计划竞赛，再按本届通知准备作品。一个更看研究、调查或科技成果，另一个更强调创业方案。','先找清组别说明和往届作品结构，再决定要做调查、技术原型还是创业计划。','https://news.xupt.edu.cn/info/1002/28232.htm','西邮挑战杯校赛启动'],
 ['语言通识','全国大学生英语竞赛（NECCS）','全国竞赛 · 个人英语','是竞赛，不是 CET 四六级。先看自己应报哪个类别、当地怎样组织初赛和决赛。','选对应类别做一套样题，记下听力和阅读用时；先判断是题型不熟还是词汇拖慢。','https://neccs.saikr.com/','赛事报名与信息平台']
];
const rf=document.querySelector('#race-filters'), rq=document.querySelector('#race-query'), ri=document.querySelector('#race-items'), rc=document.querySelector('#race-count');let raceGroup='全部';
function renderRaces(){const terms=rq.value.trim().toLowerCase().split(/\s+/);const rows=raceData.filter(r=>(raceGroup==='全部'||r[0]===raceGroup)&&terms.every(t=>r.slice(0,5).join(' ').toLowerCase().includes(t)));rc.textContent='共 '+rows.length+' 项';ri.replaceChildren();for(const b of rf.children)b.setAttribute('aria-pressed',String(b.textContent===raceGroup));
if(!rows.length){ri.append(el('p','没有匹配的赛事，试试改关键词或切回「全部」。','empty'));return}
for(const [group,title,state,task,start,url,caption] of rows){const d=el('details',null,'card'), summary=el('summary'), head=el('span');head.append(el('span',group+' · '+state,'tag'),el('span',title));summary.append(head);const body=el('div',null,'details');body.append(el('p','赛什么：'+task),el('p','大一怎么起步：'+start,'next-action'),link(url,caption));d.append(summary,body);ri.append(d)}}
for(const group of ['全部','电子硬件','编程软件','数模数据','创新创业','语言通识']){const b=el('button',group);b.type='button';b.addEventListener('click',()=>{raceGroup=group;renderRaces()});rf.append(b)}rq.addEventListener('input',renderRaces);renderRaces();

const roadPaths=['考研 · 统考','保研 · 推免','就业 · 实习与校招'];
const roadLinks=[
 [['研招网硕士专业目录','https://yz.chsi.com.cn/zsml/'],['本站考试考点','#exams']],
 [['研招网推免系统','https://yz.chsi.com.cn/tm/index'],['西邮电院通知','https://dianxin.xupt.edu.cn/index/tzgg.htm']],
 [['西邮就业创业信息网','https://xayddx.bysjy.com.cn/'],['国家大学生就业服务平台','https://www.ncss.cn/']]
];
const stages=[
 ['大一','三条路的共同起点：把高数、英语和专业基础学扎实，留好一份能演示的小项目。不用先决定考不考研。',[
 ['先认识考试，而不是先买课','找一个感兴趣的专业，对照两所学校的科目，只搞清有哪些共同基础、哪些是学校自命题。','本学期做一张两校对照表，写下专业代码和科目代码。'],
 ['把每学期成绩管起来','关注本专业课程的考核方式。平时把成绩、排名查询入口和能证明成果的材料留好，不要听到奖项就默认加分。','找到学院的推免通知栏目，标出往年细则里你还看不懂的三项。'],
 ['从真实岗位倒推技能','比如电子信息学生，可各读两条嵌入式开发、硬件测试岗位，看看谁要 C，谁重视仪器或调试记录。','选一个两周内能做的小仿真或程序，把步骤和运行结果记进 README。']]],
 ['大二','开始区分「学过了」和「做得出来」。最好有一个能给别人复现的项目，再决定继续深挖哪个方向。',[
 ['缩小方向，不急着定唯一学校','比较学硕、专硕和不同研究方向的培养内容，核对专业课、数学和英语的科目代码。','保留两到三个候选方向，用一个小项目或一次实验室体验排除不感兴趣的方向。'],
 ['核对自己的短板','对照往届本校推荐规则检查成绩、外语和材料短板。能否加分看当届认定，不为了传言盲目堆比赛。','每学期更新一次成绩和材料清单：证明在哪、本人做了什么、还能查到原件吗。'],
 ['做一份能讲清楚的项目','把「用过 ESP32」改成「实现什么功能、遇到什么故障、怎么验证」。有条件再试实验室、课程项目或合规实习。','把最完整的项目变成一页说明和一次 2 分钟演示。']]],
 ['大三','这是做路线选择的一年。用当前成绩、兴趣、项目和能投入的时间判断主线，同时准备一个可执行的备选。',[
 ['确定主报目标和备选','按考试科目重合度、招生口径和自己做题水平选目标。开始做诊断题，并定期调整复习顺序，不只统计看课时长。','暑假前核对最新版目录和参考范围，做一次限时自测。'],
 ['并行准备推荐和接收材料','本校推荐和目标单位接收是两关。跟进本校通知，也看目标单位的夏令营或预推免、材料和考核安排。','建两张表：校内资格进度、目标单位申请进度；单列截点和缺失材料。'],
 ['试投实习，确认岗位方向','按「岗位要求、我的证据、还差什么」筛岗位。用课程项目或实习解释你做过的具体工作。','做一页简历，投几家真正匹配的实习，并用反馈修订项目表述。']]],
 ['大四','报名、确认、复试、签约都不是猜日期。用当届通知列出必须完成的动作，再按截止时间排序。',[
 ['报名、确认、初试和复试分开记','核对网报、网上确认、准考证和初试要求；出分后关注复试或调剂通知。大四之前的月份只是规划参考。','建一张截止清单，把网报和网上确认单独勾掉。'],
 ['从学校资格走到正式待录取','确认拿到推荐资格后，仍须按要求通过推免系统办理志愿及通知确认等手续，并参加目标单位的考核。','分别记录学校推荐结果、目标单位考核和系统状态，不以口头答复代替正式手续。'],
 ['秋招、春招分别准备','秋招可在大三暑假就开始看；参加宣讲、笔试和面试后记录反馈，没拿到合适岗位再按春招更新目标。','比较书面录用条件：职责、地点、薪资结构、试用期与签约要求，不只比岗位名字。']]]
];
const rTabs=document.querySelector('#road-tabs'),rCards=document.querySelector('#road-cards'),rCommon=document.querySelector('#road-common');
function showRoad(index){const [year,common,rows]=stages[index];rCommon.textContent=year+' · '+common;rCards.replaceChildren();for(const [i,[title,body,action]] of rows.entries()){const card=el('article',null,'date-card');card.append(el('p',roadPaths[i],'eyebrow'),el('h3',title),el('p',body),el('p','现在做：'+action,'next-action'));const ls=el('div',null,'date-sources');for(const [name,url] of roadLinks[i])ls.append(link(url,name));card.append(ls);rCards.append(card)}for(const [j,b] of [...rTabs.children].entries())b.setAttribute('aria-pressed',String(j===index))}
for(const [i,[year]] of stages.entries()){const b=el('button',year);b.type='button';b.addEventListener('click',()=>showRoad(i));rTabs.append(b)}showRoad(0);

const gpaForm=document.querySelector('#gpa-form');
gpaForm.addEventListener('submit',event=>{
 event.preventDefault();
 const [a,s,b,t]=['gc1','gs1','gc2','gs2'].map(id=>document.querySelector('#'+id).valueAsNumber);
 const result=document.querySelector('#gpa-result');
 if(![a,s,b,t].every(Number.isFinite)||a<=0||b<=0||s<60||t<60||s>100||t>100){result.textContent='示例只计算两门及格的百分制课程，请填写正学分和 60–100 分的成绩。';return}
 const x=Number((s/10-5).toFixed(2)),y=Number((t/10-5).toFixed(2));
 result.textContent='示例平均绩点：'+((a*x+b*y)/(a+b)).toFixed(2)+'（单科 '+x.toFixed(2)+' / '+y.toFixed(2)+'）';
});
