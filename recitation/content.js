'use strict';

const recitationChunkSource = `
turn|turn out to be|结果发现是|turn out to be + 名词或形容词|回顾原先预期与实际结果|The shorter route turned out to be slower.|The missing charge turned out to be a duplicate.|It turned out be easy.|It turned out to be easy.
worth|be worth doing|值得做|be worth + -ing / 名词|判断花时间做某事有没有价值|It's worth comparing both transport options.|The repaired coat is worth keeping.|It is worth to ask.|It is worth asking.
make|make a point of|特意、坚持做|make a point of + -ing|说出主动培养的行为|I make a point of naming the action owner.|She made a point of thanking the driver.|I make a point to checking.|I make a point of checking.
leave|leave room for|为……留出余地|leave room for + 名词 / -ing|给意外、调整或反馈留空间|The schedule leaves room for a second test.|Leave room for questions after each talk.|Leave room to changes.|Leave room for changes.
end|end up doing|最后却做了|end up + -ing / 介词短语|叙述发生了原来没料到的转变|We ended up taking a taxi.|I ended up keeping the repaired bag.|We ended up to wait outside.|We ended up waiting outside.
rather|would rather|宁愿|would rather + 原形 + than + 原形|清楚表达取舍而不命令别人|I'd rather wait than buy the wrong size.|I'd rather pay for a sample than commit early.|I would rather to wait.|I would rather wait.
keep|keep track of|跟踪、记录|keep track of + 名词 / 间接疑问|建立日志或跟踪进度|I keep track of offers in one sheet.|A shared calendar helps us keep track of shifts.|Keep track about the dates.|Keep track of the dates.
fit|fit into|能放进、能适应|fit into + 空间或计划|讨论设备安装或日程安排|Will the crate fit into your van?|A short phone call will fit into my lunch break.|It fits to my schedule.|It fits into my schedule.
check|double-check|再核对|double-check + 名词 / that 从句|发货、付款或明确预约前消除失误|Can you double-check the bank reference?|I double-checked that I had the right key.|Double check about the address.|Double-check the address.
clear|make it clear that|明确说明|make it clear + that 从句|消除沟通歧义|Make it clear that freight is separate.|She made it clear that the room closes at six.|Make clear it that the fee is optional.|Make it clear that the fee is optional.
reach|reach out to|主动联系|reach out to + 人或机构|向合适的人主动求助或联络|I reached out to the venue manager.|We reached out to the customer before shipping.|I reached out the buyer.|I reached out to the buyer.
touch|get back to|回信、回复|get back to + 人 + 时间说明|承诺何时回复进度|I'll get back to you by Thursday.|Could you get back to me after the test?|I'll get back you soon.|I'll get back to you soon.
stick|stick to|坚持、按……执行|stick to + 名词 / -ing|维持计划或条件|Let's stick to the approved drawing.|I try to stick to a short evening routine.|We stick on the plan.|We stick to the plan.
pick|pick up|取、捡、顺手接|pick up + 名词；pick + 代词 + up|取快递、接人或拿物品|I'll pick up the book after work.|Can you pick me up at the station?|Could you pick up it?|Could you pick it up?
point|get to the point|直入重点|get to the point|简洁地陈述问题或请求|I got to the point and asked for a date.|In the summary, get to the point early.|Get into the point.|Get to the point.
depends|depend on|取决于|depend on + 名词 / whether 从句|用条件限制承诺或判断|The final cost depends on the destination.|Our trip depends on whether the path reopens.|The date depends of the tests.|The date depends on the tests.
due|be due to|预计按计划发生|be due to + 动词原形|预约、装运或活动时间表|The van is due to collect at three.|The results are due to arrive next week.|The van is due collect at three.|The van is due to collect at three.
mean|in the meantime|在此期间|in the meantime 作句首或句末状语|给出等待期间可以做的事|The sample arrives on Monday. In the meantime, review the drawing.|The hall is closed. Use the side entrance in the meantime.|In a meantime, I'll ask.|In the meantime, I'll ask.
cut|cut back on|减少用量或支出|cut back on + 名词 / -ing|主动减少不必要的消耗|I cut back on ordering lunch.|The office cut back on printing.|We cut back of plastic bags.|We cut back on plastic bags.
agree|agree on|商定、就……达成一致|agree on + 方案或内容|确定日期、费用或测试方法|We agreed on the scope before we priced it.|They agreed on a meeting point.|We agreed in a date.|We agreed on a date.
apart|tell apart|区分|tell + 两者 / 代词 + apart|区分相似物品、说法或版本|I can't tell these two keys apart.|The headings help readers tell confirmed dates and estimates apart.|I can tell apart them.|I can tell them apart.
come|come up with|想出、提出|come up with + 点子或方案|为限制条件寻找解法|Can you come up with a shorter route?|We came up with a cheaper packing solution.|We came up an idea.|We came up with an idea.
start|start with|从……开始|start with + 名词 / -ing|组织讲解、流程或学习步骤|Start with the customer's request.|I started with listing the names.|We started from to ask questions.|We started with asking questions.
account|take into account|纳入考虑|take + 名词 + into account / take into account + 名词|基于多条件做决定|The quote takes packaging into account.|Please take into account the evening bus schedule.|It takes account into the tax.|It takes the tax into account.
trade|a trade-off between|两项之间的取舍|there is / make + a trade-off between A and B|说明方案有得有失|There's a trade-off between speed and cost.|We made a trade-off between space and convenience.|A trade-off among speed or cost.|A trade-off between speed and cost.
evidence|point to|指向、提示某种可能|point to + 名词 / -ing|用事实指出解释，保留不确定性|The test results point to a loose connection.|The timing difference points to an outdated schedule.|The data point at an issue.（指推论）|The data point to an issue.
asfar|as far as I can tell|据我目前判断|as far as I can tell 作插入语|没掌握全部信息时给出当前看法|As far as I can tell, neither copy is signed.|The return was free, as far as I can tell.|As long as I can tell, it's fine.|As far as I can tell, it's fine.
clearup|clear up|澄清、解决混乱|clear up + 名词；clear + 代词 + up|处理误解或解释反常数字|One photo cleared up the confusion.|Can we clear it up in a quick call?|Can we clear up it?|Can we clear it up?
insteadof|instead of|而不是、替代|instead of + 名词 / -ing|对比两种行为|We took the train instead of driving.|Use a shared checklist instead of separate notes.|Instead of to drive, we walked.|Instead of driving, we walked.
provided|provided that|前提是|主句 + provided (that) + 从句|表达明确的条件|We can keep the price provided that the quantity stays the same.|You're welcome to borrow it provided that you bring it back today.|Provided to you pay today, we can ship.|Provided that you pay today, we can ship.
deal|deal with|处理、应对|deal with + 问题、人或职责|协作时明确责任|Rui deals with damaged deliveries.|I dealt with the first question before moving on.|She deals the problem.|She deals with the problem.
work|work out|弄清、算出、解决|work out + 名词或疑问从句|用信息分析或算账|We worked out how much each trip cost.|Can you work out which box arrived first?|I worked out about the cost.|I worked out the cost.
hold|hold off on|推迟做某事|hold off on + 名词 / -ing|等待核实结果再行动|Let's hold off on printing the labels.|I held off on ordering a second coat.|Please hold off to buy it.|Please hold off on buying it.
sit|sit down with|坐下来一起详谈|sit down with + 人|需要仔细过一遍问题或方案|I sat down with the inspector to review the report.|Let's sit down with the organiser before we reply.|I'll sit down to him.|I'll sit down with him.
raise|raise a concern|提出顾虑|raise a concern about + 事项|礼貌沟通潜在问题|The buyer raised a concern about noise.|I raised a concern about storing the parcel outside.|She rose a concern.|She raised a concern.
learn|learn the hard way|吃过亏才明白|learn/learned the hard way + that 可选|回顾失误并提炼经验|I learned the hard way that labels can fall off.|We learned the hard way to check the last bus.|I learned in the hard way.|I learned the hard way.
notice|notice how|留意如何或有什么变化|notice how + 陈述语序|指出值得关注的行为或变化|Notice how the tone changes in the reply.|I noticed how quietly the new fan ran.|Notice how does the tone change.|Notice how the tone changes.
bring|bring up|提出、提到|bring up + 名词；bring + 代词 + up|在交谈中引入话题|She brought up an earlier delivery option.|There was one more point, but I forgot to bring it up.|Please bring up it tomorrow.|Please bring it up tomorrow.
set|set aside|预留、留开|set aside + 数量 / 时间 / 资源|安排预算、备品或学习时间|Set aside fifteen minutes to check the sample.|We set aside two cartons for the test.|We setted aside two cartons.|We set aside two cartons.
comeacross|come across|偶然遇到、发现|come across + 人或物|叙事里的意外发现|I came across an old receipt in my coat.|We came across another version of the drawing.|I came across with a note.|I came across a note.
hand|hand over|交接、移交|hand over + 事项 + to + 人|工作移交及交付|She handed over the spare keys to me.|We'll hand the case over to the next shift.|We hand over to Leo the case.（中性顺序）|We hand the case over to Leo.
on|on the spot|当场|on the spot 作方式或时间状语|说明当场答复或解决|I couldn't quote a new price on the spot.|The shop repaired the clasp on the spot.|She made a decision at the spot.|She made a decision on the spot.
stand|stand out|显眼、突出|stand out + from / among|描述注意到的具体证据|One expense stood out in the report.|The red label stands out from far away.|The red label stands up from the others.|The red label stands out from the others.
own|on my own|独自、靠自己|on + 所有格 + own|讲述独立完成或独自生活|I moved the small table on my own.|She started the project on her own.|I went there by my own.|I went there on my own.
`;
globalThis.recitationChunks = Object.fromEntries(recitationChunkSource.trim().split('\n').map(line => {
  const [key, ...chunk] = line.split('|');
  return [key, chunk];
}));
globalThis.recitationLessons = {};

function registerRecitations(batch) {
  for (const block of batch.trim().split(/\n{2,}/)) {
    const [head, context, logic, pronunciation, p1, p2, p3, chunkIds, ...activities] = block.split('\n');
    const [id, category, level, title] = head.split('|');
    if (recitationLessons[id]) throw new Error('Duplicate recitation ' + id);
    recitationLessons[id] = {id,category,level,title,context,logic,pronunciation,
      paragraphs:[p1,p2,p3].map(line => line.split('~')),
      chunks:chunkIds.split(' '), exercises:activities.slice(0,5).map(line => line.split('~')),
      questions:activities.slice(5,8).map(line => line.split('~')), output:activities.slice(8)};
  }
}

registerRecitations(`
d1|daily|B1|The last half hour
生活日记。图书馆把预约留到周四六点，你下班后只剩半小时。联系主课取书场景。
原本的打算 → 发现截止时间 → 重新分配时间。用 would rather + 原形说明取舍。
重读 HALF HOUR 和 SIX。pick it UP 中 pick 与 it 连读，before six 前稍停。
I thought I could pick up my library book on the way home. Then I checked the message again and noticed that my hold expired at six, not at the end of the day. I had half an hour, and the bus was already late.~我原以为可以下班顺路取书。又看了一眼消息才发现，预约到六点就失效，并不是当天结束才失效。我只剩半小时，公交车还已经晚点了。
I'd rather miss my bus than lose the book I'd waited three weeks for, so I walked. The route turned out to be quicker than I expected. Now I make a point of checking both the date and the time. I also leave room for one small delay.~与其错过等了三周的书，我宁可不坐那班公交，于是走了过去。那条路比我想象的快。现在我会特意核对日期和时间，也会给小小的延误留出一点余地。
When I got there, the librarian still had the book behind the desk. She told me that another reader was waiting for it, which explained why the deadline mattered. On the way home, I worked out how much time I could save by putting both details in my calendar as soon as a notice arrived. It was worth changing one small habit instead of hoping I'd remember next time.~我到时，书还在柜台后面。馆员说还有一位读者在等，这下我明白为什么截止时间不能随便延长。回家路上，我想了想，只要收到提醒就把日期和时间一起加进日历，能省多少工夫。与其指望下次记得，不如改掉一个小习惯。
pick rather turn make leave
取快递要放在 I can 后面，并用 it 替代 the parcel。~I can pick it up after work.
你宁可等两天，也不愿买错规格。~I'd rather wait two days than order the wrong size.
客户很担心安装，但最后发现调整并不复杂。~The adjustment turned out to be straightforward.
表示每次报价都特意核对交期。~I make a point of checking the lead time before I send a quote.
给周五的安排留出返工时间。~Let's leave room for one more round of testing on Friday.
What detail nearly cost the speaker the book?~The hold expired at six, earlier than the speaker expected.
Why did the speaker choose to walk?~The bus was late and the book had taken three weeks to become available.
Which two facts will the speaker check next time?~The date and the time.
脱稿先说误判，再说选择，最后说两个会改变的习惯。
谈一次你发现时间比预期少的经历。比较两个方案，说明你最后怎么决定。
写一条提醒自己查计划的小日记。用 rather 和 leave room for 表达取舍及缓冲时间。
I'd rather leave the office ten minutes early than rush at the last minute. I now leave room for a delay when I have a firm deadline.

d2|business|B1|Can someone collect it for me?
电话沟通。你已安排同事代取样品，需要确认授权步骤。联系主课代取预约。
直接请求 → 核对授权条件 → 留下可追踪的后续。练习 Could you …? 和 whether 引导的间接问句。
Could you 中的 d 与 y 自然相邻。重读 ONLY 后的身份条件和正确的取件时间。
I called the service desk to ask whether my colleague could pick up a sample for me. The person on the phone said yes, provided that I added her name to the order. I'd already sent her the reference number, but that alone wouldn't get her through the door.~我致电服务台，问能不能让同事替我取样品。接电话的人说可以，前提是我得把她的名字加到订单里。我已经把参考编号发给了她，但光有编号还进不了门。
I asked the desk to double-check the spelling of her name. Then I made it clear that she could collect only the first box. If the second box was ready too, I asked them to get back to me before handing it over.~我请服务台再核对一遍她名字的拼写，并明确说明她只能取第一箱。如果第二箱也备好了，我请他们先给我回个消息再交付。
After the call, I sent my colleague a short note with the order number, the entrance and the collection hours. I set aside a few minutes to confirm that the change appeared on the order. The exchange took longer than I had planned, but it prevented a trip to the wrong desk and left a clear record for the next shift.~挂电话后，我给同事发了条简短的消息，写明订单号、入口和取件时段。我又留了几分钟，确认订单里能看到更改。沟通用时比预计长，但同事不用跑错柜台，交接给下一班时也有清楚的记录。
pick provided check clear touch
设定代领条件：对方可代取，前提是携带授权邮件。~Your colleague can pick it up provided that she brings the authorisation email.
请对方核对电子邮件地址是否正确。~Could you double-check that you have the right email address?
明确今天交的是第一批。~I want to make it clear that today's delivery covers the first batch only.
你将在周四下午回复客户。~I'll get back to you on Thursday afternoon.
你不能见面，但可以让同事来取两套样品。~I can't make the meeting, but my colleague can pick up the two samples.
Why wasn't the number enough?~Only the people named on the order could collect it.
Which box could the colleague collect?~Only the first one.
What three details went into the note?~The order number, entrance and collection hours.
脱稿扮演两方，用一句话说出授权规则。结束前口头复述姓名和权限。
模拟你请仓库给另一位联系人交货的电话。设置一个限领条件，再确认后续动作。
写一封确认代领的三段邮件。加入日期、姓名和暂不能交付的物品。
Could you add Mei Lin to order 841? She can pick up the first box on Thursday. Please get back to me if anything else is ready.

d3|opinion|B1+|A rule that has a reason
观点短文。讨论预约为什么设截止时间。联系主课预约队列和延长取书时间。
举出个人立场 → 换位理解规则 → 提议更清楚的通知。用 depend on 写出有条件的看法。
contrast 中突出 one READER 与 SIX PEOPLE。depend on 连读，on 保持较轻。
I used to think a library should extend any hold if the reader asked nicely. Then a librarian explained what happened when six people were waiting for one copy. The decision depends on the queue. Keeping the book for me could mean making six other people wait a day longer.~我以前觉得，只要读者客气地提出请求，图书馆就应该延长预约。后来一位馆员告诉我，六个人在等同一本书的时候会怎样。决定得看排队情况。为我多留一天，可能意味着另外六个人都得再等一天。
There is a trade-off between being flexible for one reader and being fair to the whole queue. It's worth taking that into account when we judge the policy. I'd rather the library make it clear that the deadline matters than leave readers to discover the rule by accident.~在对单个读者灵活处理与对整个队列公平之间，需要做取舍。评价这条规则时，把这一点纳入考虑是值得的。我宁愿图书馆明确提醒截止时间的重要性，也不愿意让读者碰了壁才发现这条规定。
A small change to the notice might help both sides. Put the deadline on the first line and show the opening hours next to it. Add one sentence about how to authorise another person to collect the book. The restriction would still apply, but readers would have a practical alternative when their plans changed.~通知做点小修改，或许能兼顾双方。首行写截止时间，旁边列出开放时间。再加一句，告诉读者怎样授权别人代取。规则照样执行，可一旦计划有变，读者便有了可行的办法。
depends trade worth account clear rather
说明能否延长报价有效期取决于原价是否还有效。~Whether we can extend the offer depends on whether the original price still applies.
用 trade-off 讨论低价与交期。~There's a trade-off between a lower price and a shorter lead time.
建议同事在决定前做一次现场核对。~It's worth checking the measurements on site before we decide.
制定排班时要考虑周末公交车减少。~We should take into account that fewer buses run at the weekend.
写一句给客户的提醒，明确交期是否包含运输时间。~I want to make it clear that the lead time doesn't include shipping.
What changed the speaker's view?~The speaker learned that one extension could delay several people waiting for the same book.
Which two interests are in tension?~Flexibility for one reader and fairness to the people in the queue.
What would make the notice more useful?~An explicit deadline, opening hours and a clear way to authorise another reader.
脱稿用「我原来以为 → 后来看到 → 我建议」三步总结。
选一个你觉得有道理但容易被误解的规定。用一条证据替对方解释，再提出一项改善。
写一段评价退换货、报价有效期或预约逾期规则的文字。说明至少一个取舍。
A clear deadline gives everyone the same information. Still, it's worth offering an alternative when the normal procedure is difficult for a customer.

d4|story|B1+|Two stops beyond the branch
叙事。下班赶去分馆却坐过站，练习把意外发展讲顺。联系主课另一个分馆的路线。
先交代原计划，随后用 when 打断背景，最后回看意外的好处。练习过去时与 end up + -ing。
重读 TWO STOPS 和 WRONG SIDE。ended up 的尾辅音连向 up，前面的 at the 轻读。
I left work early enough to pick up a book at the other branch. I was reading a message when the bus passed my stop. By the time I looked up, we were two stops beyond the library, on the wrong side of a busy road.~我提前下班，想去另一家分馆取书。我正在看一条消息，公交车就在这时开过了站。等我抬头，已经过了两站，还在一条繁忙道路的另一侧。
I ended up getting off near a small park. I came across a footpath by the river, and it turned out to be a shortcut to the branch. I had almost asked for a taxi on the spot. Instead of getting annoyed, I tried the path and arrived with ten minutes to spare.~我最后在一个小公园附近下了车，恰好发现河边有条小路，原来那是去分馆的捷径。我差点当场就叫了辆出租车，后来试着走那条路，既没白生气，也提前十分钟到了。
On my way out, I took a picture of the river sign so I could find the path again. The next week I returned the book on foot, this time without being in a rush. What stayed with me wasn't that missing a stop was a good thing. It was that I could still make a useful decision after the first plan had gone wrong.~离开时我拍了张河边路牌，以后还认得路。第二周我走路去还书，这回一点也不赶。给我留下印象的并不是坐过站有什么好处，而是第一个方案失败后，我依然能做个有用的决定。
pick end comeacross turn on insteadof
讲一次出门没赶上车，最后搭同事的便车。~I missed the bus and ended up getting a lift with a colleague.
说你在旧信箱里意外发现报价。~I came across an old quotation in my inbox.
你想象旅馆很远，实际离车站很近。~The hotel turned out to be close to the station.
你当场没有批复，需要先确认费用。~I couldn't approve it on the spot; I needed to confirm the cost.
你改乘下一班车，没有打车。~I waited for the next bus instead of taking a taxi.
What distracted the narrator?~A message they were reading on the bus.
How did the detour become useful?~A footpath by the river led straight to the branch.
What lesson did the narrator take from the experience?~A changed plan still leaves room for a good decision.
用过去进行时交代发生意外时你正在做什么。脱稿讲出转折和结果。
讲一次你迟到、走错路或发错附件后如何补救。最后给出一个具体收获。
写一段约 90 词的叙事。用 when 引出意外，用 ended up 引出结果。
I was checking a message when the bus went past my stop. I ended up walking along the river, and the path turned out to lead straight to the library.

d5|daily|B1+|The receipt in my coat
个人经历。你记得还了书，账户却还显示未还。联系主课还书口和凭证。
写现状，用过去式交代行动，再用具体证据解决。练习 I've already … 与明确过去时间。
I've already RETURNED it 中 returned 重读；receipt 的 p 不发音。时间短语前略停。
I was sure I'd returned a library book on Friday, so I was surprised to see it still on my account. I checked my bag first, then the shelves by the door. Finally, I came across the receipt in my coat pocket. It gave the exact time, which was something I couldn't remember on my own.~我确定自己周五还了那本书，看到它还挂在账户上时很惊讶。我先翻包，再检查门边的架子，最后在外套口袋里发现了小票。小票上有确切时间，那是我光靠记忆想不起来的。
I reached out to the desk and told them which slot I'd used. They cleared up the confusion the next morning. Now I keep track of receipts until the account is correct. It's worth keeping one small piece of paper a little longer.~我联系了服务台，告诉他们我用了哪个还书口。第二天早上他们就把事情查清了。现在我会留着还书凭证，等账户状态正确后再处理。区区一张小票，多留几天还是值得的。
The librarian said that items returned after closing may not be scanned until the next shift. I wrote that in my notes without treating it as a guarantee for every branch. I also started taking a picture of the receipt when I put it in my pocket. The picture takes a second and makes the details much easier to share if there's another mix-up.~馆员说，闭馆后还的书可能要到下一班才扫描。我在笔记里记下这条信息，没把它当成每家分馆的保证。我也开始在把小票塞进口袋前拍张照片。拍照只花一秒，再遇到混淆就容易把具体信息发过去。
comeacross own reach clearup keep worth
你偶然在夹克里找到旧车票。~I came across an old train ticket in my jacket.
说明自己无法单独把大箱子抬上楼。~I can't carry the large box upstairs on my own.
把银行付款记录有疑问的情况告知会计。~I reached out to our accountant about the payment record.
请供应商用照片澄清包装差异。~Could you send a photograph to clear up the confusion about the packaging?
建议保留付款凭证直到对方确认收到。~It's worth keeping the payment receipt until they confirm they have the money.
What did the account show?~It still listed a book the narrator had returned.
What evidence confirmed the return time?~The receipt found in a coat pocket.
Why might a returned title still appear overnight?~The next shift may be the first to scan it.
按「我以为 → 我做了什么 → 我查到什么」顺序复述。
讲一个凭证救场的例子，解释你原先记不住的细节和以后会改的习惯。
写一条给办公室的消息，报告已完成事项并附证据。区分时间点和目前状态。
I've already returned the item. I dropped it off at five forty on Friday and kept the receipt. Could you double-check the account?

d6|opinion|B1+|Make the deadline readable
表达观点。从读通知的体验出发，提出可执行的小改动。联系主课优化预约通知。
比较旧写法与改法，拿一个读者行为作证据。用 make it clear that 和 instead of + -ing。
重读 THURSDAY 与 SIX，阅读长句时在条件或例子前自然停一拍。at a 轻读。
A notice can contain every detail and still be hard to use. The old notice at my library gave the date on one line and put the closing time near the bottom. People had to work out which time went with which date. On a small screen, the key detail didn't stand out.~通知即使信息齐全，也可能很难用。我家附近图书馆以前把日期写在一行，闭馆时间却放在接近底部的位置。读者得自己弄清哪个时间对应哪一天。在小屏幕上，最关键的信息也不显眼。
I'd start with the action and deadline. Instead of writing Thursday in one place and six in another, put them together. Make it clear that readers need a card, and leave room for a contact number at the end.~我会先写要做什么，以及最迟何时完成。与其把周四和六点分别写在两个地方，不如放在一起。明确告诉读者要带借书证，末尾留个地方放联系电话。
A colleague could test the revised notice without knowing the policy. Ask them when they would leave home, what they would bring and what they would do if they missed the bus. If they can't answer those questions from the notice, the next revision needs a more specific instruction. The test is simple, but it keeps the focus on what the reader actually has to do.~可以请一个不了解规定的人试读改后的通知。问对方打算什么时候出门、会带什么、没赶上公交会怎么办。如果光凭通知无法回答，下次就得把具体步骤写得更明确。测试很简单，但能让我们一直关注读者到底要做什么。
work stand start insteadof clear leave
用 work out 说明读者需要算出手续费是否已含。~Readers have to work out whether the price includes the service fee.
让交货地址在包装清单上显眼一点。~Make the delivery address stand out on the packing list.
告诉朋友为汇报先写结论，再写背景。~Start with your conclusion, then add the background.
旧通知冗长，改用两句明确说明。~Use two clear sentences instead of adding another long note.
明确提醒单位为毫米，给客户留确认空间。~Make it clear that the dimensions are in millimetres, and leave room for the customer to confirm them.
Why was the old notice hard to use?~The date and closing time were in separate places, so readers had to work out the full deadline.
What belongs on the first line?~The action and its deadline.
How could a colleague test the rewrite?~See if they can say when to leave, what to bring and what to do if transport fails.
复述问题、建议和验证方法。每部分只用一句话。
挑一则常见工作提醒。说说读者最容易漏掉什么，提出一项可测试的改动。
重写客户的提货提醒。首行放行动与日期时间，末尾留联系信息。
Please collect the samples by Thursday at six. Bring the order number and use the warehouse entrance. If you need a different time, please call us before Thursday noon.
`);

registerRecitations(`
d7|story|B1+|The wrong jacket
故事。收到颜色对、尺寸错的外套，要弄清数字代表什么。联系主课网购换货。
先写看得到的现象，再用证据反转。用 turn out to be 表示发现，避免武断责怪卖家。
重读 MEDIUM、SIXTY 和 FLAT。at the cuffs 的 at the 轻读，数字前略停。
The jacket looked right until I put it on. It was the colour I'd ordered, but the cuffs stopped well above my wrists. I was about to write to the seller when I noticed how the chart measured the chest. The number referred to the jacket laid flat.~外套没穿上以前看着没问题。颜色是我订的那款，可袖口远在手腕上方。我正要给卖家发消息，这才注意到尺码表里的胸围是怎么量的。那个数字指的是外套平铺时的宽度。
I had measured around my body instead of across a jacket I already owned. Once I worked out the difference, I could tell the sizes apart. What looked like a packing error turned out to be a mistake I'd made on my own.~我量的是绕身体一圈的尺寸，并没有量手头另一件外套平铺时的宽度。弄清区别后，我就能分辨各个尺码了。原本看起来是打包发错，其实是我自己弄错了。
I still wrote to the shop, but I changed the question. I asked whether they could hold the larger size while I posted the unworn jacket back. I included the date it arrived and a photograph of the tag. The assistant confirmed the exchange without asking me to send a second message. Next time I'll double-check what the numbers describe before I choose a size.~我还是发了消息给店家，不过换了个问题。我问他们能不能先给我留一件大号，我会把没穿过的那件寄回去。我同时写明收货日期，并附上吊牌照片。店员一次就确认了换货，不用我再补发消息。下次选尺码前，我会先核对那些数字到底量的是什么。
notice insteadof work apart turn own
说明你留意到两张图纸如何标记孔距。~I noticed how the two drawings showed the bolt spacing.
用平铺宽度比较衣服，别把衣服数字跟腰围直接比。~Compare the flat widths instead of comparing them directly with your waist measurement.
你需要算出两个快递方案实际相差多少钱。~I need to work out how much the two shipping options actually differ.
标签上的颜色很接近，请把两组样件区分开。~Could you add a second label so we can tell the two sets of samples apart?
原来是支付系统延迟，并非客户未付。~It turned out to be a delay in the payment system.
What did the narrator first notice about the fit?~The cuffs ended well above the wrists.
Why did the size chart seem wrong?~The chart showed flat width; the narrator had measured around the body.
How did the final message avoid an unnecessary follow-up?~It included the specific exchange request, arrival date and a photo of the tag.
复述两种量法，说明为什么结论发生改变。用 When I noticed … 连接转折。
讲一次你原以为别人犯错，却发现自己看错了标记的经历。说清哪项证据改变了判断。
写一封 80 词的换货或样品确认邮件。提供能让对方一次处理的细节。
The jacket arrived on Monday and still has its tags. Could you hold a large one while I return the medium?

d8|business|B1+|One price, two records
客服沟通。客户花了折扣价买外套，现在要求换色。联系主课换同色与价差条件。
先承认客户的期待，再分别说明可保留的条件和需要重新计价的条件。
重读 SAME COLOUR 和 DIFFERENT PRICE。provided that 里的 that 放轻。
The customer wanted to exchange a blue jacket for a green one and keep the original price. I understood why, but the price depends on the colour as well as the size. I asked her to double-check the order number so I could bring up the right record.~客户希望把蓝色外套换成绿色，并保留原价。我理解她的想法，但价格不仅看尺码，也取决于颜色。我请她再核对一下订单号，好让我调出正确记录。
I explained that we could keep the price provided that the colour stayed the same. I made it clear that a different colour counted as a new order. Instead of asking her to decide on the spot, I sent both totals in one message.~我解释说，只要颜色保持不变，就可以保留原价。我也明确告诉她，换成另一种颜色会按新订单处理。我把两个总价发在同一条消息里，给她时间考虑，并没有要求她当场决定。
She eventually chose the same colour in a larger size. I checked that the new size was still in stock before I promised a firm delivery date. Then I summarised the exchange in writing and asked her to confirm. If the system changed the price automatically, the next person would have a written record of what we had agreed.~她最后选了同色的大一号。我确认大号还有库存，才承诺日期。随后把换货安排整理成文字，请她确认。万一系统自动改价，下一位处理的人手里也有我们约定内容的书面记录。
depends check provided clear insteadof on
说明单价取决于数量及表面处理。~The unit price depends on the quantity and the finish.
请对方再核对是否附了最新版本。~Could you double-check that you've attached the latest revision?
如材料不变，可以保留原交期。~We can keep the original lead time provided that the material stays the same.
明确关税未计入这次运费。~I want to make it clear that customs duties aren't included in this freight estimate.
客户不用当场决定，改为发两个方案。~Instead of asking you to decide on the spot, I'll send you both options.
When can the customer keep the original price?~When the colour stays the same.
Why did the agent send both totals together?~So the customer could compare without deciding on the spot.
What did the agent check before promising a date?~Whether the new size was still in stock.
用三句脱稿解释客户请求、适用规则及成交条件。
模拟客人要求变更颜色但保留折扣的沟通。提出两个可执行方案并说明区别。
给客户写一封确认改货的邮件，把最终规格、金额以及待客户确认的内容列清楚。
We can keep the original price if you choose the same colour. If you'd prefer green, I've included the new total below. Please let me know which option works for you.

d9|daily|B1+|A coat for one real afternoon
日记。挑外套时用自己的日程做判断，联系主课出行前的购衣决定。
写清原本偏好，然后把照片里看不到的信息补上。比较更轻、更耐用及更易清洗。
重读 WALK、BUS 和 RAIN。fit into 中 fit 末尾接 into，语速保持自然。
I wanted a coat that looked good in photographs, but the one I kept trying on felt too warm for the bus. I started with a normal afternoon instead of an imaginary trip. I walk to a stop, sit on a warm bus and sometimes stand in the rain on my way home.~我想买一件拍照好看的外套，可反复试的那款坐公交时会太热。于是我从一个真实的普通下午想起，没有凭空想象一次旅行。我得走到公交站，坐一段暖和的车，回家路上有时还得站着淋雨。
The lighter coat fit into my bag. It was worth taking that into account. I'd rather wear something I can carry comfortably than buy the warmest thing in the shop. I also made a point of trying it on over the jumper I usually wear.~薄一点的外套能塞进我的包，这一点值得考虑。比起买店里最暖的一件，我宁愿选一件方便随身带的。我还特意在平时穿的针织衫外面试了试。
I kept the receipt and wore the coat around the house for a few minutes. The pockets were deep enough for my keys, and I could move my arms freely. I don't know how it will hold up after a year of wet weather, but it already works with the journey I actually make. That matters more to me than how it looks on a shop mannequin.~我留好小票，在家穿着外套活动了几分钟。口袋够深，能装钥匙，手臂也能自如活动。我还不知道它能不能经得住一年雨天，但它已经适合我每天实际走的那段路。对我来说，这比衣服穿在店里模特身上的样子更重要。
start fit worth account rather make
购物比较从你真实会怎么用开始。~Start with how you'll actually use it.
你需要让一个 15 分钟的电话能插进午休。~I need a call short enough to fit into my lunch break.
有缝隙的部位值得再量一遍。~It's worth measuring the area around the gap again.
讨论两个设备报价时把清洁成本考虑进去。~When you compare the two quotes, take cleaning costs into account.
宁可选容易维护的款式，并特意问维修方式。~I'd rather choose an easy-to-maintain model, so I make a point of asking how it can be repaired.
Why was the first coat impractical?~It felt too warm for the bus.
Which real test did the speaker do in the shop?~Tried it on over the jumper they normally wear.
What remains uncertain after the purchase?~How well the coat will hold up after a year of wet weather.
用「普通使用场景 → 三个判断标准 → 最终选择」复述。
讲你近来买的一件东西。描述实际使用，再把实际选择与最初被吸引的理由对比。
写一段判断产品适用性的英文。至少列一条已验证的信息和一条未知信息。
The smaller bag fits under my desk and is easy to carry. I can't tell how long the zip will last, but it works for my usual journey.

d10|business|B1+|The replacement won't arrive by Saturday
客服。顾客周末需要物品，物流无法满足。联系主课到货估算、门店现货与退货。
按「明确期限 → 检查可行选项 → 给出书面承诺」组织。区分预计与保证。
重读 FRIDAY AFTERNOON、TWO DAYS 和 TODAY。due to 的 to 轻读。
The customer needed a replacement jacket by Saturday. Our next carton was due to leave on Friday afternoon, and regular delivery took two days. I made it clear that Friday was the dispatch date. I couldn't promise that the parcel would arrive in time for the trip.~客户最迟周六需要换到外套。我们下一箱预计周五下午发出，普通配送需要两天。我明确解释周五是发货日期，无法保证包裹能赶上她的旅行。
In the meantime, I reached out to the local shop. They could set aside the right size until five. I told the customer I'd get back to her as soon as the shop confirmed. She could buy it there and return the original parcel by post.~等待确认时，我主动联系附近的门店。店里能把合适的尺码留到五点。我告诉客户，门店一确认我就回消息。她可以到店另买，再把原包裹寄回。
I put the options in order of urgency. The first was the shop, with its address and holding time. The second was the postal exchange, with an estimated arrival date. I included the return label separately so it wouldn't be mistaken for an instruction to collect the new jacket. A clear note was faster than asking the customer to piece together three different messages.~我按紧急程度排列方案。第一个是到店购买，附地址和留货截止时间。第二个是邮寄换货，附预计到货日期。我单独放上退货标签，避免它被误当成取新外套的说明。一条写清楚的消息，比让客户从三条不同的消息里自己拼出安排更快。
due clear mean reach set touch
不能保证周二送达，但周一预计发货。~The order is due to leave on Monday. I can't guarantee delivery by Tuesday.
明确报价里的四周是生产时间。~I want to make it clear that the four weeks refer to production time.
等待客户签图期间，请仓库暂留材料。~In the meantime, please ask the warehouse to set aside the material.
为周五急件主动联系物流。~I'll reach out to the carrier about the urgent Friday delivery.
客户需要下班前得到答复。~I'll get back to you before the end of the working day.
What date was confirmed only as a dispatch estimate?~Friday afternoon.
What could the shop do?~Hold the right size until five.
Why was the return label separate?~So the customer wouldn't mistake it for collection instructions.
用脱稿客服口吻先道明不能保证的内容，再讲能做到什么。
模拟客户要周五收到样品的电话。区分发货、运输和到货三个时间，再给替代案。
写一封延误邮件，含一个不会被误解的估算与一个当天可采取的行动。
We expect to dispatch on Friday afternoon. If you need the part sooner, I can ask the local branch to set one aside until five.

d11|opinion|B1+|The real cost of a cheap coat
观点。用成本和频率比较买衣选项。联系主课长期穿着成本与修理。
初价 → 使用成本 → 使用频率。用 a trade-off between 和 would rather 说明决策。
重读 BUY、CLEAN 和 REPAIR。cost of 中 of 弱读，long run 前可略停。
A lower price doesn't always make something cheaper to own. I once bought a coat on sale and found out that it needed professional cleaning. I had to take into account the trip to the cleaner as well as the bill. For a coat I wore every week, that was a real cost.~标价较低，东西买回来长期用起来却未必更便宜。我以前趁促销买了件外套，后来才知道得专业清洗。除了洗衣费，我还得把跑一趟洗衣店算进去。对于一件每周都穿的衣服，这是真实的成本。
There's a trade-off between paying less today and dealing with more work later. I'd rather buy an ordinary coat I can wash at home. But if I needed one coat for a single event, the decision would depend on whether I could borrow one instead.~今天少付一些，和以后多费些工夫，得作取舍。我宁愿买一件能在家洗的普通外套。不过，如果只是为了参加一次活动才需要外套，我会先看看能不能借到，再决定。
You don't have to work out an exact cost per wear. Make a rough comparison that reflects what you know. Check the care label, ask whether a broken zip can be replaced and think about how often you expect to wear it. If the numbers depend on guesses about several years of use, present them as a range. That shows where your judgment could change.~不必算出精确的单次穿着成本。用现有资料做个大致比较即可。看洗护标签、问拉链坏了能否换，再想想预计多久穿一次。如果金额取决于对数年使用情况的估计，就用区间来表示。这样就能看出什么情况下判断会改变。
account trade rather depends work
算设备价格时，也把润滑与检测成本算进去。~Take lubrication and inspection costs into account when you price the equipment.
比较买断与租赁之间的取舍。~There's a trade-off between buying the equipment and renting it.
宁可买可以修的，也不愿一坏就换。~I'd rather buy something I can repair than replace it as soon as it breaks.
决策取决于同事是否常用它。~The decision depends on whether my colleagues would use it regularly.
算出订两个小批次是否比一次订完更贵。~We need to work out whether two small orders cost more than a single order.
Why was the sale coat costly to own?~It needed professional cleaning and trips to the cleaner.
When might the everyday choice change?~When the coat is needed only for a single event and borrowing is possible.
Why use a range for the estimate?~It shows the uncertainty and where the decision might change.
脱稿定义长期成本，用外套的三个细节支持判断。
选择一项采购，比较两个报价的总使用成本。说明一处暂时无从核实的数字。
写一段克制的采购建议。区别已知价格、维护成本和使用频率假设。
The cheaper option saves money at the point of purchase. If we use it every week, though, it is worth taking the servicing requirements into account.

d12|daily|B1+|Ask the tailor first
日常对话转述。你的外套袖子太长，决定先询问改衣。联系主课免费改衣及出门期限。
用提问推进叙述，把报价、取衣时间、衣服试穿区分开。练练过去式加间接问句。
重读 FOUR DAYS 与 FRIDAY，how much it would cost 中 it would 轻读。
I was about to send the coat back when I realised that the sleeves were the only problem. I reached out to a tailor near the station and asked how much it would cost to shorten them. She said she could look at the coat on the spot if I brought it in before lunch.~我差点就把外套退了，后来想到其实只有袖子不合适。我联系车站附近的一位裁缝，问改短袖子要多少钱。她说如果我午饭前把外套带过去，她可以当场看。
I made a point of wearing the thick jumper I would normally put underneath. We agreed on a length after I bent my elbows and reached forward. The repair was due to take four days, so I could still pick up the coat on Friday.~我特意穿上平时会搭在外套里面的厚针织衫。弯弯胳膊、往前伸了伸后，我们商定了袖长。改衣预计需要四天，所以我周五还能去取。
The tailor pinned only one sleeve at first. She asked me to compare how the two sides felt when I lifted a bag. The shorter sleeve looked better, but I wanted a little extra room for movement. We adjusted the pin once more. That small test did more for my confidence than looking at a ruler on the table.~裁缝起初只用别针固定一侧袖子，让我提起包时比较两边的感觉。短袖看上去更好，但我想给活动多留点空间。我们又调了一次别针的位置。做这个小测试，比站在桌边看尺子更让我有把握。
reach on make agree due pick
主动找家具安装商问调高桌腿的费用。~I reached out to the installer and asked how much it would cost to raise the legs.
你可以当场试两种不同尺寸。~You can try both sizes on the spot.
特意带平时穿的运动鞋试裤长。~I made a point of bringing the shoes I normally wear.
约定见面地点和备用时间。~We agreed on a meeting point and a backup time.
取件定在周一，不过你周二有空。~It's due to be ready on Monday, but I can pick it up on Tuesday.
What was the one problem with the coat?~The sleeves were too long.
Why did the wearer bring a thick jumper?~To judge the length while wearing the clothes normally underneath.
What extra test did the tailor suggest?~Lift a bag and compare how the pinned and unpinned sleeves feel.
脱稿说出为什么选择改衣、怎么确认、何时取件。
模拟一次维修预约。先问报价，再明确取件时间，最后提出一个现场验证方法。
用间接疑问写一则发给店家的消息，询问费用、所需材料和时间。
I'd like to know how much it would cost to shorten the sleeves and when I could pick the coat up. I can bring it in on Monday.
`);

registerRecitations(`
d13|story|B1+|The announcement and the sign
车站叙事。广播和现场指示给的信息并不完全一致。联系主课接驳车。
交代两个信息来源，再写行动及结果。用 as far as I can tell 说明暂时判断。
重读 NORTH CAR PARK 和 TAXI RANK。I can tell 中 can 通常弱读。
The announcement said the replacement bus would leave from the north car park. The sign at the station exit mentioned only a taxi rank. As far as I could tell, there wasn't a second announcement. I stopped beside the sign and asked another passenger what she'd heard.~广播说接驳车会从北停车场出发，车站出口的标识却只写了出租车候车点。据我当时所能判断，广播没有再播一次。我在标识旁停住，问另一位乘客听到的是什么。
We agreed on the words north car park, but we couldn't work out how to get there. One driver cleared up the confusion by pointing across the road. We ended up boarding with a minute to spare. The bus didn't stand out until its doors opened.~我们都听到了“北停车场”，却弄不清怎么走。一位司机往马路对面一指，问题这才解决。我们最后提前一分钟上了车，车门打开以前，那辆车一点也不显眼。
On the bus, I thought about why I'd hesitated. I had two pieces of information, neither of which was useful on its own. One told me where the bus would leave, and the other told me what was near the exit. Next time I'll ask someone to point out the actual vehicle instead of asking them to repeat the stop name.~坐上车以后，我想了想自己为什么会犹豫。我有两条信息，但单独看哪条都不够。一条告诉我车从哪里发，另一条告诉我出口附近有什么。下次我会请人指一指实际是哪辆车，光重复站点名没多大用。
asfar agree work clearup end stand
据你所见，快递照片显示的是另一个大门。~As far as I can tell, the delivery photo shows a different entrance.
双方都同意地点，但还没商定出发时间。~We agreed on the meeting point, but we haven't agreed on a departure time.
请同事判断哪张收据对应这项费用。~Can you work out which receipt goes with this charge?
说一张带箭头的图可以澄清位置。~A photo with an arrow would clear up the confusion.
在站台改乘后最后提前两分钟上车。~We ended up boarding with two minutes to spare.
What did the exit sign leave out?~It didn't mention where to find the replacement bus.
Who made the most useful gesture?~A driver pointed across the road.
What would the narrator ask differently next time?~They would ask someone to point out which vehicle to take.
用两个来源的差异推动故事，最后说一条实用的行动建议。
讲一次你根据信息找到地点的经过。说明哪条信息最能指导你采取下一步。
写一段给第一次到站的访客的路线提示。用地标和动作帮助定位。
As far as I can tell, the sign sends you to the taxi rank. Cross the road and look for the bus with the green card in its front window.

d14|daily|B1+|A better way to make a connection
个人经历。大站留十分钟换乘太紧，联系主课延误与换乘。
先估算，再用具体困难修正。用 wouldn't、could 与明确的后续时间来说明选项。
重读 TEN MINUTES 与 TWENTY STEPS。get to 连读，to 弱读。
I used to book the fastest possible connection. Ten minutes looked fine on a timetable, provided that the first train was on time. Then I travelled with a heavy case and had to take two lifts. I reached the platform just as the doors were closing.~我以前总订衔接最快的班次。只要第一班车准点，时刻表上留十分钟看起来够用。后来有一次我带着沉重的行李箱，不得不坐两次电梯。我赶到站台时，车门正好关上。
Now I take walking time into account and leave room for a delay. I'd rather wait on the platform than see the train pull away. For an unfamiliar station, I make a point of looking up the platform map before the trip.~现在我会把步行时间算进去，也给延误留点余地。比起眼看着车开走，我宁愿早一点到站台等。遇到不熟悉的车站，我会特意提前查站台图。
I still choose a short connection if the trains use the same platform, the station is familiar and I have no luggage. The point is to make the timing fit into the trip I'm actually taking. My phone can tell me how long the train journey lasts, but it can't tell me how tired I'll be or whether a lift will be out of service.~如果两班车在同一站台、我熟悉车站又没带行李，我还是会选短间隔。关键是让时刻安排适合我实际走的那趟车程。手机能告诉我车开多久，却无法知道我会有多累，或者电梯会不会停用。
provided account leave rather make fit
约定只要发票号码正确，今天就能付。~We can pay today provided that the invoice number is correct.
把从仓库走到装卸区的时间算进去。~Take into account how long it takes to walk from the warehouse to the loading bay.
计划是周五发件，仍为重贴标签留出时间。~We're planning to dispatch on Friday, but we'll leave room to relabel the boxes.
说明宁可提前 20 分钟到也不想冒险。~I'd rather arrive twenty minutes early than risk missing the train.
在陌生客户来访之前特意确认他从哪个入口到。~I make a point of confirming which entrance a new visitor will use.
Why did the original timetable estimate fail?~A heavy case made a route with two lifts slower.
When is a short connection still acceptable?~When both trains use the same platform and the traveller has no luggage.
What information is missing from an online journey duration?~Walking conditions, how tired the traveller is and whether lifts work.
脱稿解释你是如何从「只看时刻」改成「看全过程」的。
讲一个你设置缓冲时间的例子。列出两个风险，说明遇到哪种情况可以减少缓冲。
写一条给同伴的出行建议，用 provided that 表达什么时候可以选短间隔。
We can take the nine ten provided that the earlier train is on time. If we have to change platforms, I'd rather take the next one.

d15|business|B1+|The confirmed date and the estimated date
商务场景。运营延误后给客户发清楚的更新。联系主课更改路线和时间确认。
按已确认、预计、待办排列信息。不要把预计到达写成保证。练习 be due to 和限定从句。
重读 COLLECTED、ESTIMATED 与 CONFIRM。due to 里的 to 放轻。
The carrier told me the van was due to collect at four. That wasn't the same as confirming a delivery time, so I made it clear that the arrival date was still an estimate. The customer wanted to know whether five urgent units could travel separately from the rest.~承运方说面包车预计四点取件。这并不等同于确认送达时间，所以我明确说到货日期仍是估算。客户想知道能不能把急需的五件从余货里分开运输。
I reached out to the warehouse, which could set aside one small carton. In the meantime, I wrote down the extra charge. I promised to get back to the customer after the carrier confirmed the collection window, and asked whether they wanted to approve the additional freight.~我联系仓库，对方可以留一个小纸箱。等待期间我先记下额外费用。我答应等承运方确认取件时段就回复客户，并问他们是否愿意批准这笔额外运费。
My final message had three lines: where the goods were, what the carrier had offered and what I needed the customer to decide. I put the exact date beside the estimated time. When our office closed, a colleague could read the message and know whether to release the carton or keep it on the shelf.~最终消息分三行：货物在哪里、承运方提供什么安排，以及我需要客户决定哪件事。我在预计时间旁注明具体日期。办公室下班后，同事只需读这条消息，就知道该放行还是把纸箱先留在货架上。
due clear reach set mean touch
说明货物预计明天下午取件，尚未交承运方。~The goods are due to be collected tomorrow afternoon. They're still in our warehouse.
明确列出的只是预计时段。~I'd like to make it clear that this is an estimated delivery window.
为紧急运输联系本地快递，并留出一箱。~I'll reach out to a local carrier and set aside one carton.
等待期间先核对收货人。~In the meantime, I'll double-check the recipient's details.
等运费确认后再回客户。~I'll get back to you once we've confirmed the freight cost.
Which time did the carrier give?~It offered a collection time, rather than a delivery commitment.
What could be separated?~Five urgently needed units could go in one small carton.
What decision did the customer need to make?~Whether to approve the extra freight for a separate shipment.
脱稿模拟一条无附件也能看懂的状态更新。
模拟客户电话追问何时收货。区分你掌握的事实、预计安排和客户需要确认的事。
写一封分批发货确认。至少写一个确切日期、一个估计、一个请求。
The five urgent units are ready in a separate carton. The carrier is due to collect at four on Thursday. Please confirm whether we may proceed with the additional freight charge.

d16|opinion|B2|The fastest route for whom?
观点。讨论换乘指引应考虑不同乘客。联系主课楼梯和无障碍路线。
用两个不同群体比较同一指引。按证据 → 取舍 → 可测试改进展开。
重读 FASTEST、STEP-FREE 与 EASIER。for whom 的 for 弱读。
A station sign described the footbridge as the fastest route to platform two. For someone with an empty backpack, that was probably true. It didn't take into account a person with a heavy suitcase or a parent trying to deal with a pushchair. The alternative lift was easy to miss.~车站的牌子说，人行天桥是去二号站台最快的路线。对只背着个空包的人来说，可能确实如此。但它没考虑提着重行李的人，也没考虑推婴儿车的家长。另一处电梯入口很容易错过。
There's a trade-off between giving one short direction and giving a choice. It's worth making the options easy to tell apart. I'd start with two signs at the same height: quickest route via stairs and step-free route via lift. People can choose what fits their circumstances.~只给一条简明指引，还是让人自己选，涉及取舍。花点工夫把路线区分清楚是值得的。我会先把两块牌子并排放在同一高度：最快路线走楼梯、无台阶路线乘电梯。这样大家可以按自身情况选。
You could test the new signs by counting how many people turn back at the footbridge. Ask staff what questions still come up at busy times. A lower number of complaints might point to clearer signs, but it isn't enough on its own. Some people simply stop asking and find another route or avoid the station next time.~可以统计有多少乘客走到天桥入口又折返，以此检验新标志。再问工作人员高峰时段还有哪些常见问题。投诉减少也许意味着标志更清晰，但单凭这一点还不够。有些人索性不问了，自己另找路，或者下次干脆不用这个站。
account deal trade worth apart start
设计活动计划时要把行动不便的来宾考虑进去。~Take visitors with limited mobility into account when you plan the event.
说明哪位同事负责处理车站问询。~Our colleague at the desk deals with questions about the station.
比较一个标准化流程与照顾特殊情况两者之间的取舍。~There's a trade-off between following one standard process and allowing for individual needs.
建议把两套标签做成明显不同的样子。~It's worth redesigning the labels so that workers can tell the two sets apart.
汇报先给出最容易立刻执行的方案。~Start with the option the team can implement right away.
Whose journey might the sign fail to serve?~Someone with a heavy case or a pushchair might need the step-free route.
How would the suggested signs make the options clearer?~They would give each route a descriptive label at the same decision point.
Why are complaint figures alone insufficient?~Some people stop asking and find another route without making a complaint.
用一条乘客路线作例子，再把观点推广到面向多种需求的指引。
选择一个产品、流程或网站，说明它为谁设计，忽略了谁，建议怎么测试改善。
写一段建议修改售后说明。按客户情况提供两个入口，给出一个检验方式。
The fastest route depends on what the traveller is carrying. I'd offer one sign for the stairs and one for the lift, then observe whether fewer people turn back.

d17|daily|B2|A lighter packing list
旅行日记。从爬楼梯困难想到行李要适合实际出行。联系主课手提箱与换乘。
比较在家打包与路上的需要。从一项具体改变写到更稳妥的例外处理。
重读 CARRY、USE 和 ONE BAG。cut back on 三个词连起来，on 不必读重。
I learned the hard way that a bag can feel light at home and very heavy halfway up a station staircase. I used to pack for every situation I could imagine. I ended up carrying a second pair of shoes through three stations without wearing them once.~我吃过亏才明白，一只包在家提着很轻，爬车站楼梯爬到一半就能变得很重。以前我会为想得到的每种情况打包，最后带着第二双鞋穿过三个车站，却一次也没穿。
This time I started with the things I needed every day and cut back on the extras. I kept one layer that fit into a side pocket. I made a point of carrying the bag around the block before leaving. That told me more than looking at the packing list.~这回我先放每天都用的东西，减少了额外的物品。只带了一件能放进侧袋的夹层衣。出发前我特意提着包在街区绕了一圈。这比盯着打包清单更能说明问题。
I still leave room for medicine, weather changes and anything that's hard to replace on the road. The goal isn't to take the fewest possible things. I want to be able to lift the bag into a train, find my ticket without opening everything and walk ten minutes if the lift is out of service.~我还是会给药品、天气变化和路上不好补买的物品留空间。目标不是把行李减到最少，而是能自己把包提上火车、不翻遍所有东西就能找到车票，电梯停用时也能再走十分钟。
learn end start cut fit make
讲一次你吃了亏才明白文件应该留备份。~I learned the hard way that an edited file needs a backup.
最后用了备用打包材料。~We ended up using the spare packing material.
整理衣橱时从每周都穿的衣服着手。~Start with the clothes you wear every week.
说想减少临时购买的行李。~I'm trying to cut back on last-minute purchases for trips.
特意验证仪器能放进运输箱。~I made a point of checking that the instrument would fit into the shipping case.
What item was never used?~A second pair of shoes.
What was the real-world test before departure?~Carrying the packed bag around the block.
What three actions can the speaker perform with a suitably packed bag?~Lift it onto a train, find the ticket easily and walk if the lift is out of service.
按「过去习惯 → 付出代价 → 实际测试」脱稿讲述。
分享一件原来准备太多的事。给出精简后仍应保留的例外，并解释原因。
写一则旅行准备日记，包含一项你亲自做过的实际测试。
I started with the things I use every day and cut back on the rest. Before leaving, I walked to the end of the road with the bag to see how it felt.

d18|story|B2|The driver who waited
故事叙述。同一次延误对不同乘客有不同影响。联系主课司机等乘客和错过火车。
落在具体场景，而后写态度变化。用 could have 或 would have 作反事实推想。
重读 WAIT 与 MISSED。could have 在语流中常缩短成 could've，练连读。
The driver waited near the first stop while three people hurried across the car park. I checked my watch. I had already worked out how much time I needed to change trains, and that window was getting smaller. I was ready to bring up the delay as soon as we reached the station.~三个人匆忙穿过停车场时，司机在第一站附近等着。我看了眼表。我已经算过换车需要多久，能用的时间越来越少。我打算一到车站就提出这次延误。
Then I noticed how one of the late passengers was trying to pull a case and hold a child's hand at the same time. We'd end up taking the later train, but I could see why the driver waited. There was a trade-off between sticking to the schedule and getting everyone to the station.~后来我注意到，一位迟到的乘客既要拖箱子，又要牵孩子。我们最后得坐下一班火车，可我能理解司机为什么要等。在按时刻表走和把所有人带到车站之间，确实要取舍。
I still wish the driver had told us how long the stop would last. Knowing that it was only a few minutes might have made the delay easier to accept. I checked the later train and told the traveller sitting next to me. We still had enough time to get a coffee, which made the wait feel like part of the trip rather than a fresh problem.~我还是希望司机当时告诉大家要停多久。要是知道只是几分钟，可能更容易接受。我查了后面一班车，把时间告诉邻座。我们还有时间买杯咖啡，这使等待更像旅程的一部分，而不是又一个麻烦。
work bring notice end trade stick
算出给两次检查一共需要多长时间。~We worked out how much time we needed for both checks.
开会时把缺少截止时间的问题提出来。~I'll bring up the missing deadline at the meeting.
观察同一个人急着做两件事时哪里最容易出错。~Notice how easy it is to miss a detail when you're doing two things at once.
最后错过了预订，只好临时找别处。~We missed our reservation and ended up looking for somewhere else.
在坚持原计划与等迟到同事之间说出取舍。~There's a trade-off between sticking to the plan and waiting for the late colleague.
Why did the narrator initially want to complain?~The delay made it harder to catch the planned train.
What changed the narrator's perspective?~Seeing a passenger handling luggage while caring for a child.
What extra information could have made the delay easier to accept?~A brief estimate of how long the bus would wait.
脱稿先用第一人称讲，再用司机的角度讲同一个事件。
说一次你遇到的延误。在复述中写明当时的情绪，并提出一项对所有人有用的沟通改善。
给司机或活动组织方写一条反馈。先说明你理解的决定，再提一项具体建议。
I understand why you waited for the other passengers. If there's a similar delay next time, a quick announcement would help people decide whether to change their connection.
`);

registerRecitations(`
d19|daily|B2|A place you can actually talk
约朋友不只是订到座位，还要能听清对方。联系主课安静咖啡馆。
从真正的需求开始，再写确认场地及坏天气备选。练习宾语从句和条件句。
重读 TALK、MUSIC 和 INSIDE。leave room for 的 for 轻读。
I booked a cafe for four friends and assumed the table was enough. Then I remembered how hard it had been to hear across the room last time. I reached out to the cafe and asked when the music group would start rehearsing. They said the morning would be quiet.~我给四个朋友订了咖啡馆的座位，原以为订到桌就够了。后来想起上次隔着桌子都很难听清对方说话。我主动联系咖啡馆问乐队什么时候排练。店里说上午会比较安静。
We agreed on ten thirty. I asked everyone to let me know by nine if they couldn't make it. I'd rather move a reservation early than leave the staff guessing. We left room for a change of plan in case it rained and made it clear that the courtyard was only an option.~我们约在十点半。我请大家如果来不了就在九点前告诉我。比起让店员猜到底来几个人，我宁可早点改预订。我们也考虑到可能下雨，留好备选，并明确说庭院只是一个选项。
When we arrived, I asked for a table away from the coffee machine. One friend wanted to hear a short recording, so that small detail made a difference. We didn't need a perfectly quiet room. We needed a place where four people could share something without asking each other to repeat every sentence. I'll start with that question next time I book.~到店后我请店里给我们安排一张离咖啡机远一点的桌子。有个朋友想分享一段短录音，这个小细节帮了忙。我们不需要绝对安静的房间，只需要四个人能一起听点东西、说话不用每句都重复的地方。下次订位时，我会先问清这一点。
reach agree rather leave clear
联系场地方询问是否有安静的工作区。~I reached out to the venue and asked whether there was a quiet place to work.
商定十点半见，改期须在九点前说。~We agreed on ten thirty. Please tell me by nine if you need to change it.
宁可改订位时间，也不想让别人空等。~I'd rather move the booking than leave everyone waiting.
在现场安排里留出天气变化的余地。~Leave room for a change of plan if the weather turns.
明确露台只能在天晴时使用。~Make it clear that the terrace is available only in dry weather.
What did the initial booking fail to address?~Whether people could hear one another.
Why did the group choose the morning?~The venue would be quieter before the music group rehearsed.
Which seat detail mattered once they arrived?~Being farther away from the coffee machine.
按「订位 → 发现遗漏 → 确认备选 → 到店微调」复述。
讲一次你为了让客人或同事沟通更顺畅而修改的安排。说明一个决定经验证确实有用。
写一条四人聚会确认。带上时间、环境需求与改期方式。
We've agreed on ten thirty. I've asked for a table away from the coffee machine. Please let me know by nine if your plans change.

d20|business|B2|A quote with two clocks
商务报价。样品批准是生产时钟的起点；运输另算。联系主课时间窗和订单确认。
先给可核实条件，再用假设演示两种到货范围。注意 be due to 和 provide 条件。
重读 APPROVAL、PRODUCTION 和 TRANSIT。the sample approval 前弱读 the。
The buyer asked whether four weeks meant the goods would be at their warehouse in four weeks. I made it clear that the lead time began after sample approval. Transit depended on the destination and the carrier. I didn't want to give a single date on the spot without those details.~买家问“四周”是不是说四周后货已到他们仓库。我明确说明，生产交期在样品批准后才开始计算。运输时间取决于目的地和承运方。没有这些信息，我不想当场给出一个单一日期。
I asked for their postcode and offered to work out both estimates. We could hold the production slot provided that the sample was signed off by Thursday. In the meantime, I'd check whether the current shipping quote still applied to the smaller quantity.~我请对方提供邮编，并表示可以计算两段时间。只要周四前签字批准样品，我们就能留住生产排期。等待期间，我会核对原运费报价是否仍适用于数量减少后的订单。
The revised quote put production and transit on separate lines. It also named the condition that would move both dates. That helped the buyer explain the schedule internally: their own approval date mattered as much as our factory schedule. A colleague reading the quote could see which dates came from the carrier and which came from us.~改版报价把生产和运输分别列在两行，还注明哪项条件会使两个日期都后移。有了这些，买家就能向内部解释排期：自己何时批准和我们工厂的排期一样重要。接手的同事也能一眼分辨哪些日期来自承运方、哪些来自我们。
clear depends on work provided mean
向客户表明报价里的三周从收到样品确认后开始。~I want to make it clear that the three weeks start once we receive sample approval.
运费取决于最终包装尺寸。~The freight charge depends on the final packed dimensions.
不要当场承诺到货日期，先查物流。~I can't promise an arrival date on the spot. I'll check with the carrier first.
只要明天签图就保留这个排期。~We can hold the production slot provided that the drawing is approved tomorrow.
等待批准时重新算两种运输方式。~In the meantime, I'll work out the estimates for both shipping options.
Which event starts the production clock?~Sample approval.
What information is needed to estimate transit?~The destination or postcode and the carrier.
Why did the two estimates help the buyer?~They made the carrier estimate and the effect of the buyer's own approval date visible.
脱稿说明为什么同一份报价要列两个时间，并用 if 或 provided that 给出起点。
像对首次采购的客户解释一份报价。对方追问一个绝对交货日，给出需要先确认的事实。
仿写自己的报价邮件。写出生产、运输和确认截止时间三项，避免保证未核实的时点。
Production takes four weeks from sample approval. Transit is estimated separately. If we receive approval by Thursday, we can hold the current production slot.

d21|opinion|B2|One room, different needs
观点。安静、插座和无障碍座位可能比装饰更重要。联系主课聚会地点和真实活动。
用两个用户对比一张桌子，再给出能验证的方案。熟悉 even though 类让步关系。
重读 SOCKET、QUIET 与 ACCESS。take into account 以 account 结尾重读，into 较轻。
I used to choose a meeting place by looking at photographs. A bright courtyard looked ideal until I remembered that a friend needed to show us a recording and the laptop might need power. I hadn't taken that into account. A space that suited a casual coffee didn't necessarily suit a small group discussion.~我过去选聚会地点靠看照片。明亮的庭院看起来理想，我却想起朋友需要放一段录音，笔记本电脑可能还得接电，这些我都没考虑。适合随便喝杯咖啡的地方，未必适合一群人坐下讨论。
There is a trade-off between the atmosphere and the practical requirements. I'd start with the activity and work out what everyone needs to take part. It's worth checking the room itself instead of relying on a description that says only that seats are available.~气氛与实际需求之间需要取舍。我会先确定活动，再弄清每个人参与时需要什么。值得去看一眼实际场地，不能只凭一句“有座位”的介绍下决定。
A venue could ask one extra question when someone books a group table: what will the group do there? The answer might point to a courtyard, a room with a door or a quieter corner. That question costs almost no time and may save a group from having to move after everyone has already arrived.~场地可以在有人订团体桌时多问一句：你们在这里会做什么？答案也许指向庭院、带门的房间，也可能只是角落里安静一点的桌子。这一问几乎不费时间，却可能让整个小组免于等人都到了再搬地方。
account trade start work worth insteadof
考虑同事需要接电、参加远程会议。~Take into account that my colleague will need power for a remote meeting.
比较桌面空间和便携性的取舍。~There's a trade-off between having more desk space and being able to carry the setup easily.
从客户现场的具体活动着手。~Start with what the customer does on site.
弄清每个人参加线上会议需要什么。~We need to work out what each person needs to join the call.
实地看一眼样品，而不是只看产品图。~It's worth looking at the sample in person instead of relying only on photographs.
What did the attractive courtyard fail to guarantee?~Power for a laptop and an environment suitable for a group listening activity.
Which question could a venue ask at booking?~What will the group do there?
Why might the answer matter even if there are enough seats?~Different activities need different conditions, such as power or quiet.
先描述个人误判，接着用一条建议推广到其他场地选择。
比较两个真实地点，分别说明适合哪类活动。给出一条实际核对方法。
用英文写一段场地建议。描述使用场景、关键约束和一个备选。
The courtyard is lovely for coffee. For our listening activity, I'd rather book a quieter room with a power socket.

d22|story|B2|Four coffees or three?
故事。发现账单可能不对，用礼貌的提问澄清。联系主课饮品账单。
用具体物品关系叙事，写出从怀疑到证实的步骤。用 could you 和 as far as。
重读 FOUR、THREE 与 MINT TEA。one of us 里 of 弱读并与 us 连起来。
The bill listed four coffees. As far as I could tell, only three of us had ordered one. I didn't want to get to the point so abruptly that it sounded like an accusation. I asked the server if we could double-check the drinks together.~账单上写着四杯咖啡。据我记得，我们只有三个人点了咖啡。我不想说得太冲，听起来像在指责人。于是问服务员能不能和我们一起核对饮品。
We could tell the cups apart because the tea came in a clear glass. The server looked at the order and worked out that the last drink had been entered twice with the wrong name. She cleared up the confusion on the spot and brought a corrected bill.~茶是用透明杯端上来的，所以我们能把几只杯子分开。服务员翻看订单，发现最后一杯饮品在录入时用了错误的名字并重复记账。她当场查清，拿来更正后的账单。
On the way out, my friend said she'd noticed the difference but hadn't wanted to cause trouble. I understood the feeling. What helped was naming the detail we could verify instead of arguing about who was at fault. Next time I'll ask the same kind of question: could we check the last item together? That leaves both sides room to fix a mistake.~出门时朋友说，她早就注意到有出入，只是不想惹麻烦。我能理解。真正有帮助的是指出我们都能核实的细节，而非争论谁出了错。下次我会用同样的方式问：能一起核对最后一项吗？这样双方都有机会把问题解决。
asfar point check apart work clearup
据你所见，两张发票里似乎重复计了一项。~As far as I can tell, the same item appears on both invoices.
简洁指出疑问，同时保留礼貌。~To get to the point, could we check whether this charge appears twice?
请服务员核对最后两项饮品。~Could you double-check the last two drinks with us?
标签相似，需要通过颜色区分两箱。~The labels look alike, but we can tell the cartons apart by their colour.
一句解释即可澄清数量上的误解。~A short explanation would clear up the confusion about the quantity.
What made the tea easy to identify?~It was served in a clear glass.
How did the speaker avoid sounding accusatory?~They asked the server to check a specific discrepancy together.
What did the server do?~Checked the record and produced a corrected bill on the spot.
把故事复述成一段对话，先提出疑问，再用一句话概括结果。
模拟核对采购账单的电话。陈述可以证明的事实，问清争议项并确认重开账单。
写封核对发票邮件。指出一条可核对的记录，再礼貌请求共同检查。
As far as I can tell, only three of us ordered coffee. Could we double-check the last drink together?

d23|business|B2|Handing over an open question
工作交接。你已核实部分信息，需要留下下班后由谁处理。与主课活动沟通、费用和后续联系相连。
已做的、待回的、下一位负责人。用过去时、现在完成时及条件句写清交接。
重读 CONFIRMED、STILL OPEN 和 JO。hand it over 里 hand it 连读。
Before I handed over an open order to Jo, I made a point of writing down what was still uncertain. The warehouse had confirmed the carton count, but the customer hadn't approved the revised freight charge. I didn't want the evening team to assume they could release the goods.~把仍在处理的订单交给 Jo 前，我特意写下还有什么没有确认。仓库已确认纸箱数量，客户却还没有批准修改后的运费。我不希望晚班同事以为现在就能放货。
We agreed on a short handover: confirmed facts, open decisions and an owner for each action. Jo would get back to the customer if they replied before six. In the meantime, I asked the warehouse to hold off on printing the final labels.~我们商定了一份简短交接：已确认的事实、待决定的事项，以及每件事由谁负责。如果客户六点前回复，由 Jo 跟进。在那之前，我请仓库先别打印正式标签。
I put the reference number at the top and attached the last email rather than copying the whole conversation into the note. That made it possible to verify the details quickly. The next morning Jo told me the buyer had approved the amount. The note had made it clear who could take the next step without waiting for me to come back.~我把参考编号放在最上方，附上最后一封邮件，并没有把整段往来全抄进交接。这样一查就能核实细节。第二天早上 Jo 告诉我，买家已经同意这个金额。交接说明把后续由谁处理写清楚了，不必等我回来。
hand make agree touch mean hold
将仍未签字的报价交给夜班同事。~I'll hand the unsigned quotation over to the evening team.
交接前特意核对客户是否已回复。~I make a point of checking whether the customer has replied before I hand over a case.
与同事商定谁去问仓库。~Let's agree on who will raise the question with the warehouse.
承诺审核完后回信。~I'll get back to you once I've checked the record.
暂不装箱，在此期间核对标签。~Hold off on packing the goods. In the meantime, double-check the labels.
Which fact was confirmed before handover?~The warehouse had confirmed the carton count.
Which decision was still open?~The customer's approval of the revised freight charge.
Why did the note include only the last email?~It was enough to verify details quickly without burying them in the full conversation.
脱稿作一份 45 秒交接。用三句说明已确认、待办、负责人。
挑一个实际工作流程，解释交接信息漏掉一项会造成什么风险。
写一份给同事的五行交接，标清尚未获授权的动作。
Carton count is confirmed. Revised freight is still awaiting approval. Jo will reply if the buyer confirms before six. Please hold off on printing labels until then.

d24|daily|B2|Something worth keeping
私人叙事。找到不常用却有意义的东西，思考怎么处理。联系日常聚会及零碎费用记录。
从一件物品引出情绪和处理办法。用 have been、过去时和 worth 区分背景、发现与判断。
重读 NOTE、MEMORY 和 KEEP。came across 中 came 的 m 接向 across。
I came across a small notebook while I was clearing out a drawer. It contained shopping lists, train times and the address of a cafe that no longer existed. The cover didn't stand out, so I'd nearly put it in the recycling pile without opening it.~清理抽屉时，我偶然发现一本小笔记本。里面有购物清单、火车时间，还有一家早就关门的咖啡馆的地址。封面实在不起眼，我差点没翻开就扔进回收堆。
I sat down with it for a few minutes. One page held a note from a friend, which turned out to be the part I wanted to keep. It was worth saving that page. Instead of keeping the whole notebook, I took a picture and moved the original note to a folder.~我坐下来翻了几分钟。其中一页有朋友留给我的字条，最后发现这才是我想保留的部分。那一页值得留下。我没把整本留下，而是先拍照，再把字条原件放进文件夹。
I used to keep things because I was afraid I'd forget the occasions they stood for. Now I make a point of asking what I actually want to remember. A few lines about meeting that friend meant more than the list of drinks we ordered. I wrote down what I remembered about that afternoon before I put the folder away.~以前我留下东西，是怕忘了它们代表的那段日子。现在我会特意问自己：真正想记住的是什么？几行关于和那位朋友见面的笔记，比当时点的饮品清单更有意义。我把记得的那个下午写下来，再收好文件夹。
comeacross stand turn worth insteadof make
整理手机时偶然找到旧照片。~I came across an old photograph while I was clearing out my phone.
说某条评论从众多意见中特别显眼。~One comment stood out among all the feedback.
你原以为要保存所有邮件，最后发现关键是最后一封。~The last email turned out to be the one I needed to keep.
值得把客户确认过的说明保留下来。~It's worth keeping the instructions the customer confirmed.
不要保留每张收据，而是特意记下关键费用。~Instead of keeping every receipt, I make a point of recording the important expenses.
What was hidden in the notebook?~A note from a friend.
What did the narrator keep?~A photo and the original note, with the rest of the notebook set aside.
What change in thinking did the narrator describe?~Asking which memory matters before deciding what object to keep.
用一件物品带出情绪，再用两个动作说明你如何处理它。
带一件有回忆的物品来练口语。讲清一个场景、一种情绪、你现在的态度。
写一篇英文日记，题为 A small thing I kept。尽量用具体动作表达情绪。
The notebook was ordinary. The note inside was worth keeping because it reminded me of an afternoon I might otherwise have forgotten.
`);

registerRecitations(`
d25|daily|B2|Borrowed things tell stories
生活日记。借自行车需要确认归还和保管方式。联系主课借用自行车。
借用前问清条件，归还时交代实际状态。关注宾语和代词的位置。
重读 FRAME、LOCK 和 SUNDAY。pick it up 一口气读，it 弱读。
When I borrowed my neighbour's bicycle, I was tempted to pick it up and leave without asking too many questions. Then I noticed how firmly she pushed the rear light into place. I asked her to show me again and made a point of trying it myself.~跟邻居借自行车时，我原本想取了就走，免得问太多。后来我注意到她把尾灯用力推到位，便请她再示范一次，还特意自己试了试。
We agreed on Sunday as the latest day to return it. She made it clear that the cable should pass through the frame as well as a rail. I left room for a quick check before the ride instead of assuming the bike would be ready for me.~我们商定最迟周日归还。她明确告诉我，锁缆既要穿过车架，也要穿过固定栏杆。我也在出发前留了几分钟检查，没有直接假定自行车已经准备好。
When I brought it back, the rear light was working but the tyre felt softer. I told her what I'd noticed and offered to pump it up. I didn't know whether that would solve the problem. It was still a more useful handover than saying everything was fine just because I had managed to get home.~归还时尾灯还正常，但后胎感觉软了一点。我告诉她我发现的情况，并提出可以打打气。我不知道这样能不能解决问题，不过这总比因为自己骑回来了，就说一切正常更有用。
pick notice make agree clear leave
用代词写一句说你可以晚些来取。~I can pick it up later this evening.
提醒同伴留意盖子卡入时的声音。~Notice how the lid clicks when it locks into place.
每次借工具都特意问应何时归还。~I make a point of asking when a borrowed tool needs to be returned.
与同事约定周一上午交还测试件。~We agreed on Monday morning for the return of the test unit.
说明索具必须绕过固定点，还要留验收时间。~Make it clear that the strap must go around a fixed point, and leave room for a final check.
What did the neighbour demonstrate?~How to push the rear light securely into its bracket.
How should the bicycle be locked?~Run the cable through the frame and around a fixed rail.
What does the speaker tell the owner on return?~The light worked, but the rear tyre felt softer.
用脱稿清单复述借车前、出发前、归还时分别做什么。
就一次借用经历做口头复盘。说一条明确的约定、一个实际测试和一项发现。
写条向朋友归还东西的短信，交代一个观察和一个可选的补救。
I've put the bike back by your door. The rear tyre felt softer on the way home. I can pump it up if you'd like.

d26|business|B2|An observation isn't a diagnosis
技术售后。把现象、推测和下一步分开。联系主课检查自行车后胎。
先报看到什么，再说明证据指向哪里，最后提出低成本检查。练习 may have 和 as far as。
重读 SOFT、LEAK 与 FROM THE VALVE。as far as I 的几个小词紧连。
The customer reported that a wheel felt soft after ten minutes of use. As far as I could tell from the photograph, there was no visible damage. That didn't rule out a leak. I asked them to double-check the valve and tell me whether they could hear air escaping.~客户说，轮子用十分钟后感觉发软。据照片所能判断，表面看不出破损，但这不能排除漏气。我请他们再检查气门嘴，告诉我是否能听见漏气声。
The description could point to a loose valve. I made it clear that we hadn't confirmed the cause. I asked the team to hold off on ordering a replacement and agreed on a simple check so the customer could tell two possible causes apart.~描述可能指向气门嘴松动，但我明确说还未确认原因。我请团队先别订替换件，并约定做一次简单检查，帮客户区分两种可能原因。
I wrote the next message in two parts. One listed what we had actually observed. The other explained what a different result would mean. If the valve held pressure overnight, we'd check a different part of the assembly in the morning. I promised to get back to the customer after that check rather than assign blame before the results were in.~我把下一条消息分两部分。一部分列出我们实际观察到的现象，另一部分解释不同结果意味着什么。如果气门嘴整晚都保压，早上就检查总成的另外一个部位。我答应等查完回复客户，结果出来前先不归咎于任何一方。
asfar check evidence clear hold apart
谨慎说照片里看不出螺栓松动。~As far as I can tell from the photograph, the bolts aren't visibly loose.
请检查另一份记录里的动作速度。~Could you double-check the operating speed in the second record?
说差异可能指向传感器，但需要验证。~The difference could point to a sensor issue, but we need to verify it.
明确这次测试只做了三次循环。~Make it clear that the test covered only three cycles.
请先别订零件，做对比试验以区分原因。~Let's hold off on ordering parts until a comparison test can help us tell the causes apart.
What observation could the customer verify?~The wheel felt soft after ten minutes and might have been losing air.
What was only one possible explanation?~A loose valve.
What would the team do if the valve held pressure overnight?~Inspect a different part of the assembly the next morning.
用三句脱稿分别说事实、可能解释和下一个验证动作。
模拟回复一个产品卡顿的客户。先问测试条件，再给一个带条件的下一步。
写一封 100 词内的技术更新。分别用 observed 和 may 表达不同证据强度。
We observed the symptom twice under the same load. The description may point to a loose valve, but we'd like to confirm that with a separate pressure check.

d27|opinion|B2|A rule people can actually follow
讨论操作要求怎样写才可执行。联系主课自行车停放和锁缆。
从为什么出错反推规则内容。用 instead of 连接旧建议和具体替代。
重读 FRAME、FIXED RAIL 和 FRONT WHEEL，三个名词短语分开一拍。
A sign told people to lock their bicycles securely. Most riders probably agreed with the advice, but it didn't say which part of the bike to lock. I came up with a version that named the frame and a fixed rail. It gave people a method they could use at once.~牌子提醒大家把自行车锁牢。大多数骑车人可能都认同，却没说锁车的哪个部位。我想了个改法，直接点出车架和固定栏杆。这样现场的人立刻有办法照做。
I'd start with the action instead of the warning. There is a trade-off between short wording and enough detail to avoid a mistake. It's worth showing one example. A picture could make it clear that passing a cable through the front wheel alone leaves the rest of the bicycle unprotected.~我会先写怎么做，再写警告。既要文字简短，也要给出足够细节以免出错，两者需要取舍。值得放一个例子。一张图就能说明，只锁前轮的话，自行车其他部分仍然没锁住。
Before printing the sign, ask someone unfamiliar with the rack to lock a bicycle using only the instructions. If they have to ask where a cable goes, change the wording or the picture. The point is to observe what readers can do with the instruction, rather than collect votes about which version looks better.~印制前，请一个不熟悉车架的人只看说明来锁车。如果对方还得问锁缆怎么穿，就改文字或图。重点是观察读者能否照着做，而不只是收集大家觉得哪个版本更好看的投票。
come start insteadof trade worth clear
为包装说明提出一条明确改法。~I came up with a version of the instructions that names the side that should face up.
先从操作开始，再说注意事项。~Start with the action and put the warning underneath.
用一张有箭头的图取代一整段文字。~Use a picture with an arrow instead of adding another paragraph.
比较现场说明的简洁与具体两个需求。~There's a trade-off between keeping the sign short and giving readers enough detail.
在说明书中明确检查哪条尺寸，并附一张图。~It's worth adding a diagram to make it clear which dimension to check.
Why wasn't the original sign actionable?~It said to lock securely but didn't specify which parts to attach.
What should the new image show?~The cable passing through the frame and a fixed rail, rather than just through a removable wheel.
How should the writer test the revised sign?~Watch someone unfamiliar with the rack use only the instructions.
脱稿解释一个错误动作为什么容易发生，然后给一句更好的说明。
选一个你常用的工作说明。说说它的目的，以及怎样观察别人是否真能执行。
重写一段针对初次使用者的设备说明。先给动作，然后给一个可检查的结果。
Pass the cable through the frame and around a fixed rail. Before you leave, pull gently on the cable to check that it is attached to both.

d28|story|B2|The glass in the tyre
叙事。修补轮胎时出现一个小线索，改变对事因的看法。联系主课漏气与归还。
旧解释 → 新观察 → 检查 → 给下一位借用者留下有用信息。练习叙事过去完成时。
重读 GLASS 和 TYRE。I had assumed 清楚保留 had，后半句自然提速。
I thought the pump had caused the problem because the tyre felt soft just after I'd used it. I mentioned that to the owner, who asked whether I had actually seen air escape from the valve. I hadn't. We sat down with the wheel between us and looked at it again.~因为刚用过打气筒，轮胎就显得软，我以为问题出在打气筒。我跟车主说了这事，她问我是否真的看到气体从气门嘴漏出来。我没有。我们把车轮放在中间坐下来，再仔细看了一遍。
A tiny piece of glass stood out against the rubber. It turned out to be close to the hole in the inner tube. That cleared up the confusion about the pump. We ended up removing the glass before changing the tube, so it wouldn't puncture the new one.~一小片玻璃在黑色橡胶上显得很明显，原来它就在内胎破口附近。这一下就解释清楚了，为什么不该怪打气筒。我们先取掉玻璃再换内胎，免得新内胎也被刺穿。
I wrote a short note for the next borrower. It said where the spare tube was and what we'd actually fixed. I left out my first guess about the pump. If the tyre felt soft after the next ride, there was a useful starting point for another check, rather than an old story that might send someone looking in the wrong place.~我给下一位借用者写了一条短消息，交代备用内胎放哪儿，以及我们实际修了什么。我没有写最初对打气筒的猜测。要是下次骑完又觉得轮胎软，对方手里会有下一次检查的起点，而不是一段把人带偏的旧故事。
sit stand turn clearup end
与车间同事坐下来一项项过照片。~I sat down with the workshop team to go through the photos.
在记录中，一项结果特别显眼。~One result stood out in the record.
解释最后发现就是标签贴反了。~It turned out to be a label that had been put on backwards.
一张照片就把事情弄清楚了。~One photo cleared up the confusion.
最后先拆掉旧密封再测试。~We ended up removing the old seal before we tested the assembly.
What did the narrator first blame?~The pump, though there was no direct observation of a leaking valve.
Which detail changed the explanation?~A piece of glass close to the puncture in the inner tube.
What did they communicate to the next borrower?~Where to find the spare and what had actually been repaired.
先说你当时怎么想，再用一个肉眼可见的细节改变听者的预期。
讲一次工作或生活中先入为主的经历。描述你怎么发现证据不支持最初说法。
给下一位使用者写条交接消息。写已观察、已处理和再次发生时的检查起点。
We removed a small piece of glass and replaced the inner tube. The spare tube is in the lower drawer. If the tyre feels soft again, check that area first.

d29|business|B2|A smaller batch, a clearer quote
商务报价。数量变化后解释单价和分批发货之间的关系。
说明报价变更的理由，给出细分和条件，不用笼统的价格不变。
重读 SIXTY、ONE HUNDRED、SETUP。the same 中 the 弱读。
The customer reduced the order from one hundred units to sixty. I explained that the unit price depended on how many parts shared the setup cost. It was worth showing that cost separately. That would help the buyer tell the first order and a later repeat order apart.~客户把订单从一百件减到六十件。我解释，单价取决于有多少零件分摊开机准备成本。值得把这笔成本另列一行，这样买家就能区分首单和后续补单。
We could make ten units earlier provided that the customer approved the sample that week. The rest would follow two weeks later. I made it clear that sending the first carton separately would add a freight charge. The buyer said they would compare both totals.~只要客户当周批准样品，我们就能先做十件，其余两周后再完成。我明确说明，把第一箱单独发走会增加一笔运费。买家说会比较两种方案的总价。
In the final email, I put the combined price next to the split delivery price. Under each total, I showed exactly what was included and when the goods could leave the warehouse. I asked only one question: do the first ten units justify the extra freight? The answer would tell us which quotation the customer actually needed.~在最终邮件里，我把合并发货总价和分批发货总价并排列出来。每个总价下面都注明具体所含费用，以及货物预计何时从仓库发出。我只问了一个问题：这十件能不能早到，值得多付一笔运费吗？答案会告诉我们客户究竟需要哪份报价。
depends worth apart provided clear
说明单价取决于有多少件共同分摊检测设置费。~The unit price depends on how many units share the test setup cost.
建议把样品收费单列一行。~It's worth listing the sample charge on a separate line.
区分原先按一百件的报价和现在的六十件报价。~These headings help the buyer tell the original quote for one hundred and the new quote for sixty apart.
只要本周签字批准，十件可先交。~We can deliver ten units first provided that approval comes through this week.
明确分两批有第二笔运费。~Make it clear that split delivery adds a second freight charge.
Why did the unit price rise?~Fewer parts shared the same setup cost.
What allows the first ten units to be ready earlier?~Sample approval that week.
Which decision did the email ask the customer to make?~Whether receiving ten units earlier was worth the additional freight.
脱稿说明为什么数量变动会改变单价，再说分批的条件和运费。
模拟一次报价协商。客户想把数量减半并要求保持单价，给出费用拆分或其他可行方案。
写一封报价更新邮件，区分首单、补单和分批选项。
The unit price is higher for sixty because the setup cost is the same. We can send ten units first if you need them urgently. The second transport charge is shown separately.

d30|daily|B2|My five-minute handoff
日记与工作技能。下班前给未来的自己留一条明天看得懂的说明。
对比随手留言与给下一步决策的信息。用完成时报告做好了什么。
重读 DONE、OPEN 和 NEXT。get back to 的 to 弱读。
I used to leave a note saying I'd dealt with an order and would check it again tomorrow. By morning I often couldn't work out what I'd checked or why the order was still open. Now I make a point of giving my future self three facts before I close the file.~我以前会留一句“订单处理过了，明天再查”。第二天却常想不起查过什么，也不记得订单为什么还未结。现在关文件前，我会特意给明天的自己留下三条事实。
I start with the last confirmed action. Then I write the open question and name the person who needs to get back to me. Finally, I set aside five minutes for the next action. The note is short enough to fit into the last few minutes of the day.~我从最后一项已确认的动作写起，接着写还未解决的问题，以及谁需要回复我。最后为下一步留出五分钟。备忘够短，下班前剩下那几分钟就能写完。
Today I wrote that the buyer had confirmed the dimensions but hadn't approved the delivery address. I added that Jo would call after lunch tomorrow. If I open the file before the call, I'll know exactly what I can do and what needs to wait. A note to myself works best when it reads like a handover to someone else.~今天我记下，买家已确认尺寸，但还没确认送货地址。我又写明 Jo 明天午饭后会来电。如果我在电话前打开文件，就知道哪些事可以做，哪些得等。写给自己的备忘，按交接给其他人的方式来写才最容易用。
deal work make start touch set
说你处理了报价里的一个问题。~I've dealt with the question about the quotation.
从记录中找出谁在等你的答复。~Can you work out who is waiting for my reply from this note?
特意记录最终确认的变更。~I make a point of recording the last confirmed change.
从已完成的事项开始写工作日志。~Start with the last thing you completed.
留出五分钟在客户回复前重新核对报价。~Set aside five minutes to check the quote before the customer gets back to you.
What was wrong with the old note?~It didn't say what had already been checked or why the order remained open.
Which decisions had the buyer already made?~The dimensions were confirmed, but the delivery address was still open.
When would Jo call?~After lunch the following day.
脱稿用三个短句交代一个还没做完的案例。
解释你的某个工作或生活习惯怎么变了。比较旧写法和新写法能让你做出的决定。
写一张第二天早上能立即使用的英文便签。用已确认、待回复和下一个动作组织。
The dimensions are confirmed. We're still waiting for the delivery address. Jo will call after lunch. Please hold off on printing the label until then.
`);

registerRecitations(`
d31|story|B2|The blue doormat
邻居代收快递。用一张送达照片复述如何发现地址冲突。
写已知记录，再用实物线索解开疑点。练习过去完成时和 evidence point to。
重读 BLUE、GREY 和 SAME NUMBER。as far as 的小词轻读。
The carrier's photograph showed a parcel on a blue doormat. Ours was grey. As far as I could tell, somebody had taken the box to a nearby house with the same number. I didn't know which street they had used, so I double-checked the postcode on the order.~快递照片上的包裹放在蓝色地垫上，可我家的地垫是灰色的。据我判断，大概有人把箱子送到了附近门牌号相同的一家。我不知道是哪条街，于是再核对订单上的邮编。
I came across the blue mat when I walked around the corner. I could see my initials on the label, but I left the box where it was. My neighbour brought it over later. It turned out to be easier to clear up the confusion than I'd expected.~我走过街角，碰巧发现了那块蓝色地垫。标签上能看到我名字的首字母，不过我把箱子留在原处。后来邻居把它送了过来。事情的来龙去脉比我预想的更容易弄清。
We took photographs before I opened the package because one corner had been crushed. Then I changed our delivery note to describe the entrance beside the corner shop. The old note gave a gate code which the driver hadn't needed in months. When the next parcel came, I checked the photograph to see whether the new instructions had worked.~箱子有个角被压瘪了，所以开箱前我们先拍了照。随后我改了送货说明，写明入口在街角店铺旁。旧说明还留着一个司机几个月没用过的门禁码。下一件包裹送来后，我特意看看照片，确认新说明是否起了作用。
asfar check comeacross turn clearup
据你看到的图片，包装方向好像弄反了。~As far as I can tell from the picture, the carton is upside down.
请同事再核对街道和邮编。~Could you double-check the street name and postcode?
在图纸文件夹中意外发现一份客户备注。~I came across a note from the customer in the drawing folder.
原来邻居已经代收了订单。~It turned out that my neighbour had already collected the order.
用一条精确说明澄清两个入口的区别。~A precise description should clear up the confusion about the two entrances.
What made the photograph suspicious?~It showed a blue mat instead of the grey mat at the correct entrance.
Why didn't the narrator take the box straight away?~It was on another person's property.
What did the narrator change for future deliveries?~The note now describes the entrance rather than giving an outdated code.
不看原文讲完整事件。把 tracking says、I observed 和 I decided 三种信息分开。
讲一次凭一张图片解决问题的经历。说明照片能证明什么、还缺什么。
写给承运方一条可验证的配送说明。包含一项区别地址的细节。
The entrance is beside the corner shop. Our doormat is grey. If the house number appears twice on your map, please confirm the postcode.

d32|business|B2|Photograph the packaging first
客户问题处理。先保存可核对证据，再开箱和沟通。联系主课记录破损外箱。
事实、证据和行动指令各有一行。用 before 和 provided that 把顺序写清楚。
重读 OUTER BOX、LABEL 和 OPEN。before you 前略停，you 弱读。
When the buyer said one corner of the carton had been crushed, I asked for a picture of the outer box before they opened it. I made it clear that we weren't asking them to prove who was responsible. We needed to keep track of what the carrier had delivered.~买家说一个箱角被压瘪了，我请他们在开箱前拍一张外箱照片。我明确说明，我们并不是要求他们证明谁该负责，而是需要记录承运方实际送来了什么。
They sent a photograph with the label visible. I reached out to the carrier and agreed on a reference for the case. In the meantime, I asked the buyer to set aside the carton so it could be checked if the contents turned out to be damaged.~买家发来一张能看清标签的照片。我联系承运方，为这件事确认了一个处理编号。同时请买家先留好纸箱，以便发现箱内物品受损时能够核查。
The parts were fine, but the carton was too weak to use again. I recorded the outcome as damaged packaging with no visible damage to the contents. That description helped the warehouse review the packing method without creating the impression that the buyer had rejected the parts. The customer received a clear record to keep with the order.~零件没有问题，不过箱子已经不够结实，不能再用。我将结果记为“包装损坏，内件无可见损伤”。这个说法有助于仓库复盘包装方式，也不会让人误以为买家拒收了零件。客户也收到一份可以随订单归档的记录。
clear keep reach agree mean set
明确请拍包装照片是为了保留证据。~I want to make it clear that the photos are for our delivery record.
跟踪每个箱子的标签和批号。~Please keep track of the label and batch number on each carton.
联系货代询问应当用哪个编号。~I'll reach out to the forwarder and ask which reference to use.
与同事商定一个工单编号。~We agreed on a reference number for the case.
等待回复期间，先把损坏纸箱留出来。~In the meantime, please set aside the damaged carton.
Why did the seller want a photo before opening?~It would document the condition and label of the delivered carton.
What was damaged?~The outer carton. There was no visible damage to the contents.
What did accurate wording allow the warehouse to do?~Review the packing method without mistaking the report for a rejection.
用三句话复盘客户观察、你提出的动作和最后的结果。
给一位刚收到压坏纸箱的客户打电话。解释为何要先拍、哪些角度有用、何时可开箱。
写一封客户邮件，写清照片、保留物品与下次更新时间。
Could you take one photo showing the label and one showing the crushed corner before opening it? Please keep the box until we hear back from the carrier.

d33|opinion|B2|What the photograph can prove
讨论证据边界。送达照片能说明有包裹在画面中，并不自动证明地址正确。联系主课签收证据。
提出一个限定性主张，找两项可查事实，再给出一种能降低误判的做法。
重读 SHOWS、DOOR 和 PROVE，最后一个词在逻辑对比中重读。
A delivery photo may show when a box was left and what the doorstep looked like. It doesn't necessarily tell us whether the box reached the right house. A different doormat may point to a mistake, but a homeowner could have replaced the mat since the last visit.~送达照片可能能反映箱子何时放下、门口是什么样子，却未必能告诉我们箱子到了正确的房子。地垫不同可能提示送错，但住户也有可能在上次来访后换过地垫。
I'd start with two independent details, such as the full postcode and the location of the entrance. It's worth comparing both before reaching a conclusion. The correct address may fit the label even if a driver couldn't tell two neighbouring houses apart. A distinctive landmark can clear up the confusion.~我会从两条相互独立的细节入手，比如完整邮编和入口位置。下结论前值得把两项都比一比。即使标签写的是正确地址，司机也可能分不清两家相邻的房子。一个醒目的地标可以澄清情况。
The same principle applies to photographs of a test. A close-up can establish where a scratch appears, but it may not show the orientation of the part or what happened just before the test. Read a photograph alongside a record of who took it, which item it shows and when it was taken.~同样的原则也适用于测试照片。特写能说明划痕的位置，却不一定显示零件装配方向，也可能看不出测试刚开始前发生了什么。最好和照片的拍摄者、所示物品和拍摄时间的记录对照着看。
evidence start worth fit apart clearup
一个读数可能提示检测位置偏了。~The reading might point to a difference in measuring position.
先从照片的时间和拍摄对象入手。~Start with when the photograph was taken and what it shows.
下结论前再查两条独立记录。~It's worth checking two independent records before drawing a conclusion.
两个编号格式太相似，工作人员分不清。~The numbers look so similar that staff can't tell them apart.
用有日期的全景照片澄清装配位置。~A dated wide shot could clear up the confusion about the mounting position.
Why is a different doormat inconclusive?~It might be a different house, but the occupant could have changed the mat.
Which two facts are worth comparing?~The full postcode and entrance location.
What additional evidence makes a test photo useful?~A record of the maker, item depicted and time.
脱稿解释一种证据能说明什么，接着明确它无法指出的两个事实。
拿一件商品或案例照片作示例，说明怎样给照片加上文字证据。
写一则谨慎的检查报告，用一条可确认观察和一条待验证解释。
The photograph shows a crushed outer corner. It may point to damage in transit, but we'd need to check the packaging before drawing a conclusion.

d34|daily|B2|Take the old note off the door
生活日常。处理长期未更新的说明和门禁信息。联系主课修改送货备注。
用 used to 和 now 对比旧说明与眼下现实，再用一条简单规则收束。
重读 OLD CODE、GATE 和 AFTERNOON。used to 在自然语流中轻读。
I used to keep the delivery note in a folder and copy it every time I placed an order. The note included a gate code, even though the gate now stayed open in the afternoon. I hadn't noticed how an old instruction had become part of a routine.~我以前把送货说明存在一个文件夹里，每次下单都复制。说明里写着门禁码，但现在下午门一直开着。我没注意到一条过时的说明已经成了习惯的一部分。
I started with what the driver actually needed. The correct door is beside a corner shop, not at the front of the building. It was worth naming the landmark instead of repeating the code. I made a point of double-checking the note before saving it.~我从司机实际需要的信息着手。正确的门在街角店铺旁，在大楼正门处是找不到的。直接写出地标，比重复门禁码更有用。我保存前还特意再核对了一遍新说明。
At first I wanted to add more directions about where to park. Then I thought about the driver reading the message quickly on a small screen. I kept the entrance and the phone number and left out everything that applied only to me. Now when a delivery goes wrong, I read the existing note before I write another one.~起初我还想多写些停车指引。后来想到司机可能是在小屏幕上匆匆读，我只保留入口和联系电话，删掉了只对我自己有用的信息。现在一遇到配送问题，我会先读现有说明，再考虑补一条。
notice start worth insteadof make check
注意旧说明何处与实际流程不一致。~Notice how the old note sends readers to a door that's now locked.
从收货人真正需要的信息开始。~Start with what the recipient actually needs to know.
给老客户记录的新地址值得确认两次。~It's worth double-checking the new address for a long-standing customer.
用附近地标代替无关的整段描述。~Name a nearby landmark instead of giving a long description of the building.
每回报价都特意确认现有价格。~I make a point of checking the current price before reusing a quote.
What old information was copied into new orders?~An unnecessary gate code.
What landmark identified the right door?~The corner shop.
Why didn't the writer add every detail that came to mind?~The driver needed a quick, usable note for a small screen.
分三句说出旧习惯、新检查标准、删掉了什么。
找一个你还在用的备忘或模板，说清什么过时、现在该按什么流程。
重写自己常用的一段说明。删去过时的信息，并为读者写一个清楚动作。
Use the door next to the corner shop. The gate is open in the afternoon. Call me if the entrance is locked.

d35|business|B2|When a delivery record needs a correction
商务书面沟通。已知门口拍照地点有误，需要在记录上加上可追踪的更正。
先澄清错误版本，解释更正依据，再说明后续由谁跟进。练习被动和 as far as。
重读 INCORRECT、UPDATED 和 ORIGINAL RECORD。get back to you 中 to you 连贯。
The tracking record showed delivery at two twelve. The customer's photograph showed that their entrance looked different from the one in the carrier's photograph. As far as I could tell, the event had been entered correctly but attached to the wrong address. I reached out to the depot for confirmation.~运输记录显示两点十二分已送达。客户拍的入口和承运方的照片对不上。据现有线索判断，配送事件可能录入无误，但挂到了错误地址上。我联系分拨站确认。
The depot agreed to keep the original time and add a correction to the delivery address. I made it clear that the new entry should say who verified it. In the meantime, I asked the customer to hold off on submitting a duplicate claim.~分拨站同意保留原来的时间，并为配送地址添加更正。我明确提出，新记录应注明核实人。与此同时，我请客户先别重复提交索赔。
I sent the corrected record with a two-sentence explanation. The first said what had changed. The second told the customer whether they needed to do anything. By the time another colleague reviewed the case, they could see both the mistake and how it had been resolved. They didn't have to reconstruct the exchange from six separate messages.~我发出更正记录并附了两句话。第一句写明改了什么，第二句告诉客户现在是否还需要采取行动。另一位同事审核时，可以同时看到原错误和解决方式，不用从六条不同消息里重新拼出经过。
asfar reach clear mean hold
依据现有文件，发货日期无误，确认地址仍待查。~As far as I can tell from the record, the dispatch date is correct, but the address still needs checking.
主动联系仓库确认送达凭证编号。~I'll reach out to the warehouse to confirm the proof-of-delivery reference.
明确新记录要有核实人。~Make it clear that the updated record needs the verifier's name.
等待核实时，为同事预备新的时间线。~In the meantime, prepare a revised timeline for your colleague.
请先别重复提交同一索赔。~Please hold off on submitting a duplicate claim.
What did the depot agree to change?~The delivery address, with the original time kept in the record.
Which detail should identify the authority for the correction?~The name of the person who verified it.
What did the seller tell the customer with the update?~What changed and whether any further action was needed.
用三步脱稿讲一次更正，最后说明对方要不要回复。
模拟客户要求删除旧记录。解释保留记录并附注明日期的更正有什么用。
写一封更正邮件。写清错误字段、正确字段、来源和后续动作。
The original timestamp is correct. We've updated the delivery address using the depot's confirmation. You do not need to file a second claim.

d36|daily|B2|No more guessing at the front door
生活表达。把反复发生的小麻烦变成更清楚的习惯。联系主课同门牌号住宅。
先写重复出现的模式，再说一个几分钟可做的改变。练习完成时与一般现在时的区别。
重读 TWICE、ONE LINE 和 POSTCODE。on my way 的 on my 放轻。
A neighbour brought over a package for the second time that month. Both deliveries had gone to a house with the same number on a different street. I could have thanked her and left it there, but I wanted to work out why this kept happening.~那个月里邻居第二次替我送来包裹。两次都送到了另一条街同门牌号的家。我本可以道声谢就算了，但我想弄清楚为什么这事反复发生。
I set aside five minutes and read the delivery note as if I were a driver. The gate code stood out, but the street and postcode didn't. I made a point of putting them on the first line and added a landmark. I'd rather fix the instruction than ask my neighbour to keep bringing boxes over.~我留出五分钟，假装自己是司机来读送货说明。门禁码很显眼，街道和邮编却不显眼。我特意把它们放在首行，再加上一个地标。比起总麻烦邻居送箱子，我宁愿把说明改好。
A week later the driver phoned and asked which side of the shop the door was on. That was a better question than where the house was. I answered it and added the detail the next day. In the end, the best instruction came from paying attention to the question people still asked after reading it.~一周后司机打电话问，门在店铺哪一边。比起问整栋房子在哪儿，这个问题已经具体多了。我回答后第二天把细节补进说明。结果，最有用的指引来自留意人们读完后还会问哪一句。
work set stand make rather
弄清楚为什么地址总被复制错。~I want to work out why the address keeps getting copied incorrectly.
留出五分钟试读现在的说明。~Set aside five minutes to read through the current instructions.
让新日期醒目一些，让旧版本进档案。~Make the new date stand out and archive the old version.
特意问读者还需要哪条信息。~I make a point of asking which detail the reader still needs.
我宁可消除流程的歧义，也不想每次临时澄清。~I'd rather make the procedure clearer than clear up the same confusion every time.
What repeated problem prompted the rewrite?~Packages kept reaching a house with the same number on the wrong street.
Which details became more prominent?~The street and postcode, with a landmark added.
How did the driver's later question help?~It revealed the one useful detail still missing: which side of the shop.
脱稿从「发生两次」讲到「用实际问答改一次」。
谈一件你已经重复解释过几次的事情。用听者问的问题重新设计说明。
写一条 70–100 词的反思。指出你会怎样判断一次改进是否解决了问题。
The new note helped the driver find the shop. Their question showed I still needed to specify which side the entrance was on.
`);
