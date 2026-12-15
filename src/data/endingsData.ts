import { EndingId, EndingTier, Language } from '../types/arg';

export type FinalNightStepId = 'q1' | 'q2' | 'q3' | 'q4';

export interface FinalNightChoice {
  id: string;
  label: string;
  nextStep?: FinalNightStepId;
  endingId?: EndingId;
}

export interface FinalNightStep {
  id: FinalNightStepId;
  stepNumber: number;
  speakerLabel: string;
  context: string;
  question: string;
  choices: FinalNightChoice[];
}

export interface EndingOutcome {
  id: EndingId;
  tier: EndingTier;
  shortSlotLabel: string;
  tierLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  epilogueNote: string;
}

export interface LocalizedFinalNightAndEndings {
  finalNight: {
    imageAlt: string;
    kicker: string;
    timeStamp: string;
    title: string;
    stepIndicator: (step: number, total: number) => string;
    backStepBtn: string;
    steps: Record<FinalNightStepId, FinalNightStep>;
  };
  outcomes: Record<EndingId, EndingOutcome>;
}

export const ENDING_ORDER: EndingId[] = [
  'bad_1',
  'bad_2',
  'bad_3',
  'bad_4',
  'bad_5',
  'good',
  'true',
];

export const ENDINGS_DATA: Record<Language, LocalizedFinalNightAndEndings> = {
  'zh-Hant': {
    finalNight: {
      imageAlt: '最後一夜清晨微亮的工作室與雨窗',
      kicker: '最後一夜 · 第七夜破曉前問答',
      timeStamp: '05:40 AM · 雨聲將歇',
      title: '「你現在，知道自己是誰了嗎？」',
      stepIndicator: (step, total) => `身分確認問答 · 第 ${step} / ${total} 問`,
      backStepBtn: '回到上一問',
      steps: {
        q1: {
          id: 'q1',
          stepNumber: 1,
          speakerLabel: '最後一夜的追問',
          context:
            '清晨五點四十分，第七夜的夢境仍在視網膜上微微發燙。工作台上那台 2023 年進水舊筆電發出微弱的風扇轉動聲，窗外雨霧卻像潮水般貼上玻璃，彷彿有個等了三年的聲音正在門外追問。',
          question:
            '「七天了——你翻遍了舊報、論壇怪談、信箱與每夜反覆出現的夢境。在天亮以前告訴我，你現在終於知道『你自己』到底是誰了嗎？」',
          choices: [
            {
              id: 'q1-lost',
              label:
                '「我還是不知道……那些名字、年份與論壇裡的詭異供奉貼文拼起來太像別人的故事了，我分不清自己究竟是誰。」',
              endingId: 'bad_1',
            },
            {
              id: 'q1-integrated',
              label:
                '「我知道。我是曾在青嵐高中高二三班就讀、從『謝宇辰』改姓為『林宇辰』的少年——也是後來被陳伯救起、守著這間店三年的『阿回』。」',
              nextStep: 'q2',
            },
            {
              id: 'q1-ahhui-only',
              label:
                '「我只是『阿回』，舊街巷弄裡修電腦的店主。三年前那個高中生早就消失在那晚的暴雨與潮聲裡了，過去是誰已經不重要。」',
              endingId: 'bad_2',
            },
          ],
        },
        q2: {
          id: 'q2',
          stepNumber: 2,
          speakerLabel: '五號橋邊的回聲',
          context:
            '當你親口念出這三個交疊的名字時，空氣裡潮濕壓抑的腥鹹氣息忽然劇烈翻湧。緊接著，2023 年 10 月 14 日暴雨夜裡，溪水暴漲與涵洞紅蠟燭的記憶撞進腦海。',
          question:
            '「你終於肯喚回自己的名字了。那麼你還記得——2023 年 10 月 14 日那個狂風暴雨的夜晚，你為什麼會全身濕透、重傷倒在防風林路邊嗎？」',
          choices: [
            {
              id: 'q2-fight',
              label:
                '「因為我為了搶回全國賽名額和宋小雨在五號橋頭起爭執，兩人在護欄邊推擠衝突才跌進河裡。」',
              endingId: 'bad_3',
            },
            {
              id: 'q2-rescue',
              label:
                '「因為宋小雨為了替遭暗箱頂替且被誣陷退學的好友討公道而追查舊檔、被人與邪神信徒盯上；我們約在舊車站見面，途中她在五號橋邊滑落溪水，我跳下去把她拖上岸後才力竭昏倒失憶。」',
              nextStep: 'q3',
            },
            {
              id: 'q2-solo',
              label:
                '「我那時剛改完姓、又討厭校內排名壓力，只記得自己在暴雨夜獨自騎車離家出走，經過五號橋時摔傷撞到頭。」',
              endingId: 'bad_4',
            },
          ],
        },
        q3: {
          id: 'q3',
          stepNumber: 3,
          speakerLabel: '祭壇陰影與抉擇',
          context:
            '舊筆電硬碟深處的 `4455454C（DUEL）` 稽核鐵證、與論壇裡那群在防風林排水涵洞點著紅蠟燭供奉「潮聲無面邪神」並靠邪神祭壇招攬交易的詭異紀錄，同時攤開在你眼前。',
          question:
            '「你已經想起自己、宋小雨與 2023 年的那場黑箱——也看清防風林涵洞裡那座靠絕望與邪念滋長的『邪神祭壇』一直沒有消失。天亮之前，你打算怎麼做？」',
          choices: [
            {
              id: 'q3-report',
              label:
                '「先把防風林涵洞的邪神神龕座標、紅蠟燭祭壇照片與論壇裡的神秘招攬帳號全部整理舉報給警方與相關單位！先把神龕拆掉、讓鎮上不要再有人繼續供奉祂，這樣至少能換回一段平靜日子。」',
              endingId: 'good',
            },
            {
              id: 'q3-confront',
              label:
                '「只靠舉報拆幾尊泥像根本治標不治本。我想起自己是誰了，也拿回了 `4455454C（DUEL）` 的鐵證——不管暗處藏著什麼裝神弄鬼的邪神或共犯，我都不會躲，我要直接正面面對。」',
              nextStep: 'q4',
            },
          ],
        },
        q4: {
          id: 'q4',
          stepNumber: 4,
          speakerLabel: '無面邪神的現身威脅',
          context:
            '話音剛落，店內所有日光燈管同時暗滅，舊筆電螢幕滲出混濁的溪水倒影與刺耳電流雜訊。一股帶著鐵鏽與腐藻腥氣的巨大壓迫感從涵洞方向鋪天蓋地壓進工作室——那個寄宿在青嵐鎮雨水與人們貪念裡、接受匿名供奉的「潮聲無面邪神」張開了沒有五官的陰影輪廓，低沉嘶啞的威脅直接在你腦海炸開：',
          question:
            '『記起來又如何……凡人林宇辰、謝宇辰、阿回。這座小鎮靠我改運、靠我吞掉痛苦的人多得是。現在把記憶與舊筆電交出來滾回遺忘裡，否則我讓洪水淹沒這間店、讓你和宋小雨再也走不出五號橋的水底！』',
          choices: [
            {
              id: 'q4-submit',
              label:
                '「……住手！別動宋小雨也別毀了陳伯留下的店……如果忘掉一切就能讓祂退去，我照做就是了……」',
              endingId: 'bad_5',
            },
            {
              id: 'q4-roast',
              label:
                '「少在那邊裝神弄鬼威脅我了。我都想起自己是誰了，會怕你？一個只敢躲在下水道涵洞騙幾根紅蠟燭、靠別人恐懼壯膽的泥巴蟲，也敢在老子面前自稱神明？有種從螢幕裡滾出來，看我不靠自己這雙手把你拆個稀巴爛！」',
              endingId: 'true',
            },
          ],
        },
      },
    },
    outcomes: {
      bad_1: {
        id: 'bad_1',
        tier: 'bad',
        shortSlotLabel: '壞結局 01',
        tierLabel: '壞結局 01 / 05',
        kicker: '壞結局 01 / 05 · 記憶未能拼合',
        title: '霧中的空白名牌',
        subtitle: '在天亮前承認自己仍無法拼出自己是誰，選擇停留在迷霧裡。',
        paragraphs: [
          '你望著終端機裡反覆閃爍的姓氏異動紀錄與論壇怪談舊帖，卻只覺得那些字句像是一場與自己無關的漫長幻覺。太多次在夢裡溺水的窒息感與隱約傳來的濕冷潮聲讓你再也撐不住，終於輕聲說出：「我還是不知道自己是誰。」',
          '話音剛落，工作台上的舊筆電螢幕啪地一聲暗了下去，所有未存檔的調查草稿在凌晨系統排程下自動清空。早上九點，鐵捲門外傳來規律的敲門聲——一名戴著鴨舌帽、撐著黑傘的女子安靜付清了資料救援費用，抱起擦拭乾淨的筆電轉身離去，從頭到尾沒有掀開帽簷。',
          '你站在櫃檯後看著那張空白的收據存根，總覺得漏掉了某個極其重要的人名；而往後無數個下著東北季風雨的夜晚，你依然會在凌晨三點半驚醒，卻再也想不起 203 教室裡曾經有人與你並肩坐過。',
        ],
        epilogueNote: '分岐提示：在第一問確認並整合你過去與現在的完整三重身分。',
      },
      bad_2: {
        id: 'bad_2',
        tier: 'bad',
        shortSlotLabel: '壞結局 02',
        tierLabel: '壞結局 02 / 05',
        kicker: '壞結局 02 / 05 · 拒絕過去',
        title: '只屬於 2026 的修理工',
        subtitle: '寧願只做老街的阿回，親手將 2023 年之前的自己格式化。',
        paragraphs: [
          '你盯著陳伯生前留下的示波器與舊工具箱，搖了搖頭：「過去那個名字和校務系統裡的分數都太沉重了。我只是陳伯撿回來的阿回，過去是誰早就無關緊要。」',
          '天亮後，你刻意把送修筆電裡殘留的個人快取徹底覆寫抹除，只交還了對方指定救援的工作磁區。當宋小雨在黃昏時分推開玻璃門，看見你用完全禮貌卻毫無波瀾的陌生店員語氣遞出收據時，她指尖微微一顫，終究只是輕輕點頭接過電腦，沒有多說一句話。',
          '風鈴在她離開後響了很久才停下。你守住了老街這間安穩的小店，也確實再也沒有做過落水的惡夢——只是偶爾替學生重灌電腦、聽見外頭放學鐘聲或涵洞水聲響起時，胸口總像缺了一塊再也寫不進去的空白磁區。',
        ],
        epilogueNote: '分岐提示：不要逃避陳伯一直提醒你追尋的那段真實來歷。',
      },
      bad_3: {
        id: 'bad_3',
        tier: 'bad',
        shortSlotLabel: '壞結局 03',
        tierLabel: '壞結局 03 / 05',
        kicker: '壞結局 03 / 05 · 誤信流言',
        title: '被誤讀的對決',
        subtitle: '把並肩救人的雨夜誤認成爭奪名額的衝突，讓猜忌毀了重逢。',
        paragraphs: [
          '雖然想起了謝宇辰與林宇辰的名字，可你腦海裡殘留的只有「敵人」、「競賽爭議」與「橋邊失蹤」等破碎字眼，讓你誤以為那晚你們是為了全國賽名單在五號橋邊爆發爭執才雙雙墜河。',
          '當宋小雨冒著清晨微雨走進店裡、想親口確認你是否想起當晚時，你先一步把從論壇與舊報搜來的猜測全盤說出口，語氣冷硬地質問她當年是不是為了名次才約自己出去。她愣在原地望著你許久，眼眶慢慢紅了起來，卻一句辯解也沒有說，只是把原本拿在手裡的團體照默默收回大衣口袋。',
          '「原來在你記憶裡，我們最後還是只剩下輸贏啊……」她撐開黑傘走進清晨的車流裡。幾天後你翻開還沒關掉的稽核報告底層，才後知後覺看見她當年替好友抱不平與你跳下溪水救人的紀錄——可惜門口的傘影早已消失在雨霧盡頭。',
        ],
        epilogueNote: '分岐提示：重溫第六夜夢境、QMail 信件與機房稽核報告裡她真正的動機與落水真相。',
      },
      bad_4: {
        id: 'bad_4',
        tier: 'bad',
        shortSlotLabel: '壞結局 04',
        tierLabel: '壞結局 04 / 05',
        kicker: '壞結局 04 / 05 · 遺忘彼此',
        title: '少了一隻手的雨夜',
        subtitle: '只記得自己淋雨摔傷，徹底忘了你曾為了誰毫不猶豫跳進河裡。',
        paragraphs: [
          '你想起了改姓時的孤單與對分數排名的厭倦，卻唯獨把五號橋邊另一個人的身影從記憶裡抹了個乾淨。你對著空白牆面自言自語，只當自己當年是一時衝動騎車離家才在雨夜摔斷前程。',
          '隔天一早，你主動拿著學籍紀錄去向警局與校方更正失蹤與休學備案，辦完一切後覺得整個人輕鬆了許多；可回到店裡看見那台永遠沒人來領回的 2023 年舊筆電時，心頭卻莫名發慌。其實宋小雨清晨就曾站在對街騎樓下遠遠望著你，見你獨自鎖門去辦手續、彷彿世界裡從來沒有過她這個人，便默默把筆電留作最後的紀念轉身離開。',
          '你找回了自己的姓名與年齡，卻再也不知道為什麼每次看見舊車站的鐘停在三點半時，手心總會傳來彷彿曾死死攥住誰手腕的幻痛。',
        ],
        epilogueNote: '分岐提示：你衝向五號橋與翻過護欄，並不是為了逃跑，而是為了救誰？',
      },
      bad_5: {
        id: 'bad_5',
        tier: 'bad',
        shortSlotLabel: '壞結局 05',
        tierLabel: '壞結局 05 / 05',
        kicker: '壞結局 05 / 05 · 屈服於威脅',
        title: '泥像前的低頭',
        subtitle: '在無面邪神的恐怖威脅下退縮，再次親手埋葬了剛找回的自己與勇氣。',
        paragraphs: [
          '看著螢幕裡倒映出的無面黑影與逼近門縫的腥臭潮氣，剛找回記憶的你還是被死亡與失去一切的威脅擊潰了意志。你顫抖著按下電源鍵強制格式化整顆磁碟，嘴裡只求這股陰寒趕快退去。',
          '螢幕裡的黑影發出一聲滿意卻刺耳的潮水笑聲，緩緩縮回雨霧之中。當天上午宋小雨推門進來時，看見你坐在斷電的工作台前眼神空洞、親手把寫著『4455454C（DUEL）』與舊案線索的磁碟片丟進碎紙機，她伸手想拉住你卻只碰到一雙冰冷得像被淹過一次的手。',
          '這間店雖然暫時保住了，宋小雨卻被你死死擋在門外。從那天起，青嵐鎮夜晚的風聲裡多了一絲甩不掉的潮濕回音——你親手把主導權交給了那個連真身都不敢露的怪物，也讓 2023 年的冤屈永遠沉在溪底。',
        ],
        epilogueNote: '分岐提示：面對第四問邪神的威脅時不要退縮！既然已經想起自己是誰，就直接硬起來反嗆並擊潰祂。',
      },
      good: {
        id: 'good',
        tier: 'good',
        shortSlotLabel: '好結局',
        tierLabel: '好結局',
        kicker: '好結局 · 舉報神龕與暫時的和平',
        title: '拆毀祭壇後的寧靜季節',
        subtitle: '整理邪神供奉線索匿名舉報，拆除神龕後鎮上迎來了一段無人供奉的平靜時光。',
        paragraphs: [
          '天一亮，你便將這幾天從新聞、青嵐高中匿名論壇以及 2023 年涵洞目擊串裡拼湊出的所有證據——包含防風林排水涵洞的座標、紅蠟燭無面泥像祭壇紀錄，以及在社團版與校園版私訊招攬學生祭拜的異常帳號清冊——全數匿名舉報給鎮公所、警方與學校教官室。',
          '兩天後，地方新聞刊出警方與清潔隊聯手查處防風林涵洞違建與怪力亂神聚眾案的消息：那尊令人作嘔的無面泥像被鐵鎚敲碎清運，幾名在論壇散播「供奉改運」的怪帳號與幕後成年人也被帶回警局約談法辦。消息傳開後，校園裡原本隱隱浮動的詭異耳語頓時銷聲匿跡，再也沒有人敢在半夜偷偷摸去涵洞點紅蠟燭供奉邪神。',
          '宋小雨週末提著熱豆漿走進店裡，看著窗外難得放晴的老街嘆了口氣：「神龕拆掉之後，這陣子大家總算不用提心吊膽了，連五號橋那邊的風聽起來都乾淨很多。」你們沒有再深挖更深處的東西，選擇在這份失而復得的安穩裡重新開始平凡日常——只是偶爾在深夜關鐵捲門時，你仍會隱約覺得那股藏在雨雲深處的窺視感只是暫時挨餓退散，鎮上的和平雖然回來了一段時間，卻不知在幾年後會不會又有人點起第一根蠟燭。',
        ],
        epilogueNote: '好結局已收錄！提示：若在第三問選擇不逃避也不止步於舉報，而是正面迎接第四問的邪神威脅、對祂不以為意並親手回嗆擊敗祂，將能達成「真結局」。',
      },
      true: {
        id: 'true',
        tier: 'true',
        shortSlotLabel: '真結局',
        tierLabel: '真結局',
        kicker: '真結局 · 覺醒自我與親手擊潰邪神',
        title: '泥像碎裂之日，破曉重逢',
        subtitle: '想起自己是誰後完全不以為意、當面狠嗆無面邪神，並靠自己的力量徹底擊敗祂與還原真相。',
        paragraphs: [
          '面對那足以讓普通人當場崩潰的陰森威壓與洪水幻象，你只是把舊筆電螢幕轉亮、靠在椅背上冷笑一聲。你連語調都懶得抬高，對著黑影裡張牙舞爪的無面輪廓直接嗆聲：「一個連臉都長不出來的下水道泥巴怪物，靠幾個人點根破蠟燭、偷點考試運氣就敢出來自稱神明？三年前五號橋那晚沒淹死我，現在我連自己是誰、陳伯教我的每一個字都記得清清楚楚——你算什麼東西，也配威脅我？」',
          '那尊向來靠恐懼與執念為食的邪神顯然從沒遇過這種完全不把祂當一回事、還敢當面吐槽拆台的對手。黑影裡的嘶吼瞬間卡住、變得尖銳暴躁，屋內桌上的茶杯劇烈震顫，逼近門縫的腥臭潮氣企圖直接吞沒你的意識——可你連眉頭都沒皺一下，抓起工作台上陳伯留下的重型鐵焊烙鐵底座與那台裝滿實證的舊筆電電源線，腳步沒有半步後退，硬生生頂著那股幻象的寒氣往前踏出一步，把寫滿 `4455454C（DUEL）` 校驗碼與真名「謝宇辰／林宇辰／阿回」的開機自檢聲拉到最大，迎面一拳朝螢幕倒影裡那張無面輪廓狠狠砸下！',
          '「裝神弄鬼的玩意兒，給我滾出青嵐鎮！」伴隨一聲宛如陶器炸裂的巨響，空氣裡的腐藻寒氣與螢幕幻影徹底粉碎消散；同一時間，遠方防風林涵洞深處傳來一聲沉悶的坍塌聲，那尊聚集多年怨念的無面邪神竟被你憑著自身毫不畏懼的意志力硬生生擊潰瓦解，連一點殘渣都沒留下。幾分鐘後，門口的銅風鈴清脆作響，宋小雨推門進來時正好看到天邊徹底放晴，清晨六點的陽光筆直照進店裡，桌上印表機正吐出當年 2022–2023 年成績竄改與黑箱名單的完整比對鐵證。',
          '她先是愣住，隨即望著你這副絲毫沒被詭異事端嚇到、甚至還順手泡起熱茶的模樣忍不住笑了出來：「林宇辰，你這副天不怕地不怕的脾氣真是一點都沒變……連那種怪物都被你氣到直接消失了嗎？」你把團體照擦乾淨擺回檯燈旁，拿起車鑰匙朝她挑眉：「走吧，今天一次把 2023 年那份公道討回來，順便請警方去掃一下防風林裡那堆碎泥巴。等忙完這陣子，我們再堂堂正正重新比一場！」',
        ],
        epilogueNote: '恭喜達成真結局！你徹底找回完整身分，面對邪神威脅絲毫不以為意、直接反嗆並靠自己的力量擊敗了祂。',
      },
    },
  },
  'zh-Hans': {
    finalNight: {
      imageAlt: '最后一夜清晨微亮的工作室与雨窗',
      kicker: '最后一夜 · 第七夜破晓前问答',
      timeStamp: '05:40 AM · 雨声将歇',
      title: '「你现在，知道自己是谁了吗？」',
      stepIndicator: (step, total) => `身份确认问答 · 第 ${step} / ${total} 问`,
      backStepBtn: '回到上一问',
      steps: {
        q1: {
          id: 'q1',
          stepNumber: 1,
          speakerLabel: '最后一夜的追问',
          context:
            '清晨五点四十分，第七夜的梦境仍在视网膜上微微发烫。工作台上那台 2023 年进水旧笔记本发出微弱的风扇转动声，窗外雨雾却像潮水般贴上玻璃，仿佛有个等了三年的声音正在门外追问。',
          question:
            '「七天了——你翻遍了旧报、论坛怪谈、邮箱与每夜反复出现的梦境。在天亮以前告诉我，你现在终于知道『你自己』到底是谁了吗？」',
          choices: [
            {
              id: 'q1-lost',
              label:
                '「我还是不知道……那些名字、年份与论坛里的诡异供奉贴文拼起来太像别人的故事了，我分不清自己究竟是谁。」',
              endingId: 'bad_1',
            },
            {
              id: 'q1-integrated',
              label:
                '「我知道。我是曾在青岚高中高二三班就读、从『谢宇辰』改姓为『林宇辰』的少年——也是后来被陈伯救起、守着这间店铺三年的『阿回』。」',
              nextStep: 'q2',
            },
            {
              id: 'q1-ahhui-only',
              label:
                '「我只是『阿回』，旧街巷弄里修电脑的店主。三年前那个高中生早就消失在那晚的暴雨与潮声里了，过去是谁已经不重要。」',
              endingId: 'bad_2',
            },
          ],
        },
        q2: {
          id: 'q2',
          stepNumber: 2,
          speakerLabel: '五号桥边的回声',
          context:
            '当你亲口念出这三个交叠的名字时，空气里潮湿压抑的腥咸气息忽然剧烈翻涌。紧接着，2023 年 10 月 14 日暴雨夜里，溪水暴涨与涵洞红蜡烛的记忆撞进脑海。',
          question:
            '「你终于肯唤回自己的名字了。那么你还记得——2023 年 10 月 14 日那个狂风暴雨的夜晚，你为什么会全身湿透、重伤倒在防风林路边吗？」',
          choices: [
            {
              id: 'q2-fight',
              label:
                '「因为我为了抢回全国赛名额和宋小雨在五号桥头起争执，两人在护栏边推挤冲突才跌进河里。」',
              endingId: 'bad_3',
            },
            {
              id: 'q2-rescue',
              label:
                '「因为宋小雨为了替遭暗箱顶替且被诬陷退学的好友讨公道而追查旧档、被人与邪神信徒盯上；我们约在旧车站见面，途中她在五号桥边滑落溪水，我跳下去把她拖上岸后才力竭昏倒失忆。」',
              nextStep: 'q3',
            },
            {
              id: 'q2-solo',
              label:
                '「我那时刚改完姓、又讨厌校内排名压力，只记得自己在暴雨夜独自骑车离家出走，经过五号桥时摔伤撞到头。」',
              endingId: 'bad_4',
            },
          ],
        },
        q3: {
          id: 'q3',
          stepNumber: 3,
          speakerLabel: '祭坛阴影与抉择',
          context:
            '旧笔记本硬盘深处的 `4455454C（DUEL）` 审计铁证、与论坛里那群在防风林排水涵洞点着红蜡烛供奉「潮声无面邪神」并靠邪神祭坛招揽交易的诡异记录，同时摊开在你眼前。',
          question:
            '「你已经想起自己、宋小雨与 2023 年的那场黑箱——也看清防风林涵洞里那座靠绝望与邪念滋长的『邪神祭坛』一直没有消失。天亮之前，你打算怎么做？」',
          choices: [
            {
              id: 'q3-report',
              label:
                '「先把防风林涵洞的邪神神龛坐标、红蜡烛祭坛照片与论坛里的神秘招揽账号全部整理举报给警方与相关部门！先把神龛拆掉、让镇上不要再有人继续供奉它，这样至少能换回一段平静日子。」',
              endingId: 'good',
            },
            {
              id: 'q3-confront',
              label:
                '「只靠举报拆几尊泥像根本治标不治本。我想起自己是谁了，也拿回了 `4455454C（DUEL）` 的铁证——不管暗处藏着什么装神弄鬼的邪神或共犯，我都不会躲，我要直接正面面对。」',
              nextStep: 'q4',
            },
          ],
        },
        q4: {
          id: 'q4',
          stepNumber: 4,
          speakerLabel: '无面邪神的现身威胁',
          context:
            '话音刚落，店内所有日光灯管同时暗灭，旧笔记本屏幕渗出浑浊的溪水倒影与刺耳电流杂音。一股带着铁锈与腐藻腥气的巨大压迫感从涵洞方向铺天盖地压进工作室——那个寄宿在青岚镇雨水与人们贪念里、接受匿名供奉的「潮声无面邪神」张开了没有五官的阴影轮廓，低沉嘶哑的威胁直接在你脑海炸开：',
          question:
            '『记起来又如何……凡人林宇辰、谢宇辰、阿回。这座小镇靠我改运、靠我吞掉痛苦的人多得是。现在把记忆与旧笔记本交出来滚回遗忘里，否则我让你和宋小雨再也走不出五号桥的水底！』',
          choices: [
            {
              id: 'q4-submit',
              label:
                '「……住手！别动宋小雨也别毁了陈伯留下的店……如果忘掉一切就能让它退去，我照做就是了……」',
              endingId: 'bad_5',
            },
            {
              id: 'q4-roast',
              label:
                '「少在那边装神弄鬼威胁我了。我都想起自己是谁了，会怕你？一个只敢躲在下水道涵洞骗几根红蜡烛、靠别人恐惧壮胆的泥巴虫，也敢在老子面前自称神明？有种从屏幕里滚出来，看我不靠自己这双手把你拆个稀巴烂！」',
              endingId: 'true',
            },
          ],
        },
      },
    },
    outcomes: {
      bad_1: {
        id: 'bad_1',
        tier: 'bad',
        shortSlotLabel: '坏结局 01',
        tierLabel: '坏结局 01 / 05',
        kicker: '坏结局 01 / 05 · 记忆未能拼合',
        title: '雾中的空白铭牌',
        subtitle: '在天亮前承认自己仍无法拼出自己是谁，选择停留在迷雾里。',
        paragraphs: [
          '你望着终端里反复闪烁的姓氏变动记录与论坛怪谈旧帖，却只觉得那些字句像是一场与自己无关的漫长幻觉。太多次在梦里溺水的窒息感与隐约传来的湿冷潮声让你再也撑不住，终于轻声说出：「我还是不知道自己是谁。」',
          '话音刚落，工作台上的旧笔记本屏幕啪地一声暗了下去，所有未保存的调查草稿在凌晨系统定时任务下自动清空。早上九点，卷帘门外传来规律的敲门声——一名戴着鸭舌帽、撑着黑伞的女子安静付清了数据救援费用，抱起擦拭干净的笔记本转身离去，从头到尾没有掀开帽檐。',
          '你站在柜台后看着那张空白的收据存根，总觉得漏掉了某个极其重要的人名；而往后无数个下着东北季风雨的夜晚，你依然会在凌晨三点半惊醒，却再也想不起 203 教室里曾经有人与你并肩坐过。',
        ],
        epilogueNote: '分支提示：在第一问确认并整合你过去与现在的完整三重身份。',
      },
      bad_2: {
        id: 'bad_2',
        tier: 'bad',
        shortSlotLabel: '坏结局 02',
        tierLabel: '坏结局 02 / 05',
        kicker: '坏结局 02 / 05 · 拒绝过去',
        title: '只属于 2026 的修理工',
        subtitle: '宁愿只做老街的阿回，亲手将 2023 年之前的自己格式化。',
        paragraphs: [
          '你盯着陈伯生前留下的示波器与旧工具箱，摇了摇头：「过去那个名字和校务系统里的分数都太沉重了。我只是陈伯捡回来的阿回，过去是谁早就无关紧要。」',
          '天亮后，你刻意把送修笔记本里残留的个人缓存彻底覆写抹除，只交还了对方指定救援的工作分区。当宋小雨在黄昏时分推开玻璃门，看见你用完全礼貌却毫无波澜的陌生店员语气递出收据时，她指尖微微一颤，终究只是轻轻点头接过电脑，没有多说一句话。',
          '风铃在她离开后响了很久才停下。你守住了老街这间安稳的小店，也确实再也没有做过落水的噩梦——只是偶尔替学生重装系统、听见外头放学铃声或涵洞水声响起时，胸口总像缺了一块再也写不进去的空白扇区。',
        ],
        epilogueNote: '分支提示：不要逃避陈伯一直提醒你追寻的那段真实来历。',
      },
      bad_3: {
        id: 'bad_3',
        tier: 'bad',
        shortSlotLabel: '坏结局 03',
        tierLabel: '坏结局 03 / 05',
        kicker: '坏结局 03 / 05 · 误信流言',
        title: '被误读的对决',
        subtitle: '把并肩救人的雨夜误认成争夺名额的冲突，让猜忌毁了重逢。',
        paragraphs: [
          '虽然想起了谢宇辰与林宇辰的名字，可你脑海里残留的只有「敌人」、「竞赛争议」与「桥边失踪」等破碎字眼，让你误以为那晚你们是为了全国赛名单在五号桥边爆发争执才双双坠河。',
          '当宋小雨冒着清晨微雨走进店里、想亲口确认你是否想起当晚时，你先一步把从论坛与旧报搜来的猜测全盘说出口，语气冷硬地质问她当年是不是为了名次才约自己出去。她愣在原地望着你许久，眼眶慢慢红了起来，却一句辩解也没有说，只是把原本拿在手里的团体照默默收回大衣口袋。',
          '「原来在你记忆里，我们最后还是只剩下输赢啊……」她撑开黑伞走进清晨的车流里。几天后你翻开还没关掉的审计报告底层，才后知后觉看见她当年替好友抱不平与你跳下溪水救人的记录——可惜门口的伞影早已消失在雨雾尽头。',
        ],
        epilogueNote: '分支提示：重温第六夜梦境、QMail 信件与机房审计报告里她真正的动机与落水真相。',
      },
      bad_4: {
        id: 'bad_4',
        tier: 'bad',
        shortSlotLabel: '坏结局 04',
        tierLabel: '坏结局 04 / 05',
        kicker: '坏结局 04 / 05 · 遗忘彼此',
        title: '少了一只手的雨夜',
        subtitle: '只记得自己淋雨摔伤，彻底忘了你曾为了谁毫不犹豫跳进河里。',
        paragraphs: [
          '你想起了改姓时的孤单与对分数排名的厌倦，却唯独把五号桥边另一个人的身影从记忆里抹了个干净。你对着空白墙面自言自语，只当自己当年是一时冲动骑车离家才在雨夜摔断前程。',
          '隔天一早，你主动拿着学籍记录去向警局与校方更正失踪与休学备案，办完一切后觉得整个人轻松了许多；可回到店里看见那台永远没人来领回的 2023 年旧笔记本时，心头却莫名发慌。其实宋小雨清晨就曾站在对街走廊下远远望着你，见你独自锁门去办手续、仿佛世界里从来没有过她这个人，便默默把笔记本留作最后的纪念转身离开。',
          '你找回了自己的姓名与年龄，却再也不知道为什么每次看见旧车站的钟停在三点半时，手心总会传来仿佛曾死死攥住谁手腕的幻痛。',
        ],
        epilogueNote: '分支提示：你冲向五号桥与翻过护栏，并不是为了逃跑，而是为了救谁？',
      },
      bad_5: {
        id: 'bad_5',
        tier: 'bad',
        shortSlotLabel: '坏结局 05',
        tierLabel: '坏结局 05 / 05',
        kicker: '坏结局 05 / 05 · 屈服于威胁',
        title: '泥像前的低头',
        subtitle: '在无面邪神的恐怖威胁下退缩，再次亲手埋葬了刚找回的自己与勇气。',
        paragraphs: [
          '看着屏幕里倒映出的无面黑影与逼近门缝的腥臭潮气，刚找回记忆的你还是被死亡与失去一切的威胁击溃了意志。你颤抖着按下电源键强制格式化整块磁盘，嘴里只求这股阴寒赶快退去。',
          '屏幕里的黑影发出一声满意却刺耳的潮水笑声，缓缓缩回雨雾之中。当天上午宋小雨推门进来时，看见你坐在断电的工作台前眼神空洞、亲手把写着『4455454C（DUEL）』与旧案线索的磁盘丢进碎纸机，她伸手想拉住你却只碰到一双冰冷得像被淹过一次的手。',
          '这间店虽然暂时保住了，宋小雨却被你死死挡在门外。从那天起，青岚镇夜晚的风声里多了一丝甩不掉的潮湿回音——你亲手把主导权交给了那个连真身都不敢露的怪物，也让 2023 年的冤屈永远沉在溪底。',
        ],
        epilogueNote: '分支提示：面对第四问邪神的威胁时不要退缩！既然已经想起自己是谁，就直接硬气反呛并击溃它。',
      },
      good: {
        id: 'good',
        tier: 'good',
        shortSlotLabel: '好结局',
        tierLabel: '好结局',
        kicker: '好结局 · 举报神龛与暂时的和平',
        title: '拆毁祭坛后的宁静季节',
        subtitle: '整理邪神供奉线索匿名举报，拆除神龛后镇上迎来了一段无人供奉的平静时光。',
        paragraphs: [
          '天一亮，你便将这几天从新闻、青岚高中匿名论坛以及 2023 年涵洞目击串里拼凑出的所有证据——包含防风林排水涵洞的坐标、红蜡烛无面泥像祭坛记录，以及在社团版与校园版私信招揽学生祭拜的异常账号清册——全数匿名举报给镇公所、警方与学校保卫科。',
          '两天后，地方新闻刊出警方与环卫队联手查处防风林涵洞违建与迷信聚众案的消息：那尊令人作呕的无面泥像被铁锤敲碎清运，几名在论坛散布「供奉改运」的怪账号与幕后成年人也被带回警局约谈法办。消息传开后，校园里原本隐隐浮动的诡异耳语顿时销声匿迹，再也没有人敢在半夜偷偷摸去涵洞点红蜡烛供奉邪神。',
          '宋小雨周末提着热豆浆走进店里，看着窗外难得放晴的老街叹了口气：「神龛拆掉之后，这阵子大家总算不用提心吊胆了，连五号桥那边的风听起来都干净很多。」你们没有再深挖更深处的东西，选择在这份失而复得的安稳里重新开始平凡日常——只是偶尔在深夜关卷帘门时，你仍会隐约觉得那股藏在雨云深处的窥视感只是暂时挨饿退散，镇上的和平虽然回来了一段时间，却不知在几年后会不会又有人点起第一根蜡烛。',
        ],
        epilogueNote: '好结局已收录！提示：若在第三问选择不逃避也不止步于举报，而是正面迎接第四问的邪神威胁、对它不以为意并亲手回呛击败它，将能达成「真结局」。',
      },
      true: {
        id: 'true',
        tier: 'true',
        shortSlotLabel: '真结局',
        tierLabel: '真结局',
        kicker: '真结局 · 觉醒自我与亲手击溃邪神',
        title: '泥像碎裂之日，破晓重逢',
        subtitle: '想起自己是谁后完全不以为意、当面狠呛无面邪神，并靠自己的力量彻底击败它与还原真相。',
        paragraphs: [
          '面对那足以让普通人当场崩溃的阴森威压与洪水幻象，你只是把旧笔记本屏幕调亮、靠在椅背上冷笑一声。你连语调都懒得抬高，对着黑影里张牙舞爪的无面轮廓直接呛声：「一个连脸都长不出来的下水道泥巴怪物，靠几个人点根破蜡烛、偷点考试运气就敢出来自称神明？三年前五号桥那晚没淹死我，现在我连自己是谁、陈伯教我的每一个字都记得清清楚楚——你算什么东西，也配威胁我？」',
          '那尊向来靠恐惧与执念为食的邪神显然从没遇过这种完全不把它当一回事、还敢当面吐槽拆台的对手。黑影里的嘶吼瞬间卡住、变得尖锐暴躁，屋内桌上的茶杯剧烈震颤，逼近门缝的腥臭潮气企图直接吞没你的意识——可你连眉头都没皱一下，抓起工作台上陈伯留下的重型铁焊烙铁底座与那台装满实证的旧笔记本电源线，脚步没有半步后退，硬生生顶着那股幻象的寒气往前踏出一步，把写满 `4455454C（DUEL）` 校验码与真名「谢宇辰／林宇辰／阿回」的开机自检声拉到最大，迎面一拳朝屏幕倒影里那张无面轮廓狠狠砸下！',
          '「装神弄鬼的玩意儿，给我滚出青岚镇！」伴随一声宛如陶器炸裂的巨响，空气里的腐藻寒气与屏幕幻影彻底粉碎消散；同一时间，远方防风林涵洞深处传来一声沉闷的坍塌声，那尊聚集多年怨念的无面邪神竟被你凭着自身毫不畏惧的意志力硬生生击溃瓦解，连一点残渣都没留下。几分钟后，门口的铜风铃清脆作响，宋小雨推门进来时正好看到天边彻底放晴，清晨六点的阳光笔直照进店里，桌上打印机正吐出当年 2022–2023 年成绩篡改与黑箱名单的完整比对铁证。',
          '她先是愣住，随即望着你这副丝毫没被诡异事端吓到、甚至还顺手泡起热茶的模样忍不住笑了出来：「林宇辰，你这副天不怕地不怕的脾气真是一点都没变……连那种怪物都被你气到直接消失了吗？」你把团体照擦干净摆回台灯旁，拿起车钥匙朝她挑眉：「走吧，今天一次把 2023 年那份公道讨回来，顺便请警方去扫一下防风林里那堆碎泥巴。等忙完这阵子，我们再堂堂正正重新比一场！」',
        ],
        epilogueNote: '恭喜达成真结局！你彻底找回完整身份，面对邪神威胁丝毫不以为意、直接反呛并靠自己的力量击败了它。',
      },
    },
  },
  en: {
    finalNight: {
      imageAlt: 'Dawn breaking outside the rain-streaked repair shop window',
      kicker: 'THE FINAL NIGHT · PRE-DAWN INTERROGATION',
      timeStamp: '05:40 AM · RAIN EASING',
      title: '"Do You Know Who You Really Are Now?"',
      stepIndicator: (step, total) => `Final Night · Question ${step} of ${total}`,
      backStepBtn: 'Previous Question',
      steps: {
        q1: {
          id: 'q1',
          stepNumber: 1,
          speakerLabel: 'Voice in the Final Dream',
          context:
            'At 5:40 AM, fragments of the seventh dream still burn behind your eyes. On the bench, the water-damaged 2023 laptop hums softly while coastal fog presses against the glass—carrying a voice that has waited three years outside.',
          question:
            '"Seven days have passed—you combed through old newspapers, eerie forum sightings, emails, and sleepless dreams. Before dawn breaks, tell me: do you finally know who you really are?"',
          choices: [
            {
              id: 'q1-lost',
              label:
                '"I still don’t know… Those names, dates, and creepy altar posts read like someone else’s nightmare. I can’t piece myself together."',
              endingId: 'bad_1',
            },
            {
              id: 'q1-integrated',
              label:
                '"I do. I was Xie YuChen, renamed Lin YuChen in Class 2-3 at Qinglan High—and now I’m Ah-Hui, the boy Old Chen saved three years ago."',
              nextStep: 'q2',
            },
            {
              id: 'q1-ahhui-only',
              label:
                '"I’m only Ah-Hui, the alley repairman. Whoever that high school student was vanished in the flood three years ago—it doesn’t matter anymore."',
              endingId: 'bad_2',
            },
          ],
        },
        q2: {
          id: 'q2',
          stepNumber: 2,
          speakerLabel: 'Echoes at Bridge #5',
          context:
            'The moment you speak all three names aloud, the briny damp chill in the room violently churns. Memories of the October 14, 2023 typhoon storm—rising creek waters and red candles inside the windbreak culvert—rush straight back.',
          question:
            '"You finally reclaimed your name. Then tell me—do you remember why you collapsed injured and drenched beside the windbreak road on October 14, 2023?"',
          choices: [
            {
              id: 'q2-fight',
              label:
                '"Song XiaoYu and I argued over national contest spots at Bridge #5—we shoved each other by the guardrail and fell into the river."',
              endingId: 'bad_3',
            },
            {
              id: 'q2-rescue',
              label:
                '"Song XiaoYu drew dangerous attention chasing tampered logs for her framed best friend—from both school insiders and the culvert shrine followers. We arranged to meet at the Old Station, she slipped into the flooded creek near Bridge #5, and I jumped in to haul her ashore before collapsing."',
              nextStep: 'q3',
            },
            {
              id: 'q2-solo',
              label:
                '"Stressed by my surname change and school pressure, I biked away from home alone in the storm and crashed near Bridge #5."',
              endingId: 'bad_4',
            },
          ],
        },
        q3: {
          id: 'q3',
          stepNumber: 3,
          speakerLabel: 'Shadow of the Cult Altar',
          context:
            'Two truths lie side by side on your workbench: the `4455454C (DUEL)` audit proof of the 2023 contest cover-up, and the creepy forum threads pointing to the "Faceless Tide Deity" shrine inside the windbreak culvert where people burn red candles in secret.',
          question:
            '"Now that you remember yourself, Song XiaoYu, and the 2023 scandal—and see that the culvert shrine feeding on fear and desperation is still standing—what will you do before sunrise?"',
          choices: [
            {
              id: 'q3-report',
              label:
                '"Compile the culvert altar coordinates, cult flyer clues, and the shady recruiting accounts and report them anonymously to the police and town hall! Tear down the shrine so nobody keeps worshipping that thing, and buy the town some peace."',
              endingId: 'good',
            },
            {
              id: 'q3-confront',
              label:
                '"Just reporting a mud statue won’t end it for good. I remember who I am now, and I’ve recovered `4455454C (DUEL)`. Whether it’s corrupt officials or some cursed entity lurking in the drain, I’m facing it head-on."',
              nextStep: 'q4',
            },
          ],
        },
        q4: {
          id: 'q4',
          stepNumber: 4,
          speakerLabel: 'Threat of the Faceless Tide Deity',
          context:
            'Instantly every fluorescent tube in the shop snaps dark. Muddy floodwater ripples across the laptop screen amid shrieking static, and an oppressive stench of rusted iron and rotting kelp floods the room. A towering, faceless silhouette coalesces out of the drain shadow—the "Faceless Tide Deity" fed by years of secret offerings—hissing straight into your skull:',
          question:
            '"So you remembered your names, mortal—Lin YuChen, Xie YuChen, Ah-Hui. Half this town trades pain and luck at my altar. Wipe your memory and hand over the laptop now, or I drown your shop and drag both you and Song XiaoYu beneath Bridge #5 forever!"',
          choices: [
            {
              id: 'q4-submit',
              label:
                '"…Stop! Don’t touch Song XiaoYu or destroy Old Chen’s shop… If erasing everything makes it leave, I’ll obey…"',
              endingId: 'bad_5',
            },
            {
              id: 'q4-roast',
              label:
                '"Quit the cheap haunted-house act—you think I’m scared of you now that I remember who I am? A mud parasite hiding in a storm drain begging teenagers for red candles calls itself a god? Crawl out of that screen right now and watch me smash you to pieces with my own two hands!"',
              endingId: 'true',
            },
          ],
        },
      },
    },
    outcomes: {
      bad_1: {
        id: 'bad_1',
        tier: 'bad',
        shortSlotLabel: 'Bad Ending 01',
        tierLabel: 'Bad Ending 01 / 05',
        kicker: 'BAD ENDING 01 / 05 · UNSOLVED SELF',
        title: 'Blank Nameplate in the Fog',
        subtitle: 'Admitting you still cannot connect your fragments before dawn.',
        paragraphs: [
          'Staring at surname logs and creepy archived posts flickering across the screen, they read like someone else’s distant nightmare. Exhausted by drowning dreams and the faint sound of dark tidewater, you whisper: "I still don’t know who I am."',
          'The 2023 laptop screen snaps dark, wiping unsaved notes in a pre-dawn cleanup cycle. At 9:00 AM, a hooded woman beneath a black umbrella silently pays the recovery fee, picks up the wiped machine without lifting her brim, and vanishes down the street.',
          'Looking down at the blank receipt stub, an ache tells you a vital name just slipped away forever—and every rainy night after, you keep waking at 03:30 without knowing who sat beside you in Lab 203.',
        ],
        epilogueNote: 'Branch Hint: Acknowledge and unify all three layers of your identity in Question 1.',
      },
      bad_2: {
        id: 'bad_2',
        tier: 'bad',
        shortSlotLabel: 'Bad Ending 02',
        tierLabel: 'Bad Ending 02 / 05',
        kicker: 'BAD ENDING 02 / 05 · ERASED PAST',
        title: 'Repairman of 2026 Only',
        subtitle: 'Formatting away your pre-2023 identity to stay safely as Ah-Hui.',
        paragraphs: [
          'Looking at Old Chen’s weathered oscilloscope, you shake your head: "The old names and contest scores are too heavy. I’m just Ah-Hui—who I was before 2023 doesn’t matter."',
          'By daylight, you overwrite the hidden cache partition so only sterile work files remain. When Song XiaoYu steps inside at dusk and hears your polite, stranger’s voice reciting the repair invoice, her fingers tremble slightly before she nods once and leaves without a word.',
          'You keep your quiet shop and never dream of floodwater again—yet whenever dismissal bells or culvert runoff echo down the lane, an unmountable empty sector aches inside your chest.',
        ],
        epilogueNote: 'Branch Hint: Do not discard the past Old Chen always told you to reclaim.',
      },
      bad_3: {
        id: 'bad_3',
        tier: 'bad',
        shortSlotLabel: 'Bad Ending 03',
        tierLabel: 'Bad Ending 03 / 05',
        kicker: 'BAD ENDING 03 / 05 · MISREAD MOTIVE',
        title: 'The Misread Duel',
        subtitle: 'Mistaking a desperate rescue for a violent quarrel over rankings.',
        paragraphs: [
          'You remember your name, yet tangled fragments of "rival" and "contest dispute" convince you that you and Song XiaoYu fought over national spots at Bridge #5 before falling in.',
          'When she walks in through the morning drizzle hoping you remember, you lay out those bitter accusations before she can speak. She freezes, eyes reddening slowly, offers no defense, and quietly slips the Class 2-3 group photo back inside her coat pocket.',
          '"So in your memories, we’re still only about winning and losing…" She disappears under her black umbrella into traffic. Days later you reread the bottom of the audit report and realize she fell while seeking justice for her friend—and you jumped in to save her—long after the street outside falls empty.',
        ],
        epilogueNote: 'Branch Hint: Revisit Night 6, QMail, and the MIS Audit Report for her real motive.',
      },
      bad_4: {
        id: 'bad_4',
        tier: 'bad',
        shortSlotLabel: 'Bad Ending 04',
        tierLabel: 'Bad Ending 04 / 05',
        kicker: 'BAD ENDING 04 / 05 · FORGOTTEN HAND',
        title: 'A Solitary Fall',
        subtitle: 'Remembering your own storm crash while erasing the person you saved.',
        paragraphs: [
          'You recall the loneliness of changing surnames and hating school rankings—yet erase the second figure at Bridge #5 completely, assuming you simply crashed while running away alone.',
          'You march down to file missing-person and school updates by yourself, feeling strangely light until you return to an unclaimed 2023 laptop sitting cold on your bench. Across the street earlier that morning, Song XiaoYu watched you walk out as if she had never existed—and left the machine behind as a quiet farewell.',
          'You got your legal name back, yet never understand why your palm still cramps whenever you pass a clock stopped at 03:30, as if clutching someone’s wrist in dark water.',
        ],
        epilogueNote: 'Branch Hint: Remember who you dove into Bridge #5 to rescue that night.',
      },
      bad_5: {
        id: 'bad_5',
        tier: 'bad',
        shortSlotLabel: 'Bad Ending 05',
        tierLabel: 'Bad Ending 05 / 05',
        kicker: 'BAD ENDING 05 / 05 · BOWED TO THREATS',
        title: 'Knelt Before the Mud Idol',
        subtitle: 'Cowering before the evil deity’s threats and burying your newfound courage.',
        paragraphs: [
          'Staring at the faceless shadow rippling across your monitor and the stinking tidewater seeping under the shutter, fear of losing everything snaps your resolve. Hands shaking, you hold down the power button and force-wipe the recovered drive, begging the cold presence to leave.',
          'A satisfied, rattling chuckle like stones grinding in surf fades back into the rain. When Song XiaoYu opens the shop door later that morning, she finds you sitting motionless behind a dead bench after feeding the printed `4455454C (DUEL)` checksums into the paper shredder—your hand ice-cold when she reaches out.',
          'Your shop stays standing, yet you shut her outside in the drizzle. From that night on, Qinglan’s coastal wind carries a damp whisper you can never shake—having surrendered your will to a drain-dwelling parasite, leaving 2023’s injustice buried beneath the creek.',
        ],
        epilogueNote: 'Branch Hint: Do not flinch at the Evil Deity’s threats in Question 4—stand your ground, roast it, and defeat it yourself.',
      },
      good: {
        id: 'good',
        tier: 'good',
        shortSlotLabel: 'Good Ending',
        tierLabel: 'Good Ending',
        kicker: 'GOOD ENDING · CULT REPORTED, PEACE FOR A TIME',
        title: 'Quiet Season After the Shrine Fell',
        subtitle: 'Reporting the cult altar clears out the worshippers, bringing a peaceful stretch without rituals.',
        paragraphs: [
          'At daybreak, you compile every clue gathered from local news, Qinglan High’s forums, and the 2023 culvert sightings—exact drainage coordinates, notes on the red-candle Faceless Idol altar, and the list of suspicious accounts DMing stressed students—and submit an anonymous tip to Town Hall and local police.',
          'Two days later, Qinglan Daily reports a joint police and sanitation raid inside the windbreak drainage culvert: the grotesque mud idol is smashed and hauled away, and several organizers behind the "trade luck" cult flyers are brought in for questioning. Overnight, campus rumors dry up completely; for a long, welcome stretch afterward, nobody dares creep back into the culvert with red candles to worship the evil deity.',
          'Song XiaoYu drops by over the weekend with two cups of hot soy milk, exhaling softly as rare sunlight warms Old Street: "With that shrine gone, people can finally sleep without looking over their shoulders—even the breeze by Bridge #5 feels clean again." You both let the rest lie quiet and enjoy normal days together—yet sometimes while locking the shutter late at night, you sense the presence in the storm clouds only starved and pulled back for now, leaving Qinglan peaceful for a time until someone years from now lights another candle.',
        ],
        epilogueNote: 'Good Ending unlocked! Hint: Choose to confront the hidden threat in Question 3, stay unfazed in Question 4, roast the Evil Deity, and defeat it yourself to reach the True Ending.',
      },
      true: {
        id: 'true',
        tier: 'true',
        shortSlotLabel: 'True Ending',
        tierLabel: 'True Ending',
        kicker: 'TRUE ENDING · UNFAZED, ROASTED & VANQUISHED',
        title: 'When the Mud Idol Shattered at Dawn',
        subtitle: 'Remembering everything, staying completely unfazed, roasting the evil deity to its face, and defeating it with your own strength.',
        paragraphs: [
          'Staring straight into the floodwater illusion and crushing static meant to break a mortal’s sanity, you simply turn up your screen brightness, lean back in your chair, and scoff. Without raising your heartbeat by a single pulse, you roast the towering faceless shadow right to its nonexistent face: "A sewer mud-slug that can’t even grow eyes—begging teenagers for cheap red candles and stolen test luck—has the nerve to call itself a god? Bridge #5 couldn’t drown me three years ago, and now I remember every name and every lesson Old Chen taught me. What kind of pathetic parasite threatens someone from inside a wet monitor?"',
          'Fed for years on panic and guilty secrets, the Faceless Tide Deity has clearly never met a target this utterly unfazed—let alone one mocking it mid-haunting. Its roar fractures into furious static; teacups rattle across the bench as freezing briny fog surges toward your chest. Yet you don’t flinch an inch. Grabbing Old Chen’s heavy soldering-iron steel base in one hand and snapping the laptop’s verified startup chime to max volume with `4455454C (DUEL)` and all three names—Xie YuChen, Lin YuChen, Ah-Hui—blaring across the room, you step forward through the chill and drive your fist straight through the distorted reflection!',
          '"Take your cheap horror act and get out of Qinglan!" A crack like shattering fired clay tears through the air; the rot-smelling fog implodes into nothingness as a distant muffled collapse echoes from the windbreak culvert—you didn’t wait for anyone else to rescue you, tearing the entity apart through sheer grit and recovered selfhood alone. Minutes later, the brass wind chime sings above the door as Song XiaoYu steps into clear 6:00 AM sunlight while your printer spools out the unassailable 2022–2023 grade-tampering diffs.',
          'She freezes in the doorway, then breaks into a bright laugh at the sight of you casually brewing hot tea after obliterating an urban-legend horror: "Lin YuChen, that fearless temper of yours didn’t change a bit… did you actually scare a whole cult monster off the map?" You wipe the Class 2-3 photo clean beneath your desk lamp and toss your bike keys in the air: "Come on—today we give your friend her name back in daylight, and let the cops sweep up whatever broken mud is left in the culvert. Once that’s settled, you owe me a fair rematch!"',
        ],
        epilogueNote: 'True Ending achieved! You reclaimed your identity, laughed off the Evil Deity’s threats, roasted it to its face, and defeated it by your own strength.',
      },
    },
  },
};
