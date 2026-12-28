/* Loan check in other languages: Arabic, Vietnamese, Chinese (Simplified) and Hindi.
 *
 * How it works: the app is written in English. When a buyer picks another language (the buttons on the
 * first screen, or ?lang=ar|vi|zh|hi in the link), this file swaps the English text on screen for the
 * translation as the app draws it. Anything without a translation stays in English.
 *
 * Legal notices stay in English on purpose (the Credit Guide wording, privacy collection notices,
 * consents, the comparison rate warning and licence details). The first screen tells the buyer this,
 * in their language, with the free interpreter line (TIS National 131 450).
 *
 * These translations were written without a native speaker. Have each language checked by a native
 * speaker before promoting it, and change a line here if a better wording is found.
 * Each row: [English, Arabic, Vietnamese, Chinese (Simplified), Hindi]
 */
(function () {
  'use strict';
  var CODES = ['en', 'ar', 'vi', 'zh', 'hi'];
  var NAMES = { en: 'English', ar: 'العربية', vi: 'Tiếng Việt', zh: '简体中文', hi: 'हिन्दी' };
  var ENGLISH_NAMES = { ar: 'Arabic', vi: 'Vietnamese', zh: 'Chinese (Simplified)', hi: 'Hindi' };
  var HTML_LANG = { en: 'en-AU', ar: 'ar', vi: 'vi', zh: 'zh-Hans', hi: 'hi' };
  var IDX = { ar: 1, vi: 2, zh: 3, hi: 4 };

  var T = [
    // first screen and Credit Guide headings
    ['Credit Guide', 'دليل الائتمان', 'Hướng dẫn Tín dụng', '信贷指南', 'क्रेडिट गाइड'],
    ['Home loan health check', 'فحص صحة قرض المنزل', 'Kiểm tra sức khỏe khoản vay mua nhà', '房贷健康检查', 'होम लोन हेल्थ चेक'],
    ['Home loan rates', 'أسعار قروض المنازل', 'Lãi suất vay mua nhà', '房贷利率', 'होम लोन दरें'],
    ['Check your home loan', 'افحص قرض منزلك', 'Kiểm tra khoản vay mua nhà của bạn', '检查您的房贷', 'अपना होम लोन जाँचें'],
    ['Your home loan rates for a purchase', 'أسعار قرض منزلك لشراء عقار', 'Lãi suất vay mua nhà của bạn khi mua bất động sản', '您购房的房贷利率', 'खरीद के लिए आपकी होम लोन दरें'],
    ['The loans that fit your situation, best rate first', 'القروض التي تناسب وضعك، بدءًا بأفضل سعر', 'Các khoản vay phù hợp với hoàn cảnh của bạn, lãi suất tốt nhất trước', '适合您情况的贷款，最优利率排在最前', 'आपकी स्थिति के अनुकूल लोन, सबसे अच्छी दर पहले'],
    ['The loans that fit your purchase, best rate first', 'القروض التي تناسب عملية الشراء، بدءًا بأفضل سعر', 'Các khoản vay phù hợp với giao dịch mua của bạn, lãi suất tốt nhất trước', '适合您购房的贷款，最优利率排在最前', 'आपकी खरीद के अनुकूल लोन, सबसे अच्छी दर पहले'],
    ['What you could save each month and each year', 'ما يمكنك توفيره كل شهر وكل سنة', 'Số tiền bạn có thể tiết kiệm mỗi tháng và mỗi năm', '您每月和每年可以节省多少', 'आप हर महीने और हर साल कितनी बचत कर सकते हैं'],
    ['Ways to lower your monthly repayments', 'طرق لتخفيض أقساطك الشهرية', 'Cách giảm số tiền trả góp hàng tháng', '降低每月还款额的方法', 'मासिक किस्त कम करने के तरीके'],
    ['Whether it is affordable, tested the way lenders test it', 'هل القرض في متناولك، مُختبرًا بالطريقة التي يختبر بها المقرضون', 'Bạn có đủ khả năng chi trả không, được kiểm tra theo cách bên cho vay kiểm tra', '您是否负担得起，按贷款机构的方式测试', 'क्या यह आपकी पहुँच में है, उसी तरह जाँचा गया जैसे लेंडर जाँचते हैं'],
    ['Your Loan Health Score, and a copy to keep', 'درجة صحة قرضك، ونسخة تحتفظ بها', 'Điểm Sức khỏe Khoản vay của bạn, và một bản để lưu giữ', '您的贷款健康评分，以及一份留存副本', 'आपका लोन हेल्थ स्कोर, और रखने के लिए एक कॉपी'],
    ['Your monthly repayments and borrowing power', 'أقساطك الشهرية وقدرتك على الاقتراض', 'Tiền trả góp hàng tháng và khả năng vay của bạn', '您的每月还款额和借贷能力', 'आपकी मासिक किस्तें और उधार लेने की क्षमता'],
    ['A copy to keep', 'نسخة تحتفظ بها', 'Một bản để lưu giữ', '一份留存副本', 'रखने के लिए एक कॉपी'],
    ['Your mortgage broker in Greater Western Sydney · FBAA member · complaints go to AFCA (free and independent)', 'وسيط الرهن العقاري الخاص بك في غرب سيدني الكبرى · عضو في FBAA · تُرفع الشكاوى إلى AFCA (مجانًا ومستقلة)', 'Môi giới thế chấp của bạn tại Đại Tây Sydney · thành viên FBAA · khiếu nại gửi đến AFCA (miễn phí và độc lập)', '您在大悉尼西区的房贷经纪人 · FBAA 会员 · 投诉可向 AFCA 提出（免费且独立）', 'ग्रेटर वेस्टर्न सिडनी में आपके मॉर्गेज ब्रोकर · FBAA सदस्य · शिकायतें AFCA को (निःशुल्क और स्वतंत्र)'],
    ['Before we talk rates', 'قبل أن نتحدث عن الأسعار', 'Trước khi nói về lãi suất', '在谈利率之前', 'दरों की बात करने से पहले'],
    ['Who we are', 'من نحن', 'Chúng tôi là ai', '我们是谁', 'हम कौन हैं'],
    ['Lenders we compare', 'المقرضون الذين نقارن بينهم', 'Các bên cho vay chúng tôi so sánh', '我们比较的贷款机构', 'जिन लेंडर्स की हम तुलना करते हैं'],
    ['How we are paid', 'كيف نتقاضى أجرنا', 'Cách chúng tôi được trả phí', '我们如何获得报酬', 'हमें भुगतान कैसे होता है'],
    ['Complaints', 'الشكاوى', 'Khiếu nại', '投诉', 'शिकायतें'],
    ['Referral', 'الإحالة', 'Giới thiệu', '推荐', 'रेफ़रल'],
    ['Read the full Credit Guide & Privacy Policy (PDF)', 'اقرأ دليل الائتمان الكامل وسياسة الخصوصية (PDF، بالإنجليزية)', 'Đọc toàn bộ Hướng dẫn Tín dụng & Chính sách Quyền riêng tư (PDF, tiếng Anh)', '阅读完整的信贷指南和隐私政策（PDF，英文）', 'पूरी क्रेडिट गाइड और प्राइवेसी पॉलिसी पढ़ें (PDF, अंग्रेज़ी में)'],
    ['Continue to rates', 'المتابعة إلى الأسعار', 'Tiếp tục xem lãi suất', '继续查看利率', 'दरें देखने के लिए आगे बढ़ें'],
    ['Legal notices on these screens (the Credit Guide, privacy notices, consents and the comparison rate warning) stay in English. For help reading them, call TIS National on 131 450 and ask for an interpreter to call Aneis on 0404 501 542.',
      'تبقى الإشعارات القانونية في هذه الشاشات (دليل الائتمان، وإشعارات الخصوصية، والموافقات، وتحذير سعر المقارنة) باللغة الإنجليزية. للمساعدة في قراءتها، اتصل بخدمة TIS National على الرقم 131 450 واطلب مترجمًا فوريًا للاتصال بـ Aneis على الرقم 0404 501 542.',
      'Các thông báo pháp lý trên các màn hình này (Hướng dẫn Tín dụng, thông báo quyền riêng tư, các nội dung đồng ý và cảnh báo lãi suất so sánh) được giữ bằng tiếng Anh. Để được giúp đọc, hãy gọi TIS National theo số 131 450 và nhờ thông dịch viên gọi cho Aneis theo số 0404 501 542.',
      '这些页面上的法律声明（信贷指南、隐私声明、同意条款和比较利率警告）保留英文。如需帮助阅读，请致电 TIS National 131 450，请口译员为您接通 Aneis（电话 0404 501 542）。',
      'इन स्क्रीनों पर कानूनी सूचनाएँ (क्रेडिट गाइड, प्राइवेसी सूचनाएँ, सहमतियाँ और तुलना दर की चेतावनी) अंग्रेज़ी में ही रहती हैं। इन्हें पढ़ने में मदद के लिए TIS National को 131 450 पर कॉल करें और दुभाषिए से Aneis को 0404 501 542 पर कॉल करवाने को कहें।'],
    ['This translation was made by computer. If anything is unclear, ask Aneis.', 'هذه الترجمة آلية. إذا كان أي شيء غير واضح، اسأل Aneis.', 'Bản dịch này do máy thực hiện. Nếu có gì chưa rõ, hãy hỏi Aneis.', '本译文由机器生成。如有不清楚之处，请咨询 Aneis。', 'यह अनुवाद मशीन द्वारा किया गया है। कुछ भी स्पष्ट न हो तो Aneis से पूछें।'],

    // questions: your loan
    ['Check your current loan', 'افحص قرضك الحالي', 'Kiểm tra khoản vay hiện tại', '检查您目前的贷款', 'अपना मौजूदा लोन जाँचें'],
    ['Get your indicative rate', 'احصل على سعرك الاسترشادي', 'Nhận lãi suất tham khảo của bạn', '获取您的参考利率', 'अपनी सांकेतिक दर पाएँ'],
    ['What brings you in?', 'ما الذي أتى بك؟', 'Bạn cần hỗ trợ việc gì?', '您需要什么帮助？', 'आप किस लिए आए हैं?'],
    ['Lower my repayments', 'تخفيض أقساطي', 'Giảm tiền trả góp', '降低我的还款额', 'मेरी किस्तें कम करें'],
    ['My fixed rate is ending', 'سعري الثابت على وشك الانتهاء', 'Lãi suất cố định của tôi sắp hết', '我的固定利率即将到期', 'मेरी फ़िक्स्ड दर खत्म हो रही है'],
    ['Consolidate debts', 'دمج الديون', 'Gộp các khoản nợ', '合并债务', 'कर्ज़ एक साथ करें'],
    ['Self-employed loan', 'قرض لأصحاب الأعمال الحرة', 'Khoản vay cho người tự kinh doanh', '自雇人士贷款', 'स्व-रोज़गार वालों के लिए लोन'],
    ['ATO / tax debt', 'دين ضريبي / ATO', 'Nợ thuế / ATO', 'ATO / 税务欠款', 'ATO / टैक्स का कर्ज़'],
    ['Something else', 'شيء آخر', 'Việc khác', '其他', 'कुछ और'],
    ['Buying a home', 'شراء منزل', 'Mua nhà', '购房', 'घर खरीदना'],
    ['First home buyer', 'مشترٍ لأول منزل', 'Người mua nhà lần đầu', '首次购房者', 'पहली बार घर खरीदने वाले'],
    ['First home buyers', 'مشترو المنزل الأول', 'Người mua nhà lần đầu', '首次购房者', 'पहली बार घर खरीदने वाले'],
    ['Investment', 'استثمار', 'Đầu tư', '投资', 'निवेश'],
    ['Purchase price', 'سعر الشراء', 'Giá mua', '购买价格', 'खरीद मूल्य'],
    ['Deposit / savings available', 'الدفعة الأولى / المدخرات المتاحة', 'Tiền đặt cọc / tiết kiệm sẵn có', '首付 / 可用储蓄', 'डिपॉज़िट / उपलब्ध बचत'],
    ['Buying to', 'الشراء بغرض', 'Mua để', '购房目的', 'खरीदने का उद्देश्य'],
    ['First home?', 'أول منزل؟', 'Nhà đầu tiên?', '首套房？', 'पहला घर?'],
    ['Property value (your best estimate)', 'قيمة العقار (أفضل تقدير لديك)', 'Giá trị bất động sản (ước tính tốt nhất của bạn)', '房产价值（您的最佳估计）', 'प्रॉपर्टी का मूल्य (आपका सबसे अच्छा अनुमान)'],
    ['Property suburb or postcode', 'ضاحية العقار أو الرمز البريدي', 'Khu vực (suburb) hoặc mã bưu điện của bất động sản', '房产所在区或邮编', 'प्रॉपर्टी का सबर्ब या पोस्टकोड'],
    ['The property is', 'العقار', 'Bất động sản này là', '该房产用途', 'प्रॉपर्टी है'],
    ['Owner-occupier', 'للسكن الشخصي', 'Để ở', '自住', 'स्वयं रहने के लिए'],
    ['Investor', 'للاستثمار', 'Để đầu tư', '投资', 'निवेश के लिए'],
    ['Your current loan', 'قرضك الحالي', 'Khoản vay hiện tại của bạn', '您目前的贷款', 'आपका मौजूदा लोन'],
    ['Balance owing', 'الرصيد المستحق', 'Dư nợ còn lại', '未还余额', 'बकाया राशि'],
    ['Current lender', 'المقرض الحالي', 'Bên cho vay hiện tại', '目前的贷款机构', 'मौजूदा लेंडर'],
    ['Lender name', 'اسم المقرض', 'Tên bên cho vay', '贷款机构名称', 'लेंडर का नाम'],
    ['Current interest rate (% a year)', 'سعر الفائدة الحالي (% سنويًا)', 'Lãi suất hiện tại (% mỗi năm)', '目前利率（年利率 %）', 'मौजूदा ब्याज दर (% प्रति वर्ष)'],
    ['Rate type now', 'نوع السعر حاليًا', 'Loại lãi suất hiện tại', '目前的利率类型', 'अभी दर का प्रकार'],
    ['Variable', 'متغير', 'Thả nổi', '浮动', 'वेरिएबल'],
    ['variable', 'متغير', 'thả nổi', '浮动', 'वेरिएबल'],
    ['Fixed', 'ثابت', 'Cố định', '固定', 'फ़िक्स्ड'],
    ['How do you repay it now?', 'كيف تسدده حاليًا؟', 'Hiện bạn trả nợ thế nào?', '您现在如何还款？', 'अभी आप इसे कैसे चुकाते हैं?'],
    ['Principal & interest', 'أصل القرض والفائدة', 'Gốc và lãi', '本金和利息', 'मूलधन और ब्याज'],
    ['Interest only', 'الفائدة فقط', 'Chỉ trả lãi', '只付利息', 'केवल ब्याज'],
    ['Monthly repayment now (optional)', 'القسط الشهري الحالي (اختياري)', 'Số tiền trả hàng tháng hiện nay (không bắt buộc)', '目前每月还款额（可选）', 'अभी मासिक किस्त (वैकल्पिक)'],
    ['Years left on the loan (optional)', 'السنوات المتبقية على القرض (اختياري)', 'Số năm còn lại của khoản vay (không bắt buộc)', '贷款剩余年限（可选）', 'लोन के बचे हुए साल (वैकल्पिक)'],
    ['Quick loan health check', 'فحص سريع لصحة القرض', 'Kiểm tra nhanh sức khỏe khoản vay', '快速贷款健康检查', 'लोन की त्वरित हेल्थ चेक'],
    ['Optional, one tap each: the same Loan Health Score as on our website.', 'اختياري، نقرة واحدة لكل سؤال: نفس درجة صحة القرض الموجودة على موقعنا.', 'Không bắt buộc, mỗi câu một lần chạm: cùng Điểm Sức khỏe Khoản vay như trên trang web của chúng tôi.', '可选，每题点一下即可：与我们网站上的贷款健康评分相同。', 'वैकल्पिक, हर सवाल पर एक टैप: वही लोन हेल्थ स्कोर जो हमारी वेबसाइट पर है।'],
    ['When did you last review your loan?', 'متى راجعت قرضك آخر مرة؟', 'Lần cuối bạn xem xét lại khoản vay là khi nào?', '您上次检查贷款是什么时候？', 'आपने आखिरी बार अपने लोन की समीक्षा कब की थी?'],
    ['Last loan review', 'آخر مراجعة للقرض', 'Lần xem xét khoản vay gần nhất', '上次检查贷款', 'पिछली लोन समीक्षा'],
    ['Do you use an offset or redraw?', 'هل تستخدم حساب المقاصة (offset) أو السحب المسبق (redraw)؟', 'Bạn có dùng tài khoản offset hoặc redraw không?', '您是否使用抵消账户（offset）或再提取（redraw）？', 'क्या आप ऑफ़सेट या रीड्रॉ का उपयोग करते हैं?'],
    ['Yes', 'نعم', 'Có', '是', 'हाँ'],
    ['Rarely', 'نادرًا', 'Hiếm khi', '很少', 'कभी-कभार'],
    ['No', 'لا', 'Không', '否', 'नहीं'],
    ['Paying monthly or annual account fees?', 'هل تدفع رسوم حساب شهرية أو سنوية؟', 'Bạn có trả phí tài khoản hàng tháng hoặc hàng năm không?', '是否支付月度或年度账户费？', 'क्या आप मासिक या वार्षिक अकाउंट फ़ीस देते हैं?'],
    ['Monthly or annual account fees', 'رسوم حساب شهرية أو سنوية', 'Phí tài khoản hàng tháng hoặc hàng năm', '月度或年度账户费', 'मासिक या वार्षिक अकाउंट फ़ीस'],
    ['Other debts (cards, car or personal loans)?', 'ديون أخرى (بطاقات، قروض سيارة أو قروض شخصية)؟', 'Các khoản nợ khác (thẻ, vay mua xe hoặc vay cá nhân)?', '其他债务（信用卡、车贷或个人贷款）？', 'अन्य कर्ज़ (कार्ड, कार या पर्सनल लोन)?'],
    ['Some', 'بعضها', 'Một ít', '有一些', 'कुछ'],
    ['Several', 'عدة ديون', 'Nhiều', '好几笔', 'कई'],
    ['Easily', 'بسهولة', 'Dễ dàng', '轻松应对', 'आसानी से'],
    ['Tight', 'بصعوبة', 'Khó khăn', '比较吃紧', 'मुश्किल से'],
    ['Happy with your lender?', 'هل أنت راضٍ عن المقرض؟', 'Bạn có hài lòng với bên cho vay không?', '您对贷款机构满意吗？', 'क्या आप अपने लेंडर से खुश हैं?'],
    ['Happy with your lender', 'الرضا عن المقرض', 'Hài lòng với bên cho vay', '对贷款机构的满意度', 'लेंडर से संतुष्टि'],
    ['Meh', 'إلى حدٍّ ما', 'Tạm được', '一般', 'ठीक-ठाक'],
    ['How do you want to repay the new loan?', 'كيف تريد سداد القرض الجديد؟', 'Bạn muốn trả khoản vay mới thế nào?', '您希望如何偿还新贷款？', 'आप नया लोन कैसे चुकाना चाहते हैं?'],
    ['New loan term', 'مدة القرض الجديد', 'Thời hạn khoản vay mới', '新贷款期限', 'नए लोन की अवधि'],
    ['Variable or fixed rate?', 'سعر متغير أم ثابت؟', 'Lãi suất thả nổi hay cố định?', '浮动利率还是固定利率？', 'वेरिएबल या फ़िक्स्ड दर?'],
    ['Show me both', 'أرني الاثنين', 'Cho tôi xem cả hai', '两者都显示', 'दोनों दिखाएँ'],
    ['Fix for how long?', 'التثبيت لأي مدة؟', 'Cố định trong bao lâu?', '固定多长时间？', 'कितने समय के लिए फ़िक्स?'],
    ['Any', 'أي مدة', 'Bất kỳ', '不限', 'कोई भी'],
    ['Loan features you want (tap any)', 'ميزات القرض التي تريدها (اختر ما تشاء)', 'Các tính năng khoản vay bạn muốn (chạm để chọn)', '您想要的贷款功能（可多选）', 'लोन की जो सुविधाएँ आप चाहते हैं (कोई भी टैप करें)'],
    ['Offset account', 'حساب المقاصة (offset)', 'Tài khoản offset', '抵消账户（offset）', 'ऑफ़सेट अकाउंट'],
    ['Offset', 'المقاصة (offset)', 'Offset', '抵消账户', 'ऑफ़सेट'],
    ['Redraw', 'السحب المسبق (redraw)', 'Redraw (rút lại tiền trả trước)', '再提取（redraw）', 'रीड्रॉ'],
    ['redraw', 'السحب المسبق', 'redraw', '再提取', 'रीड्रॉ'],
    ['Extra repayments', 'دفعات إضافية', 'Trả thêm', '额外还款', 'अतिरिक्त भुगतान'],
    ['Split loan', 'قرض مقسّم', 'Khoản vay chia tách', '分拆贷款', 'स्प्लिट लोन'],
    ['splits', 'التقسيم', 'chia tách', '分拆', 'स्प्लिट'],
    ['No annual fee', 'بدون رسوم سنوية', 'Không phí hàng năm', '无年费', 'कोई वार्षिक फ़ीस नहीं'],
    ['In a split, how much to fix?', 'في القرض المقسّم، كم تريد أن تثبّت؟', 'Trong khoản vay chia tách, cố định bao nhiêu?', '分拆贷款中，固定部分占多少？', 'स्प्लिट में कितना हिस्सा फ़िक्स करें?'],
    ['Loan', 'القرض', 'Khoản vay', '贷款', 'लोन'],
    ['Next: your income', 'التالي: دخلك', 'Tiếp theo: thu nhập của bạn', '下一步：您的收入', 'आगे: आपकी आय'],

    // income
    ['Your income and household', 'دخلك وأسرتك', 'Thu nhập và hộ gia đình của bạn', '您的收入和家庭', 'आपकी आय और परिवार'],
    ['Lenders work out what you can afford from this. Close estimates are fine.', 'يحسب المقرضون من هذه المعلومات ما يمكنك تحمّله. التقديرات القريبة كافية.', 'Bên cho vay dựa vào đây để tính khả năng chi trả của bạn. Ước tính gần đúng là được.', '贷款机构据此计算您的负担能力。大致估计即可。', 'लेंडर इसी से तय करते हैं कि आप कितना वहन कर सकते हैं। करीब का अनुमान काफ़ी है।'],
    ['Who is on the loan?', 'من المشترك في القرض؟', 'Ai đứng tên khoản vay?', '谁是贷款人？', 'लोन में कौन-कौन है?'],
    ['Just me', 'أنا فقط', 'Chỉ mình tôi', '只有我', 'सिर्फ़ मैं'],
    ['With partner / co-buyer', 'مع الشريك / مشترٍ مشارك', 'Cùng vợ/chồng / người đồng mua', '与伴侣 / 共同购房人', 'पार्टनर / सह-खरीदार के साथ'],
    ['Your work', 'عملك', 'Công việc của bạn', '您的工作', 'आपका काम'],
    ["Partner's work", 'عمل الشريك', 'Công việc của vợ/chồng', '伴侣的工作', 'पार्टनर का काम'],
    ['Full-time', 'دوام كامل', 'Toàn thời gian', '全职', 'फ़ुल-टाइम'],
    ['Part-time', 'دوام جزئي', 'Bán thời gian', '兼职', 'पार्ट-टाइम'],
    ['Casual', 'عمل عرضي', 'Thời vụ (casual)', '临时工', 'कैज़ुअल'],
    ['Contract', 'عقد', 'Hợp đồng', '合同工', 'कॉन्ट्रैक्ट'],
    ['Self-employed', 'عمل حر', 'Tự kinh doanh', '自雇', 'स्व-रोज़गार'],
    ['Your income per year, before tax', 'دخلك السنوي قبل الضريبة', 'Thu nhập mỗi năm của bạn, trước thuế', '您的税前年收入', 'आपकी सालाना आय, टैक्स से पहले'],
    ["Partner's income per year, before tax", 'دخل الشريك السنوي قبل الضريبة', 'Thu nhập mỗi năm của vợ/chồng, trước thuế', '伴侣的税前年收入', 'पार्टनर की सालाना आय, टैक्स से पहले'],
    ['Other income per year (rent, investments, optional)', 'دخل آخر سنويًا (إيجار، استثمارات، اختياري)', 'Thu nhập khác mỗi năm (tiền thuê, đầu tư, không bắt buộc)', '其他年收入（租金、投资，可选）', 'अन्य सालाना आय (किराया, निवेश, वैकल्पिक)'],
    ['Dependent children', 'الأطفال المُعالون', 'Số con phụ thuộc', '受抚养子女', 'आश्रित बच्चे'],
    ['Living expenses per month (optional: we use a benchmark if blank)', 'نفقات المعيشة شهريًا (اختياري: نستخدم معيارًا مرجعيًا إذا تُرك فارغًا)', 'Chi phí sinh hoạt mỗi tháng (không bắt buộc: để trống thì chúng tôi dùng mức chuẩn)', '每月生活开支（可选：留空则使用基准值）', 'हर महीने का रहने का खर्च (वैकल्पिक: खाली छोड़ने पर हम मानक अनुमान लेते हैं)'],
    ['Next: what you own and owe', 'التالي: ما تملكه وما عليك', 'Tiếp theo: tài sản và nợ của bạn', '下一步：您的资产和负债', 'आगे: आपकी संपत्ति और कर्ज़'],

    // own and owe
    ['What you own and what you owe', 'ما تملكه وما عليك من ديون', 'Tài sản bạn có và khoản nợ bạn mắc', '您的资产和负债', 'आपके पास क्या है और आप पर कितना कर्ज़ है'],
    ['Include everything, even small debts: lenders count them all. Leave blank anything that does not apply.', 'أدرج كل شيء، حتى الديون الصغيرة: المقرضون يحسبونها كلها. اترك فارغًا ما لا ينطبق عليك.', 'Hãy ghi tất cả, kể cả nợ nhỏ: bên cho vay tính hết. Để trống mục nào không áp dụng.', '请全部填写，即使是小额债务：贷款机构都会计算。不适用的项目请留空。', 'सब कुछ शामिल करें, छोटे कर्ज़ भी: लेंडर सभी गिनते हैं। जो लागू न हो उसे खाली छोड़ दें।'],
    ['What you own', 'ما تملكه', 'Tài sản của bạn', '您的资产', 'आपकी संपत्ति'],
    ['Savings and cash', 'المدخرات والنقد', 'Tiền tiết kiệm và tiền mặt', '储蓄和现金', 'बचत और नकद'],
    ['In offset or redraw now', 'المبلغ حاليًا في حساب المقاصة أو السحب المسبق', 'Hiện có trong offset hoặc redraw', '目前在抵消账户或再提取中的金额', 'अभी ऑफ़सेट या रीड्रॉ में'],
    ['Superannuation (total)', 'صندوق التقاعد (الإجمالي)', 'Quỹ hưu trí (tổng)', '养老金（总额）', 'सुपरएनुएशन (कुल)'],
    ['Other property (value)', 'عقارات أخرى (القيمة)', 'Bất động sản khác (giá trị)', '其他房产（价值）', 'अन्य प्रॉपर्टी (मूल्य)'],
    ['Shares and investments', 'الأسهم والاستثمارات', 'Cổ phiếu và đầu tư', '股票和投资', 'शेयर और निवेश'],
    ['Cars and other assets', 'السيارات والأصول الأخرى', 'Xe và tài sản khác', '汽车和其他资产', 'कारें और अन्य संपत्ति'],
    ['What you owe, apart from this loan', 'ما عليك من ديون، غير هذا القرض', 'Các khoản nợ khác ngoài khoản vay này', '除本贷款外的负债', 'इस लोन के अलावा आप पर कितना कर्ज़ है'],
    ['Tap each type you have: once for every card or loan. Lenders see them all on your credit file.', 'انقر على كل نوع لديك: مرة لكل بطاقة أو قرض. يرى المقرضون جميعها في سجلك الائتماني.', 'Chạm vào từng loại bạn có: một lần cho mỗi thẻ hoặc khoản vay. Bên cho vay thấy tất cả trong hồ sơ tín dụng của bạn.', '您有哪种就点哪种：每张卡或每笔贷款点一次。贷款机构能在您的信用记录中看到全部。', 'आपके पास जो भी प्रकार है उस पर टैप करें: हर कार्ड या लोन के लिए एक बार। लेंडर आपकी क्रेडिट फ़ाइल में सभी देखते हैं।'],
    ['Credit card', 'بطاقة ائتمان', 'Thẻ tín dụng', '信用卡', 'क्रेडिट कार्ड'],
    ['Car loan', 'قرض سيارة', 'Vay mua xe', '车贷', 'कार लोन'],
    ['Personal loan', 'قرض شخصي', 'Vay cá nhân', '个人贷款', 'पर्सनल लोन'],
    ['Other home loan', 'قرض منزل آخر', 'Khoản vay mua nhà khác', '其他房贷', 'अन्य होम लोन'],
    ['Buy now, pay later', 'اشترِ الآن وادفع لاحقًا', 'Mua trước, trả sau', '先买后付', 'अभी खरीदें, बाद में भुगतान करें'],
    ['HECS / HELP', 'قرض الدراسة HECS / HELP', 'Nợ học phí HECS / HELP', 'HECS / HELP 学费贷款', 'HECS / HELP (पढ़ाई का लोन)'],
    ['Tax debt (ATO)', 'دين ضريبي (ATO)', 'Nợ thuế (ATO)', '税务欠款（ATO）', 'टैक्स का कर्ज़ (ATO)'],
    ['Other debt', 'دين آخر', 'Nợ khác', '其他债务', 'अन्य कर्ज़'],
    ['Other debts', 'ديون أخرى', 'Nợ khác', '其他债务', 'अन्य कर्ज़'],
    // all your loans together
    ["You pay a month (optional)", "تدفع شهريًا (اختياري)", "Bạn trả mỗi tháng (không bắt buộc)", "您每月还款（可选）", "आप हर महीने देते हैं (वैकल्पिक)"],
    ["Interest rate (optional)", "سعر الفائدة (اختياري)", "Lãi suất (không bắt buộc)", "利率（可选）", "ब्याज दर (वैकल्पिक)"],
    ["Years left (optional)", "السنوات المتبقية (اختياري)", "Số năm còn lại (không bắt buộc)", "剩余年限（可选）", "बचे हुए साल (वैकल्पिक)"],
    ["Who you pay now", "لمن تدفع الآن", "Hiện bạn đang trả cho ai", "您目前向谁还款", "अभी आप किसे भुगतान करते हैं"],
    ["This home loan", "قرض المنزل هذا", "Khoản vay mua nhà này", "这笔房贷", "यह होम लोन"],
    ["Not given", "لم يُذكر", "Chưa cung cấp", "未提供", "नहीं बताया गया"],
    ["Through your tax", "عبر ضرائبك", "Qua thuế của bạn", "通过税务偿还", "आपके टैक्स के ज़रिए"],
    ["Total each month", "الإجمالي كل شهر", "Tổng mỗi tháng", "每月合计", "हर महीने कुल"],
    ["Add the interest rate or years left on each one, and your result can compare the total cost as well as the monthly cost.", "أضف سعر الفائدة أو السنوات المتبقية لكل منها، لتتمكن نتيجتك من مقارنة التكلفة الإجمالية إلى جانب التكلفة الشهرية.", "Thêm lãi suất hoặc số năm còn lại của từng khoản để kết quả so sánh được cả tổng chi phí lẫn chi phí hàng tháng.", "请填写每笔的利率或剩余年限，这样结果就能同时比较总成本和每月成本。", "हर एक की ब्याज दर या बचे हुए साल जोड़ें, ताकि आपका परिणाम मासिक लागत के साथ कुल लागत की भी तुलना कर सके।"],
    ["All your loans in one list, against one new loan", "كل قروضك في قائمة واحدة، مقارنة بقرض جديد واحد", "Tất cả khoản vay của bạn trong một danh sách, so với một khoản vay mới", "您的所有贷款列在一起，与一笔新贷款比较", "आपके सभी लोन एक सूची में, एक नए लोन की तुलना में"],
    ["All your loans together", "كل قروضك معًا", "Tất cả khoản vay của bạn", "您的所有贷款合计", "आपके सभी लोन एक साथ"],
    ["Roll into the new loan", "ادمجه في القرض الجديد", "Gộp vào khoản vay mới", "并入新贷款", "नए लोन में जोड़ें"],
    ["estimate", "تقدير", "ước tính", "估算", "अनुमान"],
    ["You pay now", "تدفع الآن", "Hiện bạn trả", "您目前还款", "अभी आप देते हैं"],
    ["Monthly change", "التغيير الشهري", "Thay đổi hàng tháng", "每月变化", "मासिक बदलाव"],
    ["Total still to pay", "إجمالي ما تبقى للدفع", "Tổng còn phải trả", "剩余应付总额", "कुल बाकी भुगतान"],
    ["Against now, in total", "مقارنة بالوضع الحالي، إجمالًا", "So với hiện tại, tính tổng", "与现状相比（总额）", "अभी की तुलना में, कुल"],
    ["All paid off in about", "يُسدَّد بالكامل خلال حوالي", "Trả hết trong khoảng", "全部还清约需", "लगभग इतने समय में पूरा चुकता"],
    ["Not known yet", "غير معروف بعد", "Chưa biết", "尚未知", "अभी पता नहीं"],
    ["Same to start", "نفس المبلغ في البداية", "Ban đầu như cũ", "起初相同", "शुरू में वही"],
    ["Keep everything as it is", "إبقاء كل شيء كما هو", "Giữ nguyên mọi thứ", "全部保持不变", "सब कुछ जैसा है वैसा रखें"],
    ["Switch the home loan only", "تحويل قرض المنزل فقط", "Chỉ chuyển khoản vay mua nhà", "只转房贷", "सिर्फ़ होम लोन बदलें"],
    ["Roll them into one home loan", "دمجها في قرض منزل واحد", "Gộp thành một khoản vay mua nhà", "合并为一笔房贷", "सबको एक होम लोन में जोड़ें"],
    ["One loan, same payments as now", "قرض واحد بنفس الدفعات الحالية", "Một khoản vay, trả như hiện nay", "一笔贷款，还款与现在相同", "एक लोन, अभी जितनी ही किस्तें"],
    ["Your payments stay as they are, and ease off when each old debt would have ended.", "تبقى دفعاتك كما هي، وتنخفض عند الموعد الذي كان سينتهي فيه كل دين قديم.", "Số tiền trả giữ nguyên, và giảm dần vào lúc mỗi khoản nợ cũ đáng lẽ đã kết thúc.", "您的还款保持不变，并在每笔旧债原本结束时相应减少。", "आपकी किस्तें वैसी ही रहती हैं, और जब हर पुराना कर्ज़ खत्म होता तब घट जाती हैं।"],
    ["Kept separate: it is secured by another property.", "يبقى منفصلًا: فهو مضمون بعقار آخر.", "Giữ riêng: khoản này được bảo đảm bằng bất động sản khác.", "单独保留：由另一处房产作抵押。", "अलग रखा गया: यह किसी दूसरी प्रॉपर्टी पर सुरक्षित है।"],
    ["Kept separate: Aneis arranges tax debt with other lenders.", "يبقى منفصلًا: يرتب Aneis الديون الضريبية مع مقرضين آخرين.", "Giữ riêng: Aneis thu xếp nợ thuế với các bên cho vay khác.", "单独保留：Aneis 会通过其他贷款机构安排税务欠款。", "अलग रखा गया: Aneis टैक्स के कर्ज़ की व्यवस्था दूसरे लेंडर्स से करते हैं।"],
    ["Kept separate: it is repaid through your tax.", "يبقى منفصلًا: يُسدَّد عبر ضرائبك.", "Giữ riêng: khoản này được trả qua thuế của bạn.", "单独保留：通过您的税务偿还。", "अलग रखा गया: यह आपके टैक्स के ज़रिए चुकाया जाता है।"],
    ["None of your other debts are set to roll in.", "لم يتم اختيار أي من ديونك الأخرى للدمج.", "Chưa có khoản nợ nào khác được chọn để gộp.", "您没有选择并入任何其他债务。", "आपका कोई भी दूसरा कर्ज़ जोड़ने के लिए नहीं चुना गया है।"],
    ["Rolling them into one loan would not lower your monthly payments.", "دمجها في قرض واحد لن يخفض دفعاتك الشهرية.", "Gộp thành một khoản vay sẽ không giảm số tiền trả hàng tháng.", "合并为一笔贷款不会降低您的每月还款。", "सबको एक लोन में जोड़ने से आपकी मासिक किस्त कम नहीं होगी।"],
    ["The totals and pay-off times here leave out the loans kept separate. The monthly figures include them.", "المبالغ الإجمالية ومدد السداد هنا لا تشمل القروض التي بقيت منفصلة. أما المبالغ الشهرية فتشملها.", "Tổng số tiền và thời gian trả hết ở đây không tính các khoản vay được giữ riêng. Số tiền hằng tháng thì có tính.", "此处的总额和还清时间不包括单独保留的贷款。每月金额则包括这些贷款。", "यहाँ की कुल रकम और चुकाने की अवधि में अलग रखे गए लोन शामिल नहीं हैं। मासिक रकम में वे शामिल हैं।"],
    ["Debts rolled into a home loan are secured by your home. If you fall behind, your home could be at risk.", "الديون المدمجة في قرض المنزل تصبح مضمونة بمنزلك. إذا تأخرت في السداد، فقد يكون منزلك في خطر.", "Các khoản nợ gộp vào vay mua nhà được bảo đảm bằng nhà của bạn. Nếu bạn trả chậm, nhà của bạn có thể gặp rủi ro.", "并入房贷的债务以您的房屋作抵押。如果拖欠还款，您的房屋可能面临风险。", "होम लोन में जोड़े गए कर्ज़ आपके घर पर सुरक्षित होते हैं। अगर आप किस्तें चूकते हैं, तो आपका घर खतरे में पड़ सकता है।"],
    ['Remove', 'إزالة', 'Xóa', '删除', 'हटाएँ'],
    ['Lender or provider', 'المقرض أو الجهة', 'Bên cho vay hoặc nhà cung cấp', '贷款机构或提供方', 'लेंडर या प्रदाता'],
    ['Credit limit', 'الحد الائتماني', 'Hạn mức tín dụng', '信用额度', 'क्रेडिट लिमिट'],
    ['Owing now', 'المستحق حاليًا', 'Đang nợ', '目前欠款', 'अभी बकाया'],
    ['Repayment per month', 'القسط الشهري', 'Trả mỗi tháng', '每月还款', 'मासिक किस्त'],
    ['Payment plan per month', 'خطة السداد شهريًا', 'Kế hoạch trả mỗi tháng', '每月还款计划', 'हर महीने भुगतान योजना'],
    ['Balance', 'الرصيد', 'Số dư', '余额', 'बकाया'],
    ['You own', 'تملك', 'Tài sản', '资产', 'संपत्ति'],
    ['You owe', 'عليك', 'Nợ', '负债', 'कर्ज़'],
    ['you owe', 'عليك', 'nợ', '负债', 'कर्ज़'],
    ['Net', 'الصافي', 'Ròng', '净值', 'शुद्ध'],
    ['Show my result', 'اعرض نتيجتي', 'Xem kết quả của tôi', '显示我的结果', 'मेरा परिणाम दिखाएँ'],

    // first result and contact details
    ['Your first result', 'نتيجتك الأولى', 'Kết quả đầu tiên của bạn', '您的初步结果', 'आपका पहला परिणाम'],
    ['You could save about', 'يمكنك توفير حوالي', 'Bạn có thể tiết kiệm khoảng', '您大约可以节省', 'आप लगभग इतनी बचत कर सकते हैं'],
    ['Your repayments could be about', 'قد تكون أقساطك حوالي', 'Tiền trả góp của bạn có thể khoảng', '您的还款额大约为', 'आपकी किस्तें लगभग इतनी हो सकती हैं'],
    ['Your full result also shows:', 'نتيجتك الكاملة تعرض أيضًا:', 'Kết quả đầy đủ còn cho thấy:', '完整结果还会显示：', 'आपके पूरे परिणाम में यह भी दिखेगा:'],
    ['Broker-only rates from the LJ Hooker Home Loans range, compared with your loan', 'أسعار مخصصة للوسطاء من مجموعة LJ Hooker Home Loans، مقارنةً بقرضك', 'Lãi suất chỉ dành cho môi giới từ danh mục LJ Hooker Home Loans, so sánh với khoản vay của bạn', 'LJ Hooker Home Loans 系列中仅限经纪人的利率，与您的贷款对比', 'LJ Hooker Home Loans रेंज की केवल-ब्रोकर दरें, आपके लोन से तुलना के साथ'],
    ['Broker-only rates from the LJ Hooker Home Loans range', 'أسعار مخصصة للوسطاء من مجموعة LJ Hooker Home Loans', 'Lãi suất chỉ dành cho môi giới từ danh mục LJ Hooker Home Loans', 'LJ Hooker Home Loans 系列中仅限经纪人的利率', 'LJ Hooker Home Loans रेंज की केवल-ब्रोकर दरें'],
    ['Your three best picks and why each fits', 'أفضل ثلاثة خيارات لك ولماذا يناسبك كل منها', 'Ba lựa chọn tốt nhất và lý do mỗi lựa chọn phù hợp', '您的三个最佳选择及各自适合的原因', 'आपके तीन सबसे अच्छे विकल्प और हर एक क्यों सही है'],
    ['Your Loan Health Score and ways to lower your repayments', 'درجة صحة قرضك وطرق تخفيض أقساطك', 'Điểm Sức khỏe Khoản vay và cách giảm tiền trả góp', '您的贷款健康评分和降低还款额的方法', 'आपका लोन हेल्थ स्कोर और किस्तें कम करने के तरीके'],
    ['How much you could comfortably borrow', 'المبلغ الذي يمكنك اقتراضه براحة', 'Số tiền bạn có thể vay một cách thoải mái', '您可以轻松借到多少', 'आप आराम से कितना उधार ले सकते हैं'],
    ['Show my full result', 'اعرض نتيجتي الكاملة', 'Xem kết quả đầy đủ', '显示我的完整结果', 'मेरा पूरा परिणाम दिखाएँ'],
    ['Change my answers', 'تغيير إجاباتي', 'Sửa câu trả lời', '修改我的回答', 'मेरे जवाब बदलें'],
    ['Loan check', 'فحص القرض', 'Kiểm tra khoản vay', '贷款检查', 'लोन चेक'],
    ['Confirm your email to see the full result.', 'أكّد بريدك الإلكتروني لرؤية النتيجة الكاملة.', 'Xác nhận email để xem kết quả đầy đủ.', '确认您的电子邮箱以查看完整结果。', 'पूरा परिणाम देखने के लिए अपना ईमेल पुष्टि करें।'],
    ['Where should we send your full loan check?', 'إلى أين نرسل فحص قرضك الكامل؟', 'Chúng tôi nên gửi kết quả kiểm tra đầy đủ đến đâu?', '我们应把完整的贷款检查结果发送到哪里？', 'हम आपका पूरा लोन चेक कहाँ भेजें?'],
    ["Your email and mobile are all we need. We email you a code to confirm it's you.", 'كل ما نحتاجه هو بريدك الإلكتروني ورقم جوالك. نرسل لك رمزًا بالبريد الإلكتروني للتأكد من هويتك.', 'Chúng tôi chỉ cần email và số di động của bạn. Chúng tôi gửi mã qua email để xác nhận đó là bạn.', '我们只需要您的电子邮箱和手机号。我们会通过电子邮件发送验证码，确认是您本人。', 'हमें बस आपका ईमेल और मोबाइल चाहिए। आपकी पुष्टि के लिए हम आपको ईमेल पर एक कोड भेजते हैं।'],
    ['Email address', 'البريد الإلكتروني', 'Địa chỉ email', '电子邮箱地址', 'ईमेल पता'],
    ["Your name, email and mobile are all we need. We email you a code to confirm it's you.", 'كل ما نحتاجه هو اسمك وبريدك الإلكتروني ورقم جوالك. نرسل لك رمزًا بالبريد الإلكتروني للتأكد من هويتك.', 'Chúng tôi chỉ cần tên, email và số di động của bạn. Chúng tôi gửi mã qua email để xác nhận đó là bạn.', '我们只需要您的姓名、电子邮箱和手机号。我们会通过电子邮件发送验证码，确认是您本人。', 'हमें बस आपका नाम, ईमेल और मोबाइल चाहिए। आपकी पुष्टि के लिए हम आपको ईमेल पर एक कोड भेजते हैं।'],
    ['Mobile number', 'رقم الجوال', 'Số di động', '手机号码', 'मोबाइल नंबर'],
    ['6-digit code', 'رمز مكوّن من 6 أرقام', 'Mã 6 chữ số', '6 位验证码', '6 अंकों का कोड'],
    ['Email me a code', 'أرسل لي رمزًا بالبريد الإلكتروني', 'Gửi mã qua email cho tôi', '通过电子邮件给我发验证码', 'मुझे ईमेल पर कोड भेजें'],
    ['We never sell your details.', 'لا نبيع بياناتك أبدًا.', 'Chúng tôi không bao giờ bán thông tin của bạn.', '我们绝不出售您的信息。', 'हम आपकी जानकारी कभी नहीं बेचते।'],
    ['Enter the 6-digit code', 'أدخل الرمز المكوّن من 6 أرقام', 'Nhập mã 6 chữ số', '输入 6 位验证码', '6 अंकों का कोड डालें'],
    ['We emailed it to', 'أرسلناه بالبريد الإلكتروني إلى', 'Chúng tôi đã gửi mã đến', '我们已发送至', 'हमने इसे इस ईमेल पर भेजा है:'],
    [". It can take a minute; check your junk folder if it isn't there.", '. قد يستغرق دقيقة؛ تحقّق من مجلد البريد غير المرغوب فيه إن لم تجده.', '. Có thể mất một phút; hãy kiểm tra thư mục thư rác nếu không thấy.', '。可能需要一分钟；如果没有收到，请查看垃圾邮件文件夹。', '। इसमें एक मिनट लग सकता है; न मिले तो जंक फ़ोल्डर देखें।'],
    ['Verify and continue', 'تحقّق وتابع', 'Xác minh và tiếp tục', '验证并继续', 'पुष्टि करें और आगे बढ़ें'],
    ['Continue without a code', 'المتابعة بدون رمز', 'Tiếp tục mà không cần mã', '不使用验证码继续', 'बिना कोड के आगे बढ़ें'],
    ['Send a new code', 'أرسل رمزًا جديدًا', 'Gửi mã mới', '发送新验证码', 'नया कोड भेजें'],
    ['Change email', 'تغيير البريد الإلكتروني', 'Đổi email', '更改电子邮箱', 'ईमेल बदलें'],
    ['A new code is on its way.', 'رمز جديد في الطريق إليك.', 'Mã mới đang được gửi đến bạn.', '新验证码已发送。', 'नया कोड भेजा जा रहा है।'],
    ['That code did not work. Please try again.', 'لم يعمل هذا الرمز. يرجى المحاولة مرة أخرى.', 'Mã này không đúng. Vui lòng thử lại.', '验证码无效，请重试。', 'यह कोड काम नहीं किया। कृपया फिर से कोशिश करें।'],
    ['We could not send the email just now.', 'تعذّر إرسال البريد الإلكتروني الآن.', 'Hiện chưa gửi được email.', '暂时无法发送电子邮件。', 'अभी ईमेल नहीं भेजा जा सका।'],
    ['We could not send the email just now. Please try again in a minute.', 'تعذّر إرسال البريد الإلكتروني الآن. يرجى المحاولة بعد دقيقة.', 'Hiện chưa gửi được email. Vui lòng thử lại sau một phút.', '暂时无法发送电子邮件，请一分钟后再试。', 'अभी ईमेल नहीं भेजा जा सका। कृपया एक मिनट बाद फिर कोशिश करें।'],
    ['We could not send the email just now. Please try again in a minute, or call us.', 'تعذّر إرسال البريد الإلكتروني الآن. يرجى المحاولة بعد دقيقة، أو اتصل بنا.', 'Hiện chưa gửi được email. Vui lòng thử lại sau một phút, hoặc gọi cho chúng tôi.', '暂时无法发送电子邮件，请一分钟后再试，或致电我们。', 'अभी ईमेल नहीं भेजा जा सका। कृपया एक मिनट बाद फिर कोशिश करें, या हमें कॉल करें।'],
    ['That code has expired. Tap "Send a new code".', 'انتهت صلاحية هذا الرمز. انقر على "أرسل رمزًا جديدًا".', 'Mã đã hết hạn. Chạm "Gửi mã mới".', '验证码已过期。请点击“发送新验证码”。', 'यह कोड समाप्त हो गया है। "नया कोड भेजें" पर टैप करें।'],
    ['Too many wrong tries. Tap "Send a new code".', 'محاولات خاطئة كثيرة. انقر على "أرسل رمزًا جديدًا".', 'Nhập sai quá nhiều lần. Chạm "Gửi mã mới".', '错误次数过多。请点击“发送新验证码”。', 'बहुत ज़्यादा गलत कोशिशें। "नया कोड भेजें" पर टैप करें।'],
    ['Too many codes asked for. Please try again in an hour, or call us.', 'طلبت رموزًا كثيرة. يرجى المحاولة بعد ساعة، أو اتصل بنا.', 'Bạn đã yêu cầu quá nhiều mã. Vui lòng thử lại sau một giờ, hoặc gọi cho chúng tôi.', '请求验证码次数过多。请一小时后再试，或致电我们。', 'बहुत ज़्यादा कोड माँगे गए। कृपया एक घंटे बाद कोशिश करें, या हमें कॉल करें।'],
    ['Too many tries. Please try again later.', 'محاولات كثيرة. يرجى المحاولة لاحقًا.', 'Thử quá nhiều lần. Vui lòng thử lại sau.', '尝试次数过多，请稍后再试。', 'बहुत ज़्यादा कोशिशें। कृपया बाद में कोशिश करें।'],
    ['Please enter a valid email address.', 'يرجى إدخال بريد إلكتروني صحيح.', 'Vui lòng nhập địa chỉ email hợp lệ.', '请输入有效的电子邮箱地址。', 'कृपया सही ईमेल पता डालें।'],
    ['Add to your home screen', 'أضف إلى شاشتك الرئيسية', 'Thêm vào màn hình chính', '添加到主屏幕', 'होम स्क्रीन पर जोड़ें'],

    // results
    ['Your result', 'نتيجتك', 'Kết quả của bạn', '您的结果', 'आपका परिणाम'],
    ['Recommended for you', 'موصى به لك', 'Đề xuất cho bạn', '为您推荐', 'आपके लिए सुझाया गया'],
    ['Recommended', 'موصى به', 'Đề xuất', '推荐', 'सुझाया गया'],
    ['Possible match: Aneis to confirm', 'تطابق محتمل: سيؤكده Aneis', 'Có thể phù hợp: Aneis sẽ xác nhận', '可能匹配：待 Aneis 确认', 'संभावित मेल: Aneis पुष्टि करेंगे'],
    ['p.a.', 'سنويًا', 'mỗi năm', '每年', 'प्रति वर्ष'],
    ['p.a. ·', 'سنويًا ·', 'mỗi năm ·', '每年 ·', 'प्रति वर्ष ·'],
    ['p.a. · comparison', 'سنويًا · سعر المقارنة', 'mỗi năm · lãi suất so sánh', '每年 · 比较利率', 'प्रति वर्ष · तुलना दर'],
    ['p.a. (comparison', 'سنويًا (سعر المقارنة', 'mỗi năm (lãi suất so sánh', '每年（比较利率', 'प्रति वर्ष (तुलना दर'],
    ['p.a.)', 'سنويًا)', 'mỗi năm)', '每年）', 'प्रति वर्ष)'],
    ['Comparison rate', 'سعر المقارنة', 'Lãi suất so sánh', '比较利率', 'तुलना दर'],
    ['Comp.', 'مقارنة', 'So sánh', '比较', 'तुलना'],
    ['/month', '/شهريًا', '/tháng', '/月', '/महीना'],
    ['/mo', '/شهر', '/tháng', '/月', '/माह'],
    ['yrs', 'سنة', 'năm', '年', 'साल'],
    ['over', 'على مدى', 'trong', '为期', 'अवधि'],
    ['If you switch', 'إذا انتقلت', 'Nếu bạn chuyển', '如果您转贷', 'अगर आप लोन बदलते हैं'],
    ['What switching would change', 'ما الذي سيتغير عند الانتقال', 'Việc chuyển khoản vay sẽ thay đổi những gì', '转贷会带来哪些变化', 'लोन बदलने से क्या बदलेगा'],
    ["Fees on the new loan's rate sheet", 'الرسوم في نشرة أسعار القرض الجديد', 'Phí trên bảng lãi suất của khoản vay mới', '新贷款利率表上的费用', 'नए लोन की दर सूची में दी गई फ़ीस'],
    ['About the same in total, fees included.', 'نفس الإجمالي تقريبًا، شاملًا الرسوم.', 'Tổng cộng gần như bằng nhau, đã gồm phí.', '总额大致相同，已含费用。', 'कुल मिलाकर लगभग बराबर, फ़ीस सहित।'],
    ['The total cost is not known yet: ask Aneis.', 'التكلفة الإجمالية غير معروفة بعد: اسأل Aneis.', 'Chưa biết tổng chi phí: hãy hỏi Aneis.', '总成本尚未知：请咨询 Aneis。', 'कुल लागत अभी पता नहीं: Aneis से पूछें।'],
    ['The new rate is lower, but your repayments would not be. The total cost is not known yet.', 'السعر الجديد أقل، لكن أقساطك لن تنخفض. التكلفة الإجمالية غير معروفة بعد.', 'Lãi suất mới thấp hơn, nhưng tiền trả góp của bạn sẽ không giảm. Chưa biết tổng chi phí.', '新利率更低，但您的还款额不会减少。总成本尚未知。', 'नई दर कम है, लेकिन आपकी किस्तें कम नहीं होंगी। कुल लागत अभी पता नहीं।'],
    ['The new rate is lower, but on your answers it would not lower your repayments or your total cost.', 'السعر الجديد أقل، لكن وفق إجاباتك لن يخفض أقساطك ولا تكلفتك الإجمالية.', 'Lãi suất mới thấp hơn, nhưng theo câu trả lời của bạn, nó sẽ không giảm tiền trả góp hay tổng chi phí.', '新利率更低，但根据您的回答，它不会降低您的还款额或总成本。', 'नई दर कम है, लेकिन आपके जवाबों के अनुसार इससे न आपकी किस्तें घटेंगी, न कुल लागत।'],
    ['Your potential saving', 'توفيرك المحتمل', 'Khoản tiết kiệm tiềm năng', '您可能节省的金额', 'आपकी संभावित बचत'],
    ['Your potential savings', 'توفيرك المحتمل', 'Khoản tiết kiệm tiềm năng', '您可能节省的金额', 'आपकी संभावित बचत'],
    ['Estimated borrowing power', 'القدرة التقديرية على الاقتراض', 'Khả năng vay ước tính', '估计借贷能力', 'अनुमानित उधार क्षमता'],
    ['Borrowing power (about)', 'القدرة على الاقتراض (تقريبًا)', 'Khả năng vay (khoảng)', '借贷能力（约）', 'उधार क्षमता (लगभग)'],
    ['Your repayments', 'أقساطك', 'Tiền trả góp của bạn', '您的还款额', 'आपकी किस्तें'],
    ['A possible match only: the repayments look unaffordable on these figures. Aneis will check which lenders can help before you go further.', 'تطابق محتمل فقط: تبدو الأقساط غير ميسورة وفق هذه الأرقام. سيتحقق Aneis من المقرضين الذين يمكنهم المساعدة قبل أن تمضي قدمًا.', 'Chỉ là có thể phù hợp: với các con số này, tiền trả góp có vẻ vượt khả năng. Aneis sẽ kiểm tra bên cho vay nào có thể giúp trước khi bạn tiếp tục.', '仅为可能匹配：按这些数字，还款额似乎难以负担。在您继续之前，Aneis 会查看哪些贷款机构能提供帮助。', 'केवल संभावित मेल: इन आँकड़ों पर किस्तें वहन करने योग्य नहीं लगतीं। आगे बढ़ने से पहले Aneis जाँचेंगे कि कौन-से लेंडर मदद कर सकते हैं।'],
    ['A possible match only: you have a tax debt, which some lenders will not accept. Aneis will check which lenders can help before you go further.', 'تطابق محتمل فقط: لديك دين ضريبي، وبعض المقرضين لا يقبلون ذلك. سيتحقق Aneis من المقرضين الذين يمكنهم المساعدة قبل أن تمضي قدمًا.', 'Chỉ là có thể phù hợp: bạn có nợ thuế, một số bên cho vay sẽ không chấp nhận. Aneis sẽ kiểm tra bên cho vay nào có thể giúp trước khi bạn tiếp tục.', '仅为可能匹配：您有税务欠款，部分贷款机构不接受。在您继续之前，Aneis 会查看哪些贷款机构能提供帮助。', 'केवल संभावित मेल: आप पर टैक्स का कर्ज़ है, जिसे कुछ लेंडर स्वीकार नहीं करते। आगे बढ़ने से पहले Aneis जाँचेंगे कि कौन-से लेंडर मदद कर सकते हैं।'],
    ['Book a free call with', 'احجز مكالمة مجانية مع', 'Đặt cuộc gọi miễn phí với', '预约免费通话：', 'इनके साथ मुफ़्त कॉल बुक करें:'],
    ['A preliminary match from your answers, not advice yet. Before you apply, Aneis checks the loan is in your best interests and suits your needs.', 'تطابق أولي بناءً على إجاباتك، وليس نصيحة بعد. قبل أن تتقدم بالطلب، يتحقق Aneis من أن القرض يخدم مصلحتك الفضلى ويناسب احتياجاتك.', 'Kết quả phù hợp sơ bộ từ câu trả lời của bạn, chưa phải là tư vấn. Trước khi bạn nộp đơn, Aneis kiểm tra khoản vay có vì lợi ích tốt nhất của bạn và phù hợp với nhu cầu của bạn không.', '根据您的回答得出的初步匹配，尚不构成建议。在您申请之前，Aneis 会核实该贷款符合您的最佳利益并满足您的需求。', 'आपके जवाबों से एक प्रारंभिक मेल, अभी सलाह नहीं। आवेदन करने से पहले Aneis जाँचते हैं कि लोन आपके सर्वोत्तम हित में है और आपकी ज़रूरतों के अनुकूल है।'],
    ['A preliminary match from your answers, not advice yet. Before you apply,', 'تطابق أولي بناءً على إجاباتك، وليس نصيحة بعد. قبل أن تتقدم بالطلب،', 'Kết quả phù hợp sơ bộ từ câu trả lời của bạn, chưa phải là tư vấn. Trước khi bạn nộp đơn,', '根据您的回答得出的初步匹配，尚不构成建议。在您申请之前，', 'आपके जवाबों से एक प्रारंभिक मेल, अभी सलाह नहीं। आवेदन करने से पहले'],
    ['checks the loan is in your best interests and suits your needs.', 'يتحقق من أن القرض يخدم مصلحتك الفضلى ويناسب احتياجاتك.', 'kiểm tra khoản vay có vì lợi ích tốt nhất của bạn và phù hợp với nhu cầu của bạn không.', '会核实该贷款符合您的最佳利益并满足您的需求。', 'जाँचते हैं कि लोन आपके सर्वोत्तम हित में है और आपकी ज़रूरतों के अनुकूल है।'],
    ['See the full details ▾', 'عرض التفاصيل الكاملة ▾', 'Xem đầy đủ chi tiết ▾', '查看完整详情 ▾', 'पूरा विवरण देखें ▾'],
    ['Hide the details ▴', 'إخفاء التفاصيل ▴', 'Ẩn chi tiết ▴', '隐藏详情 ▴', 'विवरण छिपाएँ ▴'],
    ['Not the whole market.', 'ليس السوق بأكمله.', 'Không phải toàn bộ thị trường.', '并非覆盖整个市场。', 'पूरा बाज़ार नहीं।'],
    ['Start a pre-approval:', 'ابدأ طلب موافقة مبدئية:', 'Bắt đầu xin phê duyệt trước:', '开始预批：', 'प्री-अप्रूवल शुरू करें:'],
    ['Save a copy of my results', 'احفظ نسخة من نتائجي', 'Lưu một bản kết quả của tôi', '保存我的结果副本', 'मेरे परिणामों की एक कॉपी सेव करें'],
    ["We've emailed a copy of these results to", 'أرسلنا نسخة من هذه النتائج بالبريد الإلكتروني إلى', 'Chúng tôi đã gửi bản sao kết quả này qua email đến', '我们已将这些结果的副本发送至', 'हमने इन परिणामों की एक कॉपी इस ईमेल पर भेजी है:'],
    ['Your Loan Health Score', 'درجة صحة قرضك', 'Điểm Sức khỏe Khoản vay của bạn', '您的贷款健康评分', 'आपका लोन हेल्थ स्कोर'],
    ['Room to improve', 'هناك مجال للتحسين', 'Còn có thể cải thiện', '仍有改进空间', 'सुधार की गुंजाइश'],
    ['What lowered it, and what you can do:', 'ما الذي خفّضها، وما الذي يمكنك فعله:', 'Điều gì làm giảm điểm, và bạn có thể làm gì:', '导致分数降低的原因，以及您可以怎么做：', 'इसे किसने कम किया, और आप क्या कर सकते हैं:'],
    ['Rates and lender offers change. Comparing your loan every year or two keeps you on a sharper rate.', 'تتغير الأسعار وعروض المقرضين. مقارنة قرضك كل سنة أو سنتين تبقيك على سعر أفضل.', 'Lãi suất và ưu đãi của bên cho vay thay đổi. So sánh khoản vay mỗi một hai năm giúp bạn giữ lãi suất tốt hơn.', '利率和贷款机构的优惠会变化。每一两年比较一次贷款，能让您保持更优的利率。', 'दरें और लेंडर के ऑफ़र बदलते रहते हैं। हर एक-दो साल में लोन की तुलना करने से आपको बेहतर दर मिलती रहती है।'],
    ['A buffer (savings in an offset, a lower rate or a longer term) makes a rise easier to handle. Plan it before rates move.', 'وجود هامش أمان (مدخرات في حساب المقاصة، أو سعر أقل، أو مدة أطول) يجعل التعامل مع أي ارتفاع أسهل. خطط لذلك قبل أن تتغير الأسعار.', 'Một khoản dự phòng (tiền tiết kiệm trong offset, lãi suất thấp hơn hoặc thời hạn dài hơn) giúp bạn dễ ứng phó khi lãi suất tăng. Hãy lên kế hoạch trước khi lãi suất thay đổi.', '留有缓冲（抵消账户中的储蓄、更低的利率或更长的期限）能让您更容易应对加息。请在利率变动前做好计划。', 'एक बफ़र (ऑफ़सेट में बचत, कम दर या लंबी अवधि) से दर बढ़ने पर संभालना आसान होता है। दरें बदलने से पहले योजना बनाएँ।'],
    ['Fees add to what the loan costs you. Compare loans on total cost, fees included.', 'الرسوم تزيد من تكلفة القرض عليك. قارن القروض على أساس التكلفة الإجمالية، بما فيها الرسوم.', 'Phí làm tăng chi phí khoản vay. Hãy so sánh các khoản vay theo tổng chi phí, bao gồm cả phí.', '费用会增加贷款成本。请按总成本（含费用）比较贷款。', 'फ़ीस से लोन की लागत बढ़ती है। लोन की तुलना कुल लागत पर करें, फ़ीस समेत।'],
    ['Cards and personal loans cost more interest and reduce what lenders will lend. Paying them down first usually helps most.', 'البطاقات والقروض الشخصية تكلّف فائدة أعلى وتقلّل المبلغ الذي سيقرضك إياه المقرضون. سدادها أولًا يساعد غالبًا أكثر من أي شيء آخر.', 'Thẻ và vay cá nhân có lãi cao hơn và làm giảm số tiền bên cho vay sẵn sàng cho vay. Trả bớt chúng trước thường giúp nhiều nhất.', '信用卡和个人贷款利息更高，还会减少贷款机构愿意借给您的金额。先还清它们通常最有帮助。', 'कार्ड और पर्सनल लोन पर ज़्यादा ब्याज लगता है और लेंडर कम उधार देते हैं। पहले इन्हें चुकाना आमतौर पर सबसे ज़्यादा मदद करता है।'],
    ['If the service or rate does not suit you, you can ask for a better deal or move.', 'إذا لم تناسبك الخدمة أو السعر، يمكنك طلب عرض أفضل أو الانتقال إلى مقرض آخر.', 'Nếu dịch vụ hoặc lãi suất không phù hợp, bạn có thể đề nghị điều kiện tốt hơn hoặc chuyển đi.', '如果服务或利率不合适，您可以要求更好的条件或转贷。', 'अगर सेवा या दर आपके अनुकूल नहीं है, तो आप बेहतर डील माँग सकते हैं या लोन बदल सकते हैं।'],
    ['The same eight questions and points as the Loan Health Score on our website. General information, not advice about your situation.', 'نفس الأسئلة الثمانية والنقاط الموجودة في درجة صحة القرض على موقعنا. معلومات عامة، وليست نصيحة بشأن وضعك.', 'Cùng tám câu hỏi và cách tính điểm như Điểm Sức khỏe Khoản vay trên trang web của chúng tôi. Thông tin chung, không phải tư vấn cho hoàn cảnh của bạn.', '与我们网站上贷款健康评分相同的八个问题和计分方式。仅为一般信息，并非针对您情况的建议。', 'हमारी वेबसाइट के लोन हेल्थ स्कोर जैसे ही आठ सवाल और अंक। सामान्य जानकारी, आपकी स्थिति के बारे में सलाह नहीं।'],
    ['Less interest', 'فائدة أقل', 'Ít lãi hơn', '利息更少', 'कम ब्याज'],
    ['Repayments', 'الأقساط', 'Tiền trả góp', '还款额', 'किस्तें'],
    ['Loan term', 'مدة القرض', 'Thời hạn vay', '贷款期限', 'लोन की अवधि'],
    ['Interest left to pay', 'الفائدة المتبقية للدفع', 'Tiền lãi còn phải trả', '剩余应付利息', 'बचा हुआ ब्याज'],
    ['Switching costs on file', 'تكاليف التحويل المسجّلة', 'Chi phí chuyển đổi đã có', '已知的转贷费用', 'लोन बदलने की दर्ज लागत'],
    ['Break-even', 'نقطة التعادل', 'Điểm hòa vốn', '回本时间', 'ब्रेक-ईवन'],
    ['…and roll in your car, personal and card debts', '…وادمج ديون السيارة والقروض الشخصية والبطاقات', '…và gộp các khoản nợ vay xe, vay cá nhân và thẻ', '…并把车贷、个人贷款和信用卡债务并入', '…और कार, पर्सनल व कार्ड के कर्ज़ भी जोड़ें'],
    ['biggest drop', 'أكبر انخفاض', 'giảm nhiều nhất', '降幅最大', 'सबसे बड़ी कमी'],
    ['Your repayment stays the same, but more of it pays off the loan, so it finishes sooner.', 'يبقى قسطك كما هو، لكن جزءًا أكبر منه يسدد أصل القرض، فينتهي القرض أسرع.', 'Số tiền trả góp giữ nguyên, nhưng phần trả nợ gốc nhiều hơn, nên khoản vay kết thúc sớm hơn.', '您的还款额不变，但更多用于偿还本金，因此贷款会更早还清。', 'आपकी किस्त वही रहती है, पर उसका ज़्यादा हिस्सा लोन चुकाने में जाता है, इसलिए लोन जल्दी खत्म होता है।'],
    ['Lower repayments can mean more interest over the life of the loan.', 'الأقساط الأقل قد تعني فائدة أكثر على مدى عمر القرض.', 'Trả góp thấp hơn có thể đồng nghĩa với nhiều lãi hơn trong suốt thời hạn vay.', '还款额降低可能意味着整个贷款期内支付更多利息。', 'कम किस्तों का मतलब लोन की पूरी अवधि में ज़्यादा ब्याज हो सकता है।'],
    ['works out which mix suits you before anything changes.', 'يحدد المزيج الذي يناسبك قبل تغيير أي شيء.', 'sẽ tính xem phương án kết hợp nào phù hợp với bạn trước khi thay đổi gì.', '会在任何变更前确定最适合您的组合。', 'कुछ भी बदलने से पहले तय करते हैं कि कौन-सा मेल आपके लिए सही है।'],
    ['Can you afford it?', 'هل يمكنك تحمّله؟', 'Bạn có đủ khả năng chi trả không?', '您负担得起吗？', 'क्या आप इसे वहन कर सकते हैं?'],
    ['Income after tax', 'الدخل بعد الضريبة', 'Thu nhập sau thuế', '税后收入', 'टैक्स के बाद आय'],
    ['Living costs (benchmark)', 'تكاليف المعيشة (معيار مرجعي)', 'Chi phí sinh hoạt (mức chuẩn)', '生活开支（基准值）', 'रहने का खर्च (मानक)'],
    ['Other debt repayments', 'أقساط الديون الأخرى', 'Tiền trả các khoản nợ khác', '其他债务还款', 'अन्य कर्ज़ों की किस्तें'],
    ['Left over', 'المتبقي', 'Còn lại', '结余', 'बचा हुआ'],
    ['Debt to income', 'نسبة الدين إلى الدخل', 'Tỷ lệ nợ trên thu nhập', '负债收入比', 'कर्ज़-आय अनुपात'],
    ['Why this loan', 'لماذا هذا القرض', 'Vì sao chọn khoản vay này', '为何选择此贷款', 'यह लोन क्यों'],
    ['You pay account fees now. Aneis compares the total cost, fees included.', 'أنت تدفع رسوم حساب حاليًا. يقارن Aneis التكلفة الإجمالية، بما فيها الرسوم.', 'Hiện bạn đang trả phí tài khoản. Aneis so sánh tổng chi phí, bao gồm cả phí.', '您目前在支付账户费。Aneis 会比较包括费用在内的总成本。', 'आप अभी अकाउंट फ़ीस देते हैं। Aneis फ़ीस समेत कुल लागत की तुलना करते हैं।'],
    ['With a tax debt, mainstream lenders such as MyState often decline or want it cleared first. Aneis works with lenders that can refinance around it.', 'مع وجود دين ضريبي، كثيرًا ما يرفض المقرضون الرئيسيون مثل MyState الطلب أو يشترطون سداده أولًا. يعمل Aneis مع مقرضين يمكنهم إعادة التمويل رغم ذلك.', 'Khi có nợ thuế, các bên cho vay lớn như MyState thường từ chối hoặc yêu cầu trả hết trước. Aneis làm việc với các bên cho vay có thể tái cấp vốn trong trường hợp này.', '有税务欠款时，MyState 等主流贷款机构常会拒绝或要求先还清。Aneis 与能够处理这种情况的再融资贷款机构合作。', 'टैक्स के कर्ज़ के साथ, MyState जैसे मुख्य लेंडर अक्सर मना कर देते हैं या पहले उसे चुकाने को कहते हैं। Aneis ऐसे लेंडर्स के साथ काम करते हैं जो इसके बावजूद रीफ़ाइनेंस कर सकते हैं।'],
    ['Your features', 'ميزاتك', 'Tính năng bạn chọn', '您选择的功能', 'आपकी सुविधाएँ'],
    ['Included', 'مشمول', 'Có', '包含', 'शामिल'],
    ['Ask Aneis', 'اسأل Aneis', 'Hỏi Aneis', '请咨询 Aneis', 'Aneis से पूछें'],
    ['Annual fee', 'الرسوم السنوية', 'Phí hàng năm', '年费', 'वार्षिक फ़ीस'],
    ['Upfront fees', 'الرسوم المقدمة', 'Phí ban đầu', '前期费用', 'शुरुआती फ़ीस'],
    ['Discharge fee', 'رسوم إنهاء القرض', 'Phí tất toán', '解押费', 'डिस्चार्ज फ़ीस'],
    ['Other fees', 'رسوم أخرى', 'Phí khác', '其他费用', 'अन्य फ़ीस'],
    ['Maximum term', 'أقصى مدة', 'Thời hạn tối đa', '最长期限', 'अधिकतम अवधि'],
    ['Maximum LVR', 'أقصى نسبة LVR', 'LVR tối đa', '最高 LVR', 'अधिकतम LVR'],
    ['Maximum loan', 'أقصى مبلغ للقرض', 'Khoản vay tối đa', '最高贷款额', 'अधिकतम लोन'],
    ['Credit provider', 'مزوّد الائتمان', 'Bên cấp tín dụng', '信贷提供方', 'क्रेडिट प्रदाता'],
    ['Lenders mortgage insurance', 'تأمين الرهن العقاري للمقرض (LMI)', 'Bảo hiểm thế chấp cho bên cho vay (LMI)', '贷款机构按揭保险（LMI）', 'लेंडर्स मॉर्गेज इंश्योरेंस (LMI)'],
    ['Yes, unlimited', 'نعم، غير محدود', 'Có, không giới hạn', '可以，不限', 'हाँ, असीमित'],
    ['Weekly, fortnightly or monthly', 'أسبوعيًا أو كل أسبوعين أو شهريًا', 'Hàng tuần, hai tuần một lần hoặc hàng tháng', '每周、每两周或每月', 'साप्ताहिक, पाक्षिक या मासिक'],
    ['Paying it off early', 'السداد المبكر', 'Trả hết sớm', '提前还清', 'जल्दी चुकाना'],
    ['No early repayment penalty', 'لا توجد غرامة على السداد المبكر', 'Không phạt trả nợ trước hạn', '无提前还款罚金', 'जल्दी भुगतान पर कोई जुर्माना नहीं'],
    ['After the fixed period', 'بعد فترة التثبيت', 'Sau thời gian cố định', '固定期结束后', 'फ़िक्स्ड अवधि के बाद'],
    ['Reverts to the variable rate for your LVR tier', 'يعود إلى السعر المتغير الخاص بفئة LVR لديك', 'Chuyển về lãi suất thả nổi theo mức LVR của bạn', '转为您 LVR 档次对应的浮动利率', 'आपके LVR स्तर की वेरिएबल दर पर लौट आता है'],
    ['Break costs may apply if you exit or repay early in the fixed period', 'قد تُفرض تكاليف فسخ إذا خرجت من القرض أو سددته مبكرًا خلال فترة التثبيت', 'Có thể phát sinh phí phá vỡ hợp đồng nếu bạn tất toán hoặc trả trước trong thời gian cố định', '如在固定期内退出或提前还款，可能产生违约费用', 'फ़िक्स्ड अवधि में लोन छोड़ने या जल्दी चुकाने पर ब्रेक कॉस्ट लग सकती है'],
    ['Rate lock', 'تثبيت السعر مسبقًا', 'Khóa lãi suất', '利率锁定', 'रेट लॉक'],
    ['No LMI under the scheme', 'لا يوجد LMI ضمن البرنامج', 'Không có LMI theo chương trình', '该计划下无需 LMI', 'योजना के तहत कोई LMI नहीं'],
    ['no LMI under the scheme', 'لا يوجد LMI ضمن البرنامج', 'không có LMI theo chương trình', '该计划下无需 LMI', 'योजना के तहत कोई LMI नहीं'],
    ['Compare loans', 'قارن القروض', 'So sánh các khoản vay', '比较贷款', 'लोन की तुलना करें'],
    ['Low rate', 'سعر منخفض', 'Lãi suất thấp', '低利率', 'कम दर'],
    ['Low variable rate', 'سعر متغير منخفض', 'Lãi suất thả nổi thấp', '低浮动利率', 'कम वेरिएबल दर'],
    ['No offset', 'بدون حساب مقاصة', 'Không có offset', '无抵消账户', 'ऑफ़सेट नहीं'],
    ['Offset account available', 'حساب المقاصة متاح', 'Có tài khoản offset', '可用抵消账户', 'ऑफ़सेट अकाउंट उपलब्ध'],
    ['reverts to variable', 'يعود إلى المتغير', 'chuyển về thả nổi', '到期转浮动', 'फिर वेरिएबल'],
    ['Best fixed', 'أفضل سعر ثابت', 'Cố định tốt nhất', '最佳固定利率', 'सबसे अच्छी फ़िक्स्ड'],
    ['Best variable', 'أفضل سعر متغير', 'Thả nổi tốt nhất', '最佳浮动利率', 'सबसे अच्छी वेरिएबल'],
    ['Your three picks', 'خياراتك الثلاثة', 'Ba lựa chọn của bạn', '您的三个选择', 'आपके तीन विकल्प'],
    ['Cost:', 'التكلفة:', 'Chi phí:', '成本：', 'लागत:'],
    ['Left out by your choices:', 'مستبعدة بسبب اختياراتك:', 'Bị loại theo lựa chọn của bạn:', '因您的选择而排除：', 'आपके चुनाव के कारण छोड़े गए:'],
    ['The main pick: the lowest interest rate among loans with every feature you asked for that suit your LVR, purpose and repayments (equal rates go to the lower comparison rate).', 'الخيار الرئيسي: أقل سعر فائدة بين القروض التي تتضمن كل ميزة طلبتها وتناسب نسبة LVR والغرض وطريقة السداد لديك (عند تساوي الأسعار يُختار صاحب سعر المقارنة الأقل).', 'Lựa chọn chính: lãi suất thấp nhất trong các khoản vay có mọi tính năng bạn yêu cầu và phù hợp với LVR, mục đích và cách trả nợ của bạn (nếu lãi suất bằng nhau thì chọn lãi suất so sánh thấp hơn).', '首选：在具备您要求的全部功能、且适合您的 LVR、用途和还款方式的贷款中，利率最低的一款（利率相同时选比较利率较低者）。', 'मुख्य विकल्प: उन लोन में सबसे कम ब्याज दर जिनमें आपकी माँगी हर सुविधा है और जो आपके LVR, उद्देश्य और भुगतान के अनुकूल हैं (बराबर दर होने पर कम तुलना दर वाला)।'],
    ['Book a time', 'احجز موعدًا', 'Đặt lịch hẹn', '预约时间', 'समय बुक करें'],
    ['No obligation. Pick a time that suits you. Aneis looks at your whole position and the lenders not shown here, and confirms what suits you before you apply.', 'بدون أي التزام. اختر وقتًا يناسبك. ينظر Aneis في وضعك بالكامل وفي المقرضين غير المعروضين هنا، ويؤكد ما يناسبك قبل أن تتقدم بالطلب.', 'Không bắt buộc. Chọn thời gian phù hợp với bạn. Aneis xem xét toàn bộ tình hình của bạn và các bên cho vay không hiển thị ở đây, rồi xác nhận lựa chọn phù hợp trước khi bạn nộp đơn.', '没有任何义务。请选择适合您的时间。Aneis 会了解您的整体情况以及此处未列出的贷款机构，并在您申请前确认适合您的方案。', 'कोई बाध्यता नहीं। अपनी सुविधा का समय चुनें। Aneis आपकी पूरी स्थिति और यहाँ न दिखाए गए लेंडर्स को देखते हैं, और आवेदन से पहले पुष्टि करते हैं कि आपके लिए क्या सही है।'],
    ['Your preliminary match:', 'تطابقك الأولي:', 'Kết quả phù hợp sơ bộ:', '您的初步匹配：', 'आपका प्रारंभिक मेल:'],
    ['First name', 'الاسم الأول', 'Tên', '名', 'पहला नाम'],
    ['Last name', 'اسم العائلة', 'Họ', '姓', 'उपनाम'],
    ['Email (optional)', 'البريد الإلكتروني (اختياري)', 'Email (không bắt buộc)', '电子邮箱（可选）', 'ईमेल (वैकल्पिक)'],
    ['Pick a time (Sydney time)', 'اختر وقتًا (بتوقيت سيدني)', 'Chọn giờ (giờ Sydney)', '选择时间（悉尼时间）', 'समय चुनें (सिडनी समय)'],
    ['More days', 'أيام أخرى', 'Thêm ngày', '更多日期', 'और दिन'],
    ['How would you like to meet?', 'كيف تفضّل أن نلتقي؟', 'Bạn muốn gặp theo cách nào?', '您希望以什么方式沟通？', 'आप कैसे मिलना चाहेंगे?'],
    ['Phone call', 'مكالمة هاتفية', 'Gọi điện thoại', '电话', 'फ़ोन कॉल'],
    ['Video call', 'مكالمة فيديو', 'Gọi video', '视频通话', 'वीडियो कॉल'],
    ['In person', 'شخصيًا', 'Gặp trực tiếp', '面谈', 'आमने-सामने'],
    ['Book this time', 'احجز هذا الوقت', 'Đặt giờ này', '预约这个时间', 'यह समय बुक करें'],
    ['Request my appointment', 'اطلب موعدي', 'Yêu cầu lịch hẹn', '申请预约', 'मेरी अपॉइंटमेंट का अनुरोध करें'],
    ['That time was just taken or is no longer available. Please pick another.', 'تم حجز هذا الوقت للتو أو لم يعد متاحًا. يرجى اختيار وقت آخر.', 'Giờ này vừa có người đặt hoặc không còn trống. Vui lòng chọn giờ khác.', '该时间刚被预约或已不可用，请选择其他时间。', 'यह समय अभी बुक हो गया या उपलब्ध नहीं है। कृपया दूसरा चुनें।'],
    ['That time was just taken. Please pick another.', 'تم حجز هذا الوقت للتو. يرجى اختيار وقت آخر.', 'Giờ này vừa có người đặt. Vui lòng chọn giờ khác.', '该时间刚被预约，请选择其他时间。', 'यह समय अभी बुक हो गया। कृपया दूसरा चुनें।'],
    ['Call booked', 'تم حجز المكالمة', 'Đã đặt cuộc gọi', '通话已预约', 'कॉल बुक हो गई'],
    ["You're booked", 'تم الحجز', 'Bạn đã đặt lịch thành công', '预约成功', 'आपकी बुकिंग हो गई'],
    ['Your loan check is saved, so there is nothing to repeat.', 'تم حفظ فحص قرضك، فلا داعي لتكرار أي شيء.', 'Kết quả kiểm tra khoản vay đã được lưu, bạn không cần làm lại gì.', '您的贷款检查已保存，无需重复填写。', 'आपका लोन चेक सेव है, कुछ दोबारा भरने की ज़रूरत नहीं।'],
    ['Back to my comparison', 'العودة إلى مقارنتي', 'Quay lại phần so sánh', '返回我的比较', 'मेरी तुलना पर वापस जाएँ'],
    ['Available', 'متاح', 'Có', '可用', 'उपलब्ध'],
    ['Inside', 'في النتيجة الكاملة', 'Trong kết quả đầy đủ', '完整结果包括', 'पूरे परिणाम में'],
    ['the savings breakdown', 'تفاصيل التوفير', 'chi tiết khoản tiết kiệm', '节省明细', 'बचत का ब्योरा'],
    ['ways to lower your repayments', 'طرق تخفيض أقساطك', 'cách giảm tiền trả góp', '降低还款额的方法', 'किस्तें कम करने के तरीके'],
    ['whether you can afford it', 'هل يمكنك تحمّله', 'bạn có đủ khả năng chi trả không', '您是否负担得起', 'क्या आप इसे वहन कर सकते हैं'],
    ['why this loan and everything it includes', 'لماذا هذا القرض وكل ما يتضمنه', 'vì sao chọn khoản vay này và mọi thứ nó bao gồm', '为何选择此贷款及其全部内容', 'यह लोन क्यों और इसमें क्या-क्या शामिल है'],
    ['valuation price on application', 'التقييم: السعر عند الطلب', 'định giá: giá theo yêu cầu', '估价：价格另询', 'मूल्यांकन: मूल्य अनुरोध पर'],
    ['Valuation price on application', 'التقييم: السعر عند الطلب', 'Định giá: giá theo yêu cầu', '估价：价格另询', 'मूल्यांकन: मूल्य अनुरोध पर']
  ];

  // Arabic counted nouns (1, 2, 3–10, 11+); the form for 2 is the one used after a preposition (لمدة سنتين)
  function arCount(n, one, two, few, many) {
    var x = parseFloat(String(n).replace(/,/g, ''));
    if (x === 1) return one;
    if (x === 2) return two;
    if (x === Math.floor(x) && x >= 3 && x <= 10) return n + ' ' + few;
    return n + ' ' + many;
  }
  function arY(n) { return arCount(n, 'سنة واحدة', 'سنتين', 'سنوات', 'سنة'); }
  function arMo(n) { return arCount(n, 'شهر واحد', 'شهرين', 'أشهر', 'شهرًا'); }
  function arMin(n) { return arCount(n, 'دقيقة واحدة', 'دقيقتين', 'دقائق', 'دقيقة'); }

  var FEAT = {
    'offset account': ['حساب المقاصة', 'tài khoản offset', '抵消账户', 'ऑफ़सेट अकाउंट'],
    'redraw': ['السحب المسبق', 'redraw', '再提取', 'रीड्रॉ'],
    'split loan': ['القرض المقسّم', 'khoản vay chia tách', '分拆贷款', 'स्प्लिट लोन'],
    'extra repayments': ['الدفعات الإضافية', 'trả thêm', '额外还款', 'अतिरिक्त भुगतान'],
    'no annual fee': ['بدون رسوم سنوية', 'không phí hàng năm', '无年费', 'कोई वार्षिक फ़ीस नहीं'],
    '(not confirmed)': ['(غير مؤكد)', '(chưa xác nhận)', '（未确认）', '(पुष्टि नहीं)']
  };
  var COMMA = { ar: '، ', vi: ', ', zh: '、', hi: ', ' };
  // fee names on rate sheets: [Arabic, Vietnamese, Chinese, Hindi]
  var FEES = {
    'legal and documents': ['الرسوم القانونية والمستندات', 'Pháp lý và giấy tờ', '法律和文件费', 'कानूनी और दस्तावेज़'],
    'construction valuation': ['تقييم البناء', 'định giá xây dựng', '建筑估价', 'निर्माण मूल्यांकन'],
    'trust deed review': ['مراجعة صك الائتمان', 'xem xét chứng thư ủy thác', '信托契约审查', 'ट्रस्ट डीड समीक्षा'],
    'top up': ['زيادة القرض', 'vay thêm', '追加贷款', 'टॉप-अप'],
    'loan variation': ['تعديل القرض', 'thay đổi khoản vay', '贷款变更', 'लोन में बदलाव'],
    'product switch': ['تغيير المنتج', 'chuyển sản phẩm', '产品转换', 'प्रोडक्ट बदलना'],
    'recontracting': ['إعادة التعاقد', 'ký lại hợp đồng', '重新签约', 'दोबारा अनुबंध'],
    'security variation': ['تعديل الضمان', 'thay đổi tài sản bảo đảm', '抵押物变更', 'सिक्योरिटी में बदलाव'],
    'guarantee': ['الكفالة', 'bảo lãnh', '担保', 'गारंटी'],
    'dishonour': ['رفض الدفع', 'thanh toán bị từ chối', '扣款失败', 'भुगतान अस्वीकृत'],
    'valuation': ['التقييم', 'định giá', '估价', 'मूल्यांकन']
  };
  var PER = { ' per security': ['لكل ضمان', 'mỗi tài sản bảo đảm', '每项抵押物', 'प्रति सिक्योरिटी'], ' per guarantor': ['لكل كفيل', 'mỗi người bảo lãnh', '每位担保人', 'प्रति गारंटर'] };
  var POA = ['السعر عند الطلب', 'giá theo yêu cầu', '价格另询', 'मूल्य अनुरोध पर'];
  var COSTS = {
    'valuation (price on application)': ['التقييم (السعر عند الطلب)', 'định giá (giá theo yêu cầu)', '估价（价格另询）', 'मूल्यांकन (मूल्य अनुरोध पर)'],
    'government registration and settlement charges': ['رسوم التسجيل الحكومية ورسوم التسوية', 'phí đăng ký của chính phủ và phí tất toán giao dịch', '政府登记费和交割费', 'सरकारी पंजीकरण और सेटलमेंट शुल्क'],
    'any discharge fee on your current loan': ['أي رسوم إنهاء على قرضك الحالي', 'phí tất toán (nếu có) của khoản vay hiện tại', '您现有贷款的解押费（如有）', 'आपके मौजूदा लोन पर कोई भी डिस्चार्ज फ़ीस']
  };
  function costList(list, L) {
    var i = IDX[L] - 1, any = false;
    var out = list.split(/, (?![^(]*\))/).map(function (x) { if (COSTS[x]) { any = true; return COSTS[x][i]; } return x; });
    return any ? out.join(COMMA[L]) : null;
  }
  function fee(m, L) {
    var i = IDX[L] - 1, k = m[1].toLowerCase();
    if (!FEES[k]) return null;
    if (m[2] === 'price on application') return FEES[k][i] + ' ' + POA[i];
    return FEES[k][i] + ' ' + m[2] + (m[3] ? ' ' + PER[m[3]][i] : '');
  }
  function feats(list, L) {
    var i = IDX[L] - 1;
    return list.split(/, (?![^(]*\))/).map(function (f) {
      return f.replace(/^[a-z ]+?(?= \(|$)/, function (k) { return FEAT[k] ? FEAT[k][i] : k; }).replace(/ \(not confirmed\)/, (L === 'zh' ? '' : ' ') + FEAT['(not confirmed)'][i]);
    }).join(COMMA[L]);
  }

  var DAYS = { Mon: ['الاثنين', 'Thứ Hai', '周一', 'सोम'], Tue: ['الثلاثاء', 'Thứ Ba', '周二', 'मंगल'], Wed: ['الأربعاء', 'Thứ Tư', '周三', 'बुध'], Thu: ['الخميس', 'Thứ Năm', '周四', 'गुरु'], Fri: ['الجمعة', 'Thứ Sáu', '周五', 'शुक्र'], Sat: ['السبت', 'Thứ Bảy', '周六', 'शनि'], Sun: ['الأحد', 'Chủ Nhật', '周日', 'रवि'] };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var HI_MONTHS = ['जन॰', 'फ़र॰', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अग॰', 'सित॰', 'अक्टू॰', 'नव॰', 'दिस॰'];
  function day(L, d, n, mon) {
    var i = IDX[L] - 1, m = MONTHS.indexOf(mon);
    if (L === 'ar') return DAYS[d][i] + ' ' + n + ' ' + AR_MONTHS[m];
    if (L === 'vi') return DAYS[d][i] + ', ' + n + ' thg ' + (m + 1);
    if (L === 'zh') return (m + 1) + '月' + n + '日 ' + DAYS[d][i];
    return DAYS[d][i] + ', ' + n + ' ' + HI_MONTHS[m];
  }
  function time(L, hm, ap) {
    if (L === 'ar') return hm + (ap === 'am' ? ' ص' : ' م');
    if (L === 'vi') return hm + (ap === 'am' ? ' sáng' : ' chiều');
    if (L === 'zh') return (ap === 'am' ? '上午' : '下午') + hm;
    return hm + (ap === 'am' ? ' पूर्वाह्न' : ' अपराह्न');
  }
  var HOW = { 'phone call': ['مكالمة هاتفية', 'cuộc gọi điện thoại', '电话', 'फ़ोन कॉल'], 'video call': ['مكالمة فيديو', 'cuộc gọi video', '视频通话', 'वीडियो कॉल'], 'in person': ['لقاء شخصي', 'buổi gặp trực tiếp', '面谈', 'आमने-सामने की मुलाकात'] };

  var M = '([−+]?\\$[\\d,]+)', PCT = '([\\d.]+%)', N = '([\\d.]+)', D = '(Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\\d{1,2}) (' + MONTHS.join('|') + ')', TM = '(\\d{1,2}:\\d{2}) (am|pm)';
  // [pattern, Arabic, Vietnamese, Chinese, Hindi]: $1.. are the matched parts; a function gets the match
  var P = [
    // all your loans together
    [M + ' a month \\(estimate\\)', "$1 شهريًا (تقدير)", "$1 mỗi tháng (ước tính)", "每月 $1（估算）", "$1 प्रति माह (अनुमान)"],
    [M + ' owing', "$1 مستحق", "Còn nợ $1", "欠款 $1", "$1 बाकी"],
    [M + ' less', "أقل بمقدار $1", "ít hơn $1", "减少 $1", "$1 कम"],
    [M + ' more', "أكثر بمقدار $1", "nhiều hơn $1", "增加 $1", "$1 ज़्यादा"],
    ['about ' + M + ' less', "أقل بحوالي $1", "ít hơn khoảng $1", "减少约 $1", "लगभग $1 कम"],
    ['about ' + M + ' more', "أكثر بحوالي $1", "nhiều hơn khoảng $1", "增加约 $1", "लगभग $1 ज़्यादा"],
    ['about ' + M, "حوالي $1", "khoảng $1", "约 $1", "लगभग $1"],
    ['One loan: ' + M + ' a month less, but about ' + M + ' more in total\\.', "قرض واحد: أقل بمقدار $1 شهريًا، لكن أكثر بحوالي $2 إجمالًا.", "Một khoản vay: ít hơn $1 mỗi tháng, nhưng tổng cộng nhiều hơn khoảng $2.", "一笔贷款：每月少 $1，但总共多约 $2。", "एक लोन: हर महीने $1 कम, लेकिन कुल मिलाकर लगभग $2 ज़्यादा।"],
    ['One loan: ' + M + ' a month less, and about ' + M + ' less in total\\.', "قرض واحد: أقل بمقدار $1 شهريًا، وأقل بحوالي $2 إجمالًا.", "Một khoản vay: ít hơn $1 mỗi tháng, và tổng cộng ít hơn khoảng $2.", "一笔贷款：每月少 $1，总共也少约 $2。", "एक लोन: हर महीने $1 कम, और कुल मिलाकर भी लगभग $2 कम।"],
    ['One loan: ' + M + ' a month less\\. The total cost is not known yet\\.', "قرض واحد: أقل بمقدار $1 شهريًا. التكلفة الإجمالية غير معروفة بعد.", "Một khoản vay: ít hơn $1 mỗi tháng. Chưa biết tổng chi phí.", "一笔贷款：每月少 $1。总成本尚未知。", "एक लोन: हर महीने $1 कम। कुल लागत अभी पता नहीं।"],
    ['On their own, your ' + M + ' of other debts would cost about ' + M + ' in interest over (\\d+) years on the home loan, against about ' + M + ' if you keep paying them as you do now\\.', "وحدها، ستكلفك ديونك الأخرى البالغة $1 حوالي $2 من الفائدة على مدى $3 سنة ضمن قرض المنزل، مقابل حوالي $4 إذا واصلت سدادها كما تفعل الآن.", "Riêng $1 nợ khác của bạn sẽ tốn khoảng $2 tiền lãi trong $3 năm nếu gộp vào vay mua nhà, so với khoảng $4 nếu bạn tiếp tục trả như hiện nay.", "仅就您 $1 的其他债务而言，并入房贷后 $3 年内利息约 $2；若按现在的方式继续偿还，利息约 $4。", "सिर्फ़ आपके $1 के दूसरे कर्ज़ों पर होम लोन में $3 साल में लगभग $2 ब्याज लगेगा, जबकि अभी की तरह चुकाते रहने पर लगभग $4।"],
    ['On their own, your ' + M + ' of other debts would cost about ' + M + ' in interest over (\\d+) years on the home loan\\.', "وحدها، ستكلفك ديونك الأخرى البالغة $1 حوالي $2 من الفائدة على مدى $3 سنة ضمن قرض المنزل.", "Riêng $1 nợ khác của bạn sẽ tốn khoảng $2 tiền lãi trong $3 năm nếu gộp vào vay mua nhà.", "仅就您 $1 的其他债务而言，并入房贷后 $3 年内利息约 $2。", "सिर्फ़ आपके $1 के दूसरे कर्ज़ों पर होम लोन में $3 साल में लगभग $2 ब्याज लगेगा।"],
    ['(\\d+\\.5) years', "$1 سنة", "$1 năm", "$1 年", "$1 साल"],
    ['About (\\d+) minutes\\. Free, and no credit check\\. You see your first result before we ask for any contact details\\. You get:', function (m) { return 'حوالي ' + arMin(m[1]) + '. مجاني، وبدون فحص ائتماني. ترى نتيجتك الأولى قبل أن نطلب أي بيانات اتصال. ستحصل على:'; }, 'Khoảng $1 phút. Miễn phí, không kiểm tra tín dụng. Bạn thấy kết quả đầu tiên trước khi chúng tôi hỏi thông tin liên lạc. Bạn nhận được:', '约 $1 分钟。免费，且不查征信。在我们询问任何联系方式之前，您就能看到初步结果。您将获得：', 'लगभग $1 मिनट। मुफ़्त, और कोई क्रेडिट चेक नहीं। संपर्क जानकारी माँगने से पहले आप अपना पहला परिणाम देखते हैं। आपको मिलेगा:'],
    ['A free (\\d+)-minute call with Aneis if you want one', function (m) { return 'مكالمة مجانية مع Aneis مدتها ' + arMin(m[1]) + ' إذا أردت'; }, 'Cuộc gọi miễn phí $1 phút với Aneis nếu bạn muốn', '如有需要，可与 Aneis 免费通话 $1 分钟', 'चाहें तो Aneis के साथ $1 मिनट की मुफ़्त कॉल'],
    ['A copy emailed to you, and a free (\\d+)-minute call with Aneis if you want one', function (m) { return 'نسخة تُرسل إليك بالبريد الإلكتروني، ومكالمة مجانية مع Aneis مدتها ' + arMin(m[1]) + ' إذا أردت'; }, 'Một bản gửi qua email cho bạn, và cuộc gọi miễn phí $1 phút với Aneis nếu bạn muốn', '一份发送到您邮箱的副本，如有需要还可与 Aneis 免费通话 $1 分钟', 'आपको ईमेल की गई एक कॉपी, और चाहें तो Aneis के साथ $1 मिनट की मुफ़्त कॉल'],
    ["We're required to give you our Credit Guide first\\. It's a (\\d+)-second read\\.", 'يُلزمنا القانون بتقديم دليل الائتمان لك أولًا. قراءته تستغرق $1 ثانية.', 'Chúng tôi phải đưa cho bạn Hướng dẫn Tín dụng trước. Chỉ mất $1 giây để đọc.', '我们必须先向您提供信贷指南。阅读只需 $1 秒。', 'हमें पहले आपको अपनी क्रेडिट गाइड देनी होती है। इसे पढ़ने में $1 सेकंड लगते हैं।'],
    ['Step (\\d+) of (\\d+) · Your loan', 'الخطوة $1 من $2 · قرضك', 'Bước $1/$2 · Khoản vay', '第 $1 步，共 $2 步 · 您的贷款', 'चरण $1 / $2 · आपका लोन'],
    ['Step (\\d+) of (\\d+) · Your purchase', 'الخطوة $1 من $2 · عملية الشراء', 'Bước $1/$2 · Giao dịch mua', '第 $1 步，共 $2 步 · 您的购房', 'चरण $1 / $2 · आपकी खरीद'],
    ['Step (\\d+) of (\\d+) · Income', 'الخطوة $1 من $2 · الدخل', 'Bước $1/$2 · Thu nhập', '第 $1 步，共 $2 步 · 收入', 'चरण $1 / $2 · आय'],
    ['Step (\\d+) of (\\d+) · Own and owe', 'الخطوة $1 من $2 · ما تملكه وما عليك', 'Bước $1/$2 · Tài sản và nợ', '第 $1 步，共 $2 步 · 资产和负债', 'चरण $1 / $2 · संपत्ति और कर्ज़'],
    ['No credit check\\. About (\\d+) minutes, in three short steps\\.', function (m) { return 'بدون فحص ائتماني. حوالي ' + arMin(m[1]) + '، في ثلاث خطوات قصيرة.'; }, 'Không kiểm tra tín dụng. Khoảng $1 phút, qua ba bước ngắn.', '不查征信。约 $1 分钟，分三个简短步骤。', 'कोई क्रेडिट चेक नहीं। लगभग $1 मिनट, तीन छोटे चरणों में।'],
    ['Under (\\d+) years', function (m) { return 'أقل من ' + arY(m[1]); }, 'Dưới $1 năm', '不到 $1 年', '$1 साल से कम'],
    ['(\\d+)–(\\d+) years', '$1–$2 سنوات', '$1–$2 năm', '$1–$2 年', '$1–$2 साल'],
    ['(\\d+)\\+ years or never', '$1+ سنوات أو لم أراجعه أبدًا', '$1+ năm hoặc chưa bao giờ', '$1 年以上或从未', '$1+ साल या कभी नहीं'],
    ['Could you cope if rates rose ' + PCT + '\\?', 'هل يمكنك التأقلم إذا ارتفعت الأسعار بنسبة $1؟', 'Bạn có xoay xở được nếu lãi suất tăng $1 không?', '如果利率上涨 $1，您能应付吗？', 'अगर दरें $1 बढ़ें तो क्या आप संभाल पाएँगे?'],
    ['If rates rose ' + PCT, 'إذا ارتفعت الأسعار بنسبة $1', 'Nếu lãi suất tăng $1', '如果利率上涨 $1', 'अगर दरें $1 बढ़ें'],
    ['Same as now \\((\\d+) yrs\\)', function (m) { return 'كما هو الآن (' + arY(m[1]) + ')'; }, 'Giữ như hiện tại ($1 năm)', '与现在相同（$1 年）', 'अभी जैसा ($1 साल)'],
    [N + ' years?', function (m) { return arY(m[1]); }, '$1 năm', '$1 年', '$1 साल'],
    ['over (\\d+) years', function (m) { return 'على مدى ' + arY(m[1]); }, 'trong $1 năm', '为期 $1 年', '$1 साल में'],
    ['Up to (\\d+) years', function (m) { return 'حتى ' + arY(m[1]); }, 'Tối đa $1 năm', '最长 $1 年', '$1 साल तक'],
    ['Fixed (\\d+) (?:years?|yrs?)', function (m) { return 'ثابت لمدة ' + arY(m[1]); }, 'Cố định $1 năm', '固定 $1 年', '$1 साल फ़िक्स्ड'],
    ['Fixed (\\d+) years? \\((\\d+%) Deposit Scheme\\)', function (m) { return 'ثابت لمدة ' + arY(m[1]) + ' (برنامج دفعة أولى ' + m[2] + ')'; }, 'Cố định $1 năm (Chương trình Đặt cọc $2)', '固定 $1 年（$2 首付计划）', '$1 साल फ़िक्स्ड ($2 डिपॉज़िट योजना)'],
    ['Fixed (\\d+) years?, then ' + PCT, function (m) { return 'ثابت لمدة ' + arY(m[1]) + '، ثم ' + m[2]; }, 'Cố định $1 năm, sau đó $2', '固定 $1 年，之后 $2', '$1 साल फ़िक्स्ड, फिर $2'],
    ['Rate fixed for (\\d+) years?, then variable', function (m) { return 'السعر ثابت لمدة ' + arY(m[1]) + '، ثم متغير'; }, 'Lãi suất cố định $1 năm, sau đó thả nổi', '利率固定 $1 年，之后转为浮动', '$1 साल के लिए दर फ़िक्स्ड, फिर वेरिएबल'],
    ['Rate fixed for (\\d+) years?, then it moves to a variable rate\\. The higher comparison rate reflects that\\.', function (m) { return 'السعر ثابت لمدة ' + arY(m[1]) + '، ثم يتحول إلى سعر متغير. ويعكس سعر المقارنة الأعلى ذلك.'; }, 'Lãi suất cố định $1 năm, sau đó chuyển sang thả nổi. Lãi suất so sánh cao hơn phản ánh điều đó.', '利率固定 $1 年，之后转为浮动利率。较高的比较利率反映了这一点。', '$1 साल के लिए दर फ़िक्स्ड, फिर यह वेरिएबल दर पर चली जाती है। ज़्यादा तुलना दर यही दर्शाती है।'],
    ['(\\d+%) Deposit', 'دفعة أولى $1', 'Đặt cọc $1', '$1 首付', '$1 डिपॉज़िट'],
    [M + ' a month', '$1 شهريًا', '$1 mỗi tháng', '每月 $1', '$1 प्रति माह'],
    [M + ' a year', '$1 سنويًا', '$1 mỗi năm', '每年 $1', '$1 प्रति वर्ष'],
    ['(\\$-?[\\d,]+)/mo', '$1/شهر', '$1/tháng', '$1/月', '$1/माह'],
    [M + ' a month less', 'أقل بمقدار $1 شهريًا', 'Ít hơn $1 mỗi tháng', '每月少 $1', 'हर महीने $1 कम'],
    ['About ' + M + ' less in total', 'أقل بحوالي $1 إجمالًا', 'Tổng cộng ít hơn khoảng $1', '总共少约 $1', 'कुल मिलाकर लगभग $1 कम'],
    ['But about ' + M + ' more in total, fees included\\.', 'لكن أكثر بحوالي $1 إجمالًا، شاملًا الرسوم.', 'Nhưng tổng cộng nhiều hơn khoảng $1, đã gồm phí.', '但总共多约 $1，已含费用。', 'लेकिन कुल मिलाकर लगभग $1 ज़्यादा, फ़ीस सहित।'],
    ['And about ' + M + ' less in total, fees included\\.', 'وأقل بحوالي $1 إجمالًا، شاملًا الرسوم.', 'Và tổng cộng ít hơn khoảng $1, đã gồm phí.', '而且总共少约 $1，已含费用。', 'और कुल मिलाकर लगभग $1 कम, फ़ीस सहित।'],
    ['About ' + M + ' less in total, and debt-free about ' + N + ' years? sooner', function (m) { return 'أقل بحوالي ' + m[1] + ' إجمالًا، والتحرر من الدين أسرع بحوالي ' + arY(m[2]); }, 'Tổng cộng ít hơn khoảng $1, và hết nợ sớm hơn khoảng $2 năm', '总共少约 $1，并约提前 $2 年还清', 'कुल मिलाकर लगभग $1 कम, और लगभग $2 साल पहले कर्ज़-मुक्त'],
    ['Keep paying ' + M + ' a month on the new loan: about ' + M + ' less in total(?:, and debt-free about ' + N + ' years? sooner)?\\.( Only if the lender allows extra repayments: Aneis checks\\.)?', function (m, L) {
      var y = m[3], x = !!m[4];
      if (L === 'ar') return 'استمر في دفع ' + m[1] + ' شهريًا على القرض الجديد: أقل بحوالي ' + m[2] + ' إجمالًا' + (y ? '، والتحرر من الدين أسرع بحوالي ' + arY(y) : '') + '.' + (x ? ' فقط إذا كان المقرض يسمح بالدفعات الإضافية: يتحقق Aneis من ذلك.' : '');
      if (L === 'vi') return 'Tiếp tục trả ' + m[1] + ' mỗi tháng cho khoản vay mới: tổng cộng ít hơn khoảng ' + m[2] + (y ? ', và hết nợ sớm hơn khoảng ' + y + ' năm' : '') + '.' + (x ? ' Chỉ khi bên cho vay cho phép trả thêm: Aneis sẽ kiểm tra.' : '');
      if (L === 'zh') return '新贷款继续每月还 ' + m[1] + '：总共少约 ' + m[2] + (y ? '，并约提前 ' + y + ' 年还清' : '') + '。' + (x ? '前提是贷款机构允许额外还款：Aneis 会核实。' : '');
      return 'नए लोन पर हर महीने ' + m[1] + ' देते रहें: कुल मिलाकर लगभग ' + m[2] + ' कम' + (y ? ', और लगभग ' + y + ' साल पहले कर्ज़-मुक्त' : '') + '।' + (x ? ' केवल तब जब लेंडर अतिरिक्त भुगतान की अनुमति दे: Aneis जाँच करते हैं।' : '');
    }],
    [N + ' years? now · ' + N + ' years? on the new loan', function (m) { return arY(m[1]) + ' الآن · ' + arY(m[2]) + ' على القرض الجديد'; }, 'Hiện tại $1 năm · khoản vay mới $2 năm', '现在 $1 年 · 新贷款 $2 年', 'अभी $1 साल · नए लोन पर $2 साल'],
    ['Paid over (\\d+) years: about ' + M + ' (more|less) in total than now, fees included\\.', function (m, L) {
      var more = m[3] === 'more';
      if (L === 'ar') return 'السداد على مدى ' + arY(m[1]) + ': ' + (more ? 'أكثر' : 'أقل') + ' بحوالي ' + m[2] + ' إجمالًا من الآن، شاملًا الرسوم.';
      if (L === 'vi') return 'Trả trong ' + m[1] + ' năm: tổng cộng ' + (more ? 'nhiều hơn' : 'ít hơn') + ' hiện tại khoảng ' + m[2] + ', đã gồm phí.';
      if (L === 'zh') return '分 ' + m[1] + ' 年还清：总共比现在' + (more ? '多' : '少') + '约 ' + m[2] + '，已含费用。';
      return m[1] + ' साल में चुकाने पर: कुल मिलाकर अभी से लगभग ' + m[2] + ' ' + (more ? 'ज़्यादा' : 'कम') + ', फ़ीस सहित।';
    }],
    ['Moving from (.+) at ' + PCT + ' to (.+) at ' + PCT + ', if rates stay as they are today\\.', 'الانتقال من $1 بسعر $2 إلى $3 بسعر $4، إذا بقيت الأسعار كما هي اليوم.', 'Chuyển từ $1 ở mức $2 sang $3 ở mức $4, nếu lãi suất giữ nguyên như hôm nay.', '从 $1（$2）转到 $3（$4），假设利率保持今天的水平。', '$1 ($2) से $3 ($4) पर जाना, अगर दरें आज जैसी ही रहें।'],
    [M + ' a year less interest', 'فائدة أقل بمقدار $1 سنويًا', 'Ít hơn $1 tiền lãi mỗi năm', '每年少付利息 $1', 'हर साल $1 कम ब्याज'],
    [M + ' less interest', 'فائدة أقل بمقدار $1', 'Ít hơn $1 tiền lãi', '少付利息 $1', '$1 कम ब्याज'],
    [M + ' interest', '$1 فائدة', '$1 tiền lãi', '利息 $1', 'ब्याज $1'],
    ['Now (\\S+) · new (\\S+)', 'الآن $1 · الجديد $2', 'Hiện tại $1 · mới $2', '现在 $1 · 新 $2', 'अभी $1 · नया $2'],
    [M + ' now → ' + M + ' a month \\(' + M + '\\)', '$1 الآن ← $2 شهريًا ($3)', '$1 hiện tại → $2 mỗi tháng ($3)', '现在 $1 → 每月 $2（$3）', 'अभी $1 → $2 प्रति माह ($3)'],
    ['[Rr]epayments ' + M + ' now → ' + M + ' a month \\(' + M + '\\)', 'الأقساط $1 الآن ← $2 شهريًا ($3)', 'trả góp $1 hiện tại → $2 mỗi tháng ($3)', '还款额 现在 $1 → 每月 $2（$3）', 'किस्तें अभी $1 → $2 प्रति माह ($3)'],
    ['Debt-free about ' + N + ' years sooner', function (m) { return 'التحرر من الدين أسرع بحوالي ' + arY(m[1]); }, 'Hết nợ sớm hơn khoảng $1 năm', '约提前 $1 年还清债务', 'लगभग $1 साल पहले कर्ज़-मुक्त'],
    ['Keep paying ' + M + ' a month', 'استمر في دفع $1 شهريًا', 'Tiếp tục trả $1 mỗi tháng', '继续每月还 $1', 'हर महीने $1 देते रहें'],
    ['This loan at ' + PCT, 'هذا القرض بسعر $1', 'Khoản vay này ở mức $1', '此贷款利率 $1', 'यह लोन $1 पर'],
    ['Book a free (\\d+)-minute call', function (m) { return 'احجز مكالمة مجانية مدتها ' + arMin(m[1]); }, 'Đặt cuộc gọi miễn phí $1 phút', '预约 $1 分钟免费通话', '$1 मिनट की मुफ़्त कॉल बुक करें'],
    ['Call Aneis now · ([\\d ]+)', 'اتصل بـ Aneis الآن · $1', 'Gọi Aneis ngay · $1', '立即致电 Aneis · $1', 'अभी Aneis को कॉल करें · $1'],
    ['Call Aneis · ([\\d ]+)', 'اتصل بـ Aneis · $1', 'Gọi Aneis · $1', '致电 Aneis · $1', 'Aneis को कॉल करें · $1'],
    [D, function (m, L) { return day(L, m[1], m[2], m[3]); }],
    [TM, function (m, L) { return time(L, m[1], m[2]); }],
    [D + ', ' + TM + ' \\(Sydney time\\): a free (\\d+)-minute (phone call|video call|in person) with Aneis\\. We\'ve emailed you a confirmation with a link to add it to your calendar\\.', function (m, L) {
      var i = IDX[L] - 1, sep = L === 'zh' ? ' ' : L === 'ar' ? '، ' : ', ', when = day(L, m[1], m[2], m[3]) + sep + time(L, m[4], m[5]), how = HOW[m[7]][i];
      if (L === 'ar') return when + ' (بتوقيت سيدني): ' + how + ' مجانية مع Aneis مدتها ' + arMin(m[6]) + '. أرسلنا إليك تأكيدًا بالبريد الإلكتروني مع رابط لإضافته إلى تقويمك.';
      if (L === 'vi') return when + ' (giờ Sydney): ' + how + ' miễn phí ' + m[6] + ' phút với Aneis. Chúng tôi đã gửi email xác nhận kèm đường dẫn để thêm vào lịch của bạn.';
      if (L === 'zh') return when + '（悉尼时间）：与 Aneis 免费' + how + ' ' + m[6] + ' 分钟。我们已通过电子邮件向您发送确认，其中附有添加到日历的链接。';
      return when + ' (सिडनी समय): Aneis के साथ ' + m[6] + ' मिनट की मुफ़्त ' + how + '। हमने आपको पुष्टि ईमेल भेजी है, जिसमें इसे कैलेंडर में जोड़ने का लिंक है।';
    }],
    ['If rates rose ' + PCT + ', this loan would be about ' + M + ' a month\\. Aneis checks it fits your budget\\.', 'إذا ارتفعت الأسعار بنسبة $1، سيكون قسط هذا القرض حوالي $2 شهريًا. يتحقق Aneis من أنه يناسب ميزانيتك.', 'Nếu lãi suất tăng $1, khoản vay này sẽ khoảng $2 mỗi tháng. Aneis kiểm tra xem có phù hợp với ngân sách của bạn không.', '如果利率上涨 $1，此贷款每月约 $2。Aneis 会核实是否符合您的预算。', 'अगर दरें $1 बढ़ें, तो यह लोन लगभग $2 प्रति माह होगा। Aneis जाँचते हैं कि यह आपके बजट में फिट है।'],
    ['Looks affordable on these figures: about ' + M + ' a month left over after living costs, your other debts and this loan tested at ' + PCT + '\\.', 'يبدو ميسورًا وفق هذه الأرقام: يتبقى حوالي $1 شهريًا بعد تكاليف المعيشة وديونك الأخرى وهذا القرض مختبرًا بسعر $2.', 'Có vẻ trong khả năng với các con số này: còn khoảng $1 mỗi tháng sau chi phí sinh hoạt, các khoản nợ khác và khoản vay này khi thử ở mức $2.', '按这些数字看负担得起：扣除生活开支、其他债务以及按 $2 测试的本贷款后，每月约结余 $1。', 'इन आँकड़ों पर वहन योग्य लगता है: रहने के खर्च, आपके अन्य कर्ज़ और $2 पर जाँचे गए इस लोन के बाद हर महीने लगभग $1 बचता है।'],
    ['Lenders may not approve this on these figures: about ' + M + ' a month short once living costs, your other debts and this loan at ' + PCT + ' are counted\\. Aneis can look at options: a longer term, consolidating debts or other lenders\\.', 'قد لا يوافق المقرضون على هذا وفق هذه الأرقام: ينقصك حوالي $1 شهريًا بعد احتساب تكاليف المعيشة وديونك الأخرى وهذا القرض بسعر $2. يمكن لـ Aneis النظر في خيارات: مدة أطول، أو دمج الديون، أو مقرضين آخرين.', 'Bên cho vay có thể không duyệt với các con số này: thiếu khoảng $1 mỗi tháng khi tính chi phí sinh hoạt, các khoản nợ khác và khoản vay này ở mức $2. Aneis có thể xem các phương án: thời hạn dài hơn, gộp nợ hoặc bên cho vay khác.', '按这些数字，贷款机构可能不会批准：计入生活开支、其他债务以及按 $2 计算的本贷款后，每月约差 $1。Aneis 可以考虑其他方案：更长期限、合并债务或其他贷款机构。', 'इन आँकड़ों पर लेंडर शायद मंज़ूरी न दें: रहने का खर्च, आपके अन्य कर्ज़ और $2 पर यह लोन गिनने के बाद हर महीने लगभग $1 कम पड़ता है। Aneis विकल्प देख सकते हैं: लंबी अवधि, कर्ज़ एक साथ करना या अन्य लेंडर।'],
    ['With (.+) from (.+) at ' + PCT + ' p\\.a\\. \\(comparison rate ' + PCT + ' p\\.a\\.\\), the lowest published rate that fits your answers\\.', 'مع $1 من $2 بسعر $3 سنويًا (سعر المقارنة $4 سنويًا)، وهو أقل سعر منشور يناسب إجاباتك.', 'Với $1 của $2 ở mức $3 mỗi năm (lãi suất so sánh $4 mỗi năm), lãi suất công bố thấp nhất phù hợp với câu trả lời của bạn.', '选择 $2 的 $1，年利率 $3（比较利率 $4），是符合您回答的最低公开利率。', '$2 के $1 के साथ $3 प्रति वर्ष (तुलना दर $4 प्रति वर्ष), जो आपके जवाबों के अनुकूल सबसे कम प्रकाशित दर है।'],
    ['About ' + M + ' a month less than you pay at ' + PCT + ', on the same balance and term\\.', 'حوالي $1 شهريًا أقل مما تدفعه بسعر $2، على نفس الرصيد والمدة.', 'Ít hơn khoảng $1 mỗi tháng so với mức bạn đang trả ở $2, cùng dư nợ và thời hạn.', '在相同余额和期限下，每月比您按 $2 支付的少约 $1。', 'समान बकाया और अवधि पर, $2 पर आप जो देते हैं उससे लगभग $1 प्रति माह कम।'],
    ['About ' + M + ' a month less than you pay at ' + PCT + ', with the new (\\d+)-year term\\.', function (m) { return 'حوالي ' + m[1] + ' شهريًا أقل مما تدفعه بسعر ' + m[2] + '، مع المدة الجديدة البالغة ' + arY(m[3]) + '.'; }, 'Ít hơn khoảng $1 mỗi tháng so với mức bạn đang trả ở $2, với thời hạn mới $3 năm.', '按新的 $3 年期限，每月比您按 $2 支付的少约 $1。', 'नई $3 साल की अवधि के साथ, $2 पर आप जो देते हैं उससे लगभग $1 प्रति माह कम।'],
    ['Switch to (.+) at ' + PCT, 'انتقل إلى $1 بسعر $2', 'Chuyển sang $1 ở mức $2', '转为 $1，利率 $2', '$2 पर $1 में बदलें'],
    ['Less interest by moving from (.+) at ' + PCT + ' to (.+) at ' + PCT + '\\.', 'فائدة أقل بالانتقال من $1 بسعر $2 إلى $3 بسعر $4.', 'Ít lãi hơn khi chuyển từ $1 ở mức $2 sang $3 ở mức $4.', '从 $1（$2）转到 $3（$4），利息更少。', '$1 ($2) से $3 ($4) पर जाने से कम ब्याज।'],
    ['…and reset the term to (\\d+) years', function (m) { return '…وأعد ضبط المدة إلى ' + arY(m[1]); }, '…và đặt lại thời hạn thành $1 năm', '…并将期限重设为 $1 年', '…और अवधि फिर से $1 साल करें'],
    ['…or stretch it to (\\d+) years', function (m) { return '…أو مدّدها إلى ' + arY(m[1]); }, '…hoặc kéo dài đến $1 năm', '…或延长至 $1 年', '…या इसे $1 साल तक बढ़ाएँ'],
    ['Same balance, same (\\d+) years left\\.', function (m) { return 'نفس الرصيد، ونفس المدة المتبقية (' + arY(m[1]) + ').'; }, 'Cùng dư nợ, vẫn còn $1 năm.', '余额相同，剩余年限同样为 $1 年。', 'वही बकाया, वही $1 साल बचे।'],
    ['About ' + M + ' more interest in total than keeping (\\d+) years\\.', function (m) { return 'حوالي ' + m[1] + ' فائدة إضافية إجمالًا مقارنةً بالإبقاء على ' + arY(m[2]) + '.'; }, 'Tổng tiền lãi nhiều hơn khoảng $1 so với giữ $2 năm.', '与保持 $2 年相比，总利息约多 $1。', '$2 साल रखने की तुलना में कुल मिलाकर लगभग $1 ज़्यादा ब्याज।'],
    ['The lowest repayment on this loan, but about ' + M + ' more interest in total than keeping (\\d+) years\\.', function (m) { return 'أدنى قسط على هذا القرض، لكن مع فائدة إضافية إجمالية تبلغ حوالي ' + m[1] + ' مقارنةً بالإبقاء على ' + arY(m[2]) + '.'; }, 'Mức trả góp thấp nhất cho khoản vay này, nhưng tổng tiền lãi nhiều hơn khoảng $1 so với giữ $2 năm.', '此贷款的最低还款额，但与保持 $2 年相比，总利息约多 $1。', 'इस लोन पर सबसे कम किस्त, पर $2 साल रखने की तुलना में कुल मिलाकर लगभग $1 ज़्यादा ब्याज।'],
    ['Now (\\d+) years left · new loan (\\d+) years', function (m) { return 'الآن متبقٍ ' + arY(m[1]) + ' · القرض الجديد ' + arY(m[2]); }, 'Hiện còn $1 năm · khoản vay mới $2 năm', '目前剩余 $1 年 · 新贷款 $2 年', 'अभी $1 साल बचे · नया लोन $2 साल'],
    ['At ' + PCT + '\\. The balance does not go down, and repayments rise when it ends\\.', 'بسعر $1. لا ينخفض الرصيد، وترتفع الأقساط عند انتهاء الفترة.', 'Ở mức $1. Dư nợ không giảm, và tiền trả góp sẽ tăng khi giai đoạn này kết thúc.', '利率 $1。余额不会减少，结束后还款额会上升。', '$1 पर। बकाया कम नहीं होता, और इसके खत्म होने पर किस्तें बढ़ जाती हैं।'],
    ['Interest only for up to (\\d+) years', function (m) { return 'الفائدة فقط لمدة تصل إلى ' + arY(m[1]); }, 'Chỉ trả lãi tối đa $1 năm', '只付利息最长 $1 年', '$1 साल तक केवल ब्याज'],
    ['Up to (\\d+) years, then principal and interest', function (m) { return 'حتى ' + arY(m[1]) + '، ثم أصل القرض والفائدة'; }, 'Tối đa $1 năm, sau đó trả gốc và lãi', '最长 $1 年，之后还本付息', '$1 साल तक, फिर मूलधन और ब्याज'],
    ['Keep ' + M + ' of savings in the offset', 'احتفظ بـ $1 من المدخرات في حساب المقاصة', 'Giữ $1 tiền tiết kiệm trong offset', '在抵消账户中保留 $1 储蓄', 'ऑफ़सेट में $1 की बचत रखें'],
    ['Up to ' + M + ' a year', 'حتى $1 سنويًا', 'Tối đa $1 mỗi năm', '每年最多 $1', '$1 प्रति वर्ष तक'],
    ['Up to (\\d+%)', 'حتى $1', 'Tối đa $1', '最高 $1', '$1 तक'],
    ['minimum loan ' + M, 'الحد الأدنى للقرض $1', 'khoản vay tối thiểu $1', '最低贷款额 $1', 'न्यूनतम लोन $1'],
    ['Min\\. loan ' + M, 'الحد الأدنى للقرض $1', 'Vay tối thiểu $1', '最低贷款 $1', 'न्यूनतम लोन $1'],
    ['Available up to (\\d+%) LVR', 'متاح حتى LVR $1', 'Có sẵn tới LVR $1', 'LVR 最高 $1 时可用', '$1 LVR तक उपलब्ध'],
    ['Included \\(minimum ' + M + '\\)', 'مشمول (الحد الأدنى $1)', 'Có (tối thiểu $1)', '包含（最低 $1）', 'शामिल (न्यूनतम $1)'],
    [M + ' a year \\(package\\)', '$1 سنويًا (باقة)', '$1 mỗi năm (gói)', '每年 $1（套餐）', '$1 प्रति वर्ष (पैकेज)'],
    [M + ' a year package', 'باقة $1 سنويًا', 'gói $1 mỗi năm', '每年 $1 套餐', '$1 प्रति वर्ष पैकेज'],
    ['extra repayments up to ' + M + ' a year', 'دفعات إضافية حتى $1 سنويًا', 'trả thêm tối đa $1 mỗi năm', '额外还款每年最多 $1', '$1 प्रति वर्ष तक अतिरिक्त भुगतान'],
    [M + ' per security', '$1 لكل ضمان', '$1 mỗi tài sản bảo đảm', '每项抵押物 $1', '$1 प्रति सिक्योरिटी'],
    [M + ' \\(legal and documents\\)', '$1 (رسوم قانونية ومستندات)', '$1 (pháp lý và giấy tờ)', '$1（法律和文件）', '$1 (कानूनी और दस्तावेज़)'],
    ['Year one, after the ' + M + ' package fee', 'السنة الأولى، بعد رسوم الباقة البالغة $1', 'Năm đầu, sau phí gói $1', '第一年，扣除 $1 套餐费后', 'पहला साल, $1 पैकेज फ़ीस के बाद'],
    ['About (\\d+) months of savings, after the ' + M + ' yearly package fee', function (m) { return 'حوالي ' + arMo(m[1]) + ' من التوفير، بعد رسوم الباقة السنوية البالغة ' + m[2]; }, 'Khoảng $1 tháng tiết kiệm, sau phí gói hàng năm $2', '约 $1 个月的节省，扣除每年 $2 套餐费后', 'लगभग $1 महीने की बचत, $2 सालाना पैकेज फ़ीस के बाद'],
    ['cheapest over (\\d+) years', function (m) { return 'الأرخص على مدى ' + arY(m[1]); }, 'rẻ nhất trong $1 năm', '$1 年内最便宜', '$1 साल में सबसे सस्ता'],
    ['about ' + M + ' over (\\d+) years: ' + M + ' interest \\+ ' + M + ' fees on its sheet', function (m) { return 'حوالي ' + m[1] + ' على مدى ' + arY(m[2]) + ': ' + m[3] + ' فائدة + ' + m[4] + ' رسوم حسب جدول أسعاره'; }, 'khoảng $1 trong $2 năm: $3 tiền lãi + $4 phí theo bảng lãi suất', '$2 年约 $1：利息 $3 + 利率表所列费用 $4', '$2 साल में लगभग $1: $3 ब्याज + $4 फ़ीस (रेट शीट के अनुसार)'],
    ['Above (\\d+%) LVR, lenders mortgage insurance \\(LMI\\) usually applies and adds to the cost\\.', 'فوق LVR $1، يُطبَّق عادةً تأمين الرهن العقاري للمقرض (LMI) ويزيد التكلفة.', 'Trên LVR $1, thường phải có bảo hiểm thế chấp (LMI), làm tăng chi phí.', 'LVR 超过 $1 时，通常需要贷款机构按揭保险（LMI），会增加成本。', '$1 LVR से ऊपर, आमतौर पर लेंडर्स मॉर्गेज इंश्योरेंस (LMI) लगता है और लागत बढ़ती है।'],
    ["At (\\d+%) LVR, lenders mortgage insurance \\(LMI\\) applies: a one-off premium, often added to the loan\\. The repayments shown do not include it\\. The premium is not on the lenders' rate sheets; Aneis gets the figure from the lender\\.", 'عند LVR $1، يُطبَّق تأمين الرهن العقاري للمقرض (LMI): قسط يُدفع مرة واحدة، وغالبًا يُضاف إلى القرض. الأقساط المعروضة لا تشمله. هذا القسط غير مدرج في جداول أسعار المقرضين؛ يحصل Aneis على المبلغ من المقرض.', 'Ở LVR $1, phải có bảo hiểm thế chấp (LMI): một khoản phí trả một lần, thường được cộng vào khoản vay. Tiền trả góp hiển thị chưa gồm khoản này. Phí này không có trong bảng lãi suất; Aneis sẽ lấy con số từ bên cho vay.', 'LVR 为 $1 时需支付贷款机构按揭保险（LMI）：一次性保费，通常计入贷款。所示还款额不含此项。保费不在贷款机构的利率表上；Aneis 会向贷款机构获取具体金额。', '$1 LVR पर लेंडर्स मॉर्गेज इंश्योरेंस (LMI) लगता है: एक बार का प्रीमियम, जो अक्सर लोन में जोड़ दिया जाता है। दिखाई गई किस्तों में यह शामिल नहीं है। प्रीमियम लेंडर्स की रेट शीट में नहीं होता; Aneis लेंडर से राशि लेते हैं।'],
    ["Under the (\\d+%) Deposit Scheme you avoid lenders mortgage insurance, subject to the scheme's eligibility rules and property price caps\\.", 'ضمن برنامج الدفعة الأولى $1 تتجنب تأمين الرهن العقاري للمقرض، وفقًا لقواعد الأهلية وسقوف أسعار العقارات في البرنامج.', 'Theo Chương trình Đặt cọc $1, bạn không phải trả bảo hiểm thế chấp, tùy theo điều kiện và mức giá trần bất động sản của chương trình.', '根据 $1 首付计划，您无需支付贷款机构按揭保险，但须符合该计划的资格规则和房价上限。', '$1 डिपॉज़िट योजना के तहत आप लेंडर्स मॉर्गेज इंश्योरेंस से बचते हैं, योजना के पात्रता नियमों और प्रॉपर्टी मूल्य सीमा के अधीन।'],
    ['(\\d+%) Deposit Scheme: with the Australian Government guarantee you do not pay lenders mortgage insurance \\(LMI\\)\\. Eligibility rules and property price caps apply; Aneis checks them with you\\.', 'برنامج الدفعة الأولى $1: مع ضمان الحكومة الأسترالية لا تدفع تأمين الرهن العقاري للمقرض (LMI). تنطبق قواعد الأهلية وسقوف أسعار العقارات؛ ويتحقق Aneis منها معك.', 'Chương trình Đặt cọc $1: với bảo lãnh của Chính phủ Úc, bạn không phải trả bảo hiểm thế chấp (LMI). Có điều kiện và mức giá trần bất động sản; Aneis sẽ kiểm tra cùng bạn.', '$1 首付计划：有澳大利亚政府担保，您无需支付贷款机构按揭保险（LMI）。须符合资格规则和房价上限；Aneis 会与您一起核实。', '$1 डिपॉज़िट योजना: ऑस्ट्रेलियाई सरकार की गारंटी के साथ आप लेंडर्स मॉर्गेज इंश्योरेंस (LMI) नहीं देते। पात्रता नियम और प्रॉपर्टी मूल्य सीमा लागू हैं; Aneis आपके साथ इनकी जाँच करते हैं।'],
    ['Replaces about ' + M + ' a month of other repayments\\. Spread over (\\d+) years they cost more interest unless you pay them off faster\\.(?: Takes your LVR to (\\d+%): LMI may apply\\.)?', function (m, L) {
      var x = { ar: 'يحل محل حوالي ' + m[1] + ' شهريًا من الأقساط الأخرى. عند توزيعها على ' + arY(m[2]) + ' تكلّف فائدة أكثر ما لم تسددها أسرع.', vi: 'Thay cho khoảng ' + m[1] + ' mỗi tháng tiền trả các khoản khác. Kéo dài trong ' + m[2] + ' năm, chúng sẽ tốn nhiều lãi hơn trừ khi bạn trả nhanh hơn.', zh: '替代每月约 ' + m[1] + ' 的其他还款。分摊到 ' + m[2] + ' 年会产生更多利息，除非您更快还清。', hi: 'हर महीने लगभग ' + m[1] + ' की अन्य किस्तों की जगह लेता है। ' + m[2] + ' साल में फैलाने पर ज़्यादा ब्याज लगता है, जब तक आप उन्हें जल्दी न चुकाएँ।' }[L];
      var y = { ar: ' يرفع نسبة LVR لديك إلى ' + m[3] + ': قد يُطبَّق LMI.', vi: ' Đưa LVR của bạn lên ' + m[3] + ': có thể phải trả LMI.', zh: '会使您的 LVR 升至 ' + m[3] + '：可能需要 LMI。', hi: ' इससे आपका LVR ' + m[3] + ' हो जाता है: LMI लग सकता है।' }[L];
      return x + (m[3] ? y : '');
    }],
    ['You pay ' + M + ' a month now, plus about ' + M + ' on cards and other loans\\. Each option shows the new monthly amount and the change\\.', 'تدفع $1 شهريًا الآن، بالإضافة إلى حوالي $2 على البطاقات والقروض الأخرى. يعرض كل خيار المبلغ الشهري الجديد والتغيير.', 'Hiện bạn trả $1 mỗi tháng, cộng khoảng $2 cho thẻ và các khoản vay khác. Mỗi phương án hiển thị số tiền hàng tháng mới và mức thay đổi.', '您目前每月还 $1，另外信用卡和其他贷款约 $2。每个方案都显示新的月供及变化。', 'आप अभी हर महीने $1 देते हैं, साथ ही कार्ड और अन्य लोन पर लगभग $2। हर विकल्प नई मासिक राशि और बदलाव दिखाता है।'],
    ['A possible match only: the repayments look unaffordable on these figures; your debts would be ' + N + ' times your income\\. Aneis will check which lenders can help before you go further\\.', 'تطابق محتمل فقط: تبدو الأقساط غير ميسورة وفق هذه الأرقام؛ ستكون ديونك $1 أضعاف دخلك. سيتحقق Aneis من المقرضين الذين يمكنهم المساعدة قبل أن تمضي قدمًا.', 'Chỉ là có thể phù hợp: với các con số này, tiền trả góp có vẻ vượt khả năng; nợ của bạn sẽ gấp $1 lần thu nhập. Aneis sẽ kiểm tra bên cho vay nào có thể giúp trước khi bạn tiếp tục.', '仅为可能匹配：按这些数字，还款额似乎难以负担；您的债务将是收入的 $1 倍。在您继续之前，Aneis 会查看哪些贷款机构能提供帮助。', 'केवल संभावित मेल: इन आँकड़ों पर किस्तें वहन योग्य नहीं लगतीं; आपका कर्ज़ आपकी आय का $1 गुना होगा। आगे बढ़ने से पहले Aneis जाँचेंगे कि कौन-से लेंडर मदद कर सकते हैं।'],
    [N + ' times', '$1 مرة', '$1 lần', '$1 倍', '$1 गुना'],
    ["Not on (.+)'s rate sheet: Aneis confirms them", 'غير مدرجة في جدول أسعار $1: سيؤكدها Aneis', 'Không có trong bảng lãi suất của $1: Aneis sẽ xác nhận', '不在 $1 的利率表上：由 Aneis 确认', '$1 की रेट शीट में नहीं: Aneis पुष्टि करेंगे'],
    ['What (.+) includes', 'ما يتضمنه $1', '$1 bao gồm những gì', '$1 包含哪些内容', '$1 में क्या शामिल है'],
    ['Lowest interest rate with every feature you asked for \\((.+)\\), for an (owner-occupied|investment) loan at (\\d+%) LVR with (principal and interest|interest only) repayments\\.', function (m, L) {
      var f = feats(m[1], L), inv = m[2] === 'investment', io = m[4] === 'interest only';
      if (L === 'ar') return 'أقل سعر فائدة مع كل ميزة طلبتها (' + f + ')، لقرض ' + (inv ? 'استثماري' : 'للسكن الشخصي') + ' عند LVR ' + m[3] + ' مع سداد ' + (io ? 'الفائدة فقط' : 'أصل القرض والفائدة') + '.';
      if (L === 'vi') return 'Lãi suất thấp nhất có mọi tính năng bạn yêu cầu (' + f + '), cho khoản vay ' + (inv ? 'đầu tư' : 'để ở') + ' ở LVR ' + m[3] + ', trả ' + (io ? 'chỉ lãi' : 'gốc và lãi') + '.';
      if (L === 'zh') return '具备您要求的全部功能（' + f + '）的最低利率，适用于 LVR ' + m[3] + ' 的' + (inv ? '投资' : '自住') + '贷款，' + (io ? '只付利息' : '还本付息') + '。';
      return 'आपकी माँगी हर सुविधा (' + f + ') के साथ सबसे कम ब्याज दर, ' + m[3] + ' LVR पर ' + (inv ? 'निवेश' : 'स्वयं रहने वाले') + ' लोन के लिए, ' + (io ? 'केवल ब्याज' : 'मूलधन और ब्याज') + ' भुगतान के साथ।';
    }],
    ['No loan here has every feature you asked for \\((.+)\\)\\. This one has the most, at the lowest rate, for an (owner-occupied|investment) loan at (\\d+%) LVR with (principal and interest|interest only) repayments\\. Aneis can look wider\\.', function (m, L) {
      var f = feats(m[1], L), inv = m[2] === 'investment', io = m[4] === 'interest only';
      if (L === 'ar') return 'لا يوجد هنا قرض يتضمن كل ميزة طلبتها (' + f + '). هذا القرض يتضمن أكثرها، بأقل سعر، لقرض ' + (inv ? 'استثماري' : 'للسكن الشخصي') + ' عند LVR ' + m[3] + ' مع سداد ' + (io ? 'الفائدة فقط' : 'أصل القرض والفائدة') + '. يمكن لـ Aneis البحث على نطاق أوسع.';
      if (L === 'vi') return 'Không có khoản vay nào ở đây có đủ mọi tính năng bạn yêu cầu (' + f + '). Khoản này có nhiều nhất, với lãi suất thấp nhất, cho khoản vay ' + (inv ? 'đầu tư' : 'để ở') + ' ở LVR ' + m[3] + ', trả ' + (io ? 'chỉ lãi' : 'gốc và lãi') + '. Aneis có thể tìm rộng hơn.';
      if (L === 'zh') return '这里没有一款贷款具备您要求的全部功能（' + f + '）。这一款具备的最多，且利率最低，适用于 LVR ' + m[3] + ' 的' + (inv ? '投资' : '自住') + '贷款，' + (io ? '只付利息' : '还本付息') + '。Aneis 可以扩大范围寻找。';
      return 'यहाँ किसी लोन में आपकी माँगी हर सुविधा (' + f + ') नहीं है। इसमें सबसे ज़्यादा हैं, सबसे कम दर पर, ' + m[3] + ' LVR पर ' + (inv ? 'निवेश' : 'स्वयं रहने वाले') + ' लोन के लिए, ' + (io ? 'केवल ब्याज' : 'मूलधन और ब्याज') + ' भुगतान के साथ। Aneis और व्यापक रूप से देख सकते हैं।';
    }],
    ['Not the main pick: it does not have everything you asked for \\((.+)\\)\\.', function (m, L) {
      var f = feats(m[1], L);
      return { ar: 'ليس الخيار الرئيسي: لا يتضمن كل ما طلبته (' + f + ').', vi: 'Không phải lựa chọn chính: không có đủ mọi thứ bạn yêu cầu (' + f + ').', zh: '非首选：未具备您要求的全部功能（' + f + '）。', hi: 'मुख्य विकल्प नहीं: इसमें आपकी माँगी हर चीज़ नहीं है (' + f + ')।' }[L];
    }],
    ['([A-Za-z ]+?) (\\$[\\d,]+|price on application)( per security| per guarantor)?', fee, fee, fee, fee],
    ['Up to (\\d+%) \\((\\d+%) with LMI\\); construction up to (\\d+%)', 'حتى $1 ($2 مع LMI)؛ البناء حتى $3', 'Tối đa $1 ($2 nếu có LMI); xây dựng tối đa $3', '最高 $1（含 LMI 可达 $2）；建筑贷款最高 $3', '$1 तक (LMI के साथ $2); निर्माण $3 तक'],
    ['Estimates on your balance of ' + M + '\\. Switching costs still to confirm: (.+)\\. Aneis confirms the full cost before you decide\\.', function (m, L) {
      var c = costList(m[2], L); if (c == null) return null;
      return { ar: 'تقديرات على رصيدك البالغ ' + m[1] + '. تكاليف التحويل التي لا تزال بحاجة إلى تأكيد: ' + c + '. يؤكد Aneis التكلفة الكاملة قبل أن تقرر.', vi: 'Ước tính trên dư nợ ' + m[1] + ' của bạn. Chi phí chuyển đổi còn cần xác nhận: ' + c + '. Aneis xác nhận toàn bộ chi phí trước khi bạn quyết định.', zh: '按您的余额 ' + m[1] + ' 估算。尚待确认的转贷费用：' + c + '。在您做决定之前，Aneis 会确认全部费用。', hi: 'आपके ' + m[1] + ' के बकाया पर अनुमान। लोन बदलने की लागत जिनकी अभी पुष्टि होनी है: ' + c + '। फ़ैसला करने से पहले Aneis पूरी लागत की पुष्टि करते हैं।' }[L];
    }],
    ['Estimates from your answers: tax at (\\S+) resident rates with the Medicare levy, card and buy-now-pay-later limits at ' + PCT + ' a month, and this loan at its rate plus the ' + PCT + ' buffer lenders must test\\. Each lender assesses differently\\.', 'تقديرات من إجاباتك: الضريبة وفق معدلات المقيمين لعام $1 مع ضريبة Medicare، وحدود البطاقات وخدمات اشترِ الآن وادفع لاحقًا بنسبة $2 شهريًا، وهذا القرض بسعره مضافًا إليه هامش $3 الذي يجب على المقرضين اختباره. كل مقرض يقيّم بطريقة مختلفة.', 'Ước tính từ câu trả lời của bạn: thuế theo biểu thuế cư dân $1 kèm thuế Medicare, hạn mức thẻ và mua trước trả sau tính $2 mỗi tháng, và khoản vay này ở lãi suất của nó cộng thêm mức đệm $3 mà bên cho vay phải thử. Mỗi bên cho vay đánh giá khác nhau.', '根据您的回答估算：按 $1 居民税率计税（含 Medicare 税），信用卡和先买后付额度按每月 $2 计，本贷款按其利率加上贷款机构必须测试的 $3 缓冲。各贷款机构的评估方式不同。', 'आपके जवाबों से अनुमान: $1 की निवासी दरों पर टैक्स, Medicare लेवी सहित, कार्ड और बाय-नाउ-पे-लेटर सीमा पर $2 प्रति माह, और यह लोन अपनी दर और लेंडर्स के लिए ज़रूरी $3 बफ़र पर। हर लेंडर अलग तरह से आकलन करता है।'],
    ["(\\d+)-year costs are estimates on your balance: interest month by month \\(for a fixed loan, its rate after the fixed period, at today's rates\\) plus the fees its rate sheet states\\. Not included: government charges, valuation and any costs on your current loan\\.", function (m) { return 'تكاليف ' + arY(m[1]) + ' تقديرات على رصيدك: الفائدة شهرًا بشهر (وللقرض الثابت، سعره بعد فترة التثبيت بأسعار اليوم) مضافًا إليها الرسوم المذكورة في جدول أسعاره. غير مشمول: الرسوم الحكومية والتقييم وأي تكاليف على قرضك الحالي.'; }, 'Chi phí $1 năm là ước tính trên dư nợ của bạn: tiền lãi từng tháng (với khoản vay cố định, lãi suất sau thời gian cố định, theo mức hiện nay) cộng các khoản phí ghi trong bảng lãi suất. Không bao gồm: phí của chính phủ, định giá và mọi chi phí của khoản vay hiện tại.', '$1 年成本是按您的余额估算的：逐月利息（固定利率贷款按固定期后的利率，以今日利率计）加上利率表所列费用。不包括：政府费用、估价以及您现有贷款的任何费用。', '$1 साल की लागत आपके बकाया पर अनुमान है: हर महीने का ब्याज (फ़िक्स्ड लोन के लिए, फ़िक्स्ड अवधि के बाद की दर, आज की दरों पर) और उसकी रेट शीट में लिखी फ़ीस। शामिल नहीं: सरकारी शुल्क, मूल्यांकन और आपके मौजूदा लोन की कोई भी लागत।'],
    ['How we chose: the lowest (interest rate among loans with every feature you asked for that suit your LVR, purpose and repayments \\(equal rates go to the lower comparison rate\\)|comparison rate among the fixed loans you asked for that have every feature you asked for \\(the comparison rate counts the rate after the fixed period\\))\\. We show (\\d+) loans? from (.+) that fit your answers, best rate first\\. Aneis can compare other lenders on the LJ Hooker Home Loans panel when you talk\\.', function (m, L) {
      var fx = /^comparison/.test(m[1]), from = m[3].replace(/ and /g, L === 'zh' ? '和' : L === 'ar' ? ' و' : L === 'vi' ? ' và ' : ' और ');
      if (L === 'ar') return 'كيف اخترنا: ' + (fx ? 'أقل سعر مقارنة بين القروض الثابتة التي طلبتها والتي تتضمن كل ميزة طلبتها (سعر المقارنة يحتسب السعر بعد فترة التثبيت)' : 'أقل سعر فائدة بين القروض التي تتضمن كل ميزة طلبتها وتناسب نسبة LVR والغرض وطريقة السداد لديك (عند تساوي الأسعار يُختار صاحب سعر المقارنة الأقل)') + '. نعرض ' + m[2] + ' قرضًا من ' + from + ' تناسب إجاباتك، بدءًا بأفضل سعر. يمكن لـ Aneis مقارنة مقرضين آخرين من قائمة مقرضي LJ Hooker Home Loans عندما تتحدثان.';
      if (L === 'vi') return 'Cách chúng tôi chọn: ' + (fx ? 'lãi suất so sánh thấp nhất trong các khoản vay cố định bạn yêu cầu có đủ mọi tính năng bạn muốn (lãi suất so sánh tính cả lãi suất sau thời gian cố định)' : 'lãi suất thấp nhất trong các khoản vay có mọi tính năng bạn yêu cầu và phù hợp với LVR, mục đích và cách trả nợ của bạn (nếu bằng nhau thì chọn lãi suất so sánh thấp hơn)') + '. Chúng tôi hiển thị ' + m[2] + ' khoản vay của ' + from + ' phù hợp với câu trả lời của bạn, lãi suất tốt nhất trước. Aneis có thể so sánh các bên cho vay khác trong danh sách của LJ Hooker Home Loans khi hai bên trao đổi.';
      if (L === 'zh') return '我们的选择方法：' + (fx ? '在您要求的、具备全部所需功能的固定利率贷款中，比较利率最低的一款（比较利率已计入固定期后的利率）' : '在具备您要求的全部功能、且适合您的 LVR、用途和还款方式的贷款中，利率最低的一款（利率相同时选比较利率较低者）') + '。我们展示来自 ' + from + ' 的 ' + m[2] + ' 款符合您回答的贷款，最优利率排在最前。与您沟通时，Aneis 可以比较 LJ Hooker Home Loans 名单上的其他贷款机构。';
      return 'हमने कैसे चुना: ' + (fx ? 'आपके माँगे फ़िक्स्ड लोन में, जिनमें आपकी हर सुविधा है, सबसे कम तुलना दर (तुलना दर में फ़िक्स्ड अवधि के बाद की दर शामिल है)' : 'उन लोन में सबसे कम ब्याज दर जिनमें आपकी माँगी हर सुविधा है और जो आपके LVR, उद्देश्य और भुगतान के अनुकूल हैं (बराबर दर होने पर कम तुलना दर वाला)') + '। हम ' + from + ' के ' + m[2] + ' लोन दिखाते हैं जो आपके जवाबों के अनुकूल हैं, सबसे अच्छी दर पहले। बात करते समय Aneis LJ Hooker Home Loans पैनल के अन्य लेंडर्स से तुलना कर सकते हैं।';
    }],
    ["Split with (.+?): " + M + ' \\((\\d+%)\\) fixed for (\\d+) years? at ' + PCT + ' and ' + M + ' variable at ' + PCT + ' \\((.+)\\)\\. About ' + M + " a month\\. When the fixed part ends it moves to " + PCT + " on today's rates\\.", function (m, L) {
      if (L === 'ar') return 'قرض مقسّم مع ' + m[1] + ': ' + m[2] + ' (' + m[3] + ') ثابت لمدة ' + arY(m[4]) + ' بسعر ' + m[5] + ' و' + m[6] + ' متغير بسعر ' + m[7] + ' (' + m[8] + '). حوالي ' + m[9] + ' شهريًا. عند انتهاء الجزء الثابت ينتقل إلى ' + m[10] + ' بأسعار اليوم.';
      if (L === 'vi') return 'Chia tách với ' + m[1] + ': ' + m[2] + ' (' + m[3] + ') cố định ' + m[4] + ' năm ở mức ' + m[5] + ' và ' + m[6] + ' thả nổi ở mức ' + m[7] + ' (' + m[8] + '). Khoảng ' + m[9] + ' mỗi tháng. Khi phần cố định kết thúc, sẽ chuyển sang ' + m[10] + ' theo lãi suất hiện nay.';
      if (L === 'zh') return '在 ' + m[1] + ' 分拆：' + m[2] + '（' + m[3] + '）固定 ' + m[4] + ' 年，利率 ' + m[5] + '；' + m[6] + ' 浮动，利率 ' + m[7] + '（' + m[8] + '）。每月约 ' + m[9] + '。固定部分结束后，按今日利率转为 ' + m[10] + '。';
      return m[1] + ' के साथ स्प्लिट: ' + m[2] + ' (' + m[3] + ') ' + m[4] + ' साल के लिए ' + m[5] + ' पर फ़िक्स्ड और ' + m[6] + ' ' + m[7] + ' पर वेरिएबल (' + m[8] + ')। लगभग ' + m[9] + ' प्रति माह। फ़िक्स्ड हिस्सा खत्म होने पर आज की दरों पर ' + m[10] + ' हो जाता है।';
    }],
    ['over (\\d+) years on ' + M + '\\.', function (m) { return 'على مدى ' + arY(m[1]) + ' على ' + m[2] + '.'; }, 'trong $1 năm với khoản vay $2.', '按 $2 计，为期 $1 年。', '$2 पर $1 साल में।'],
    [PCT + ' of the loan or ' + M + ', whichever is greater', '$1 من القرض أو $2، أيهما أكبر', '$1 khoản vay hoặc $2, tùy số nào lớn hơn', '贷款额的 $1 或 $2，以较高者为准', 'लोन का $1 या $2, जो भी ज़्यादा हो'],
    ['(.+) \\((variable|fixed): you chose (variable|fixed)\\)', function (m, L) {
      var i = IDX[L] - 1, w = { variable: ['متغير', 'thả nổi', '浮动', 'वेरिएबल'], fixed: ['ثابت', 'cố định', '固定', 'फ़िक्स्ड'] };
      var a = w[m[2]][i], b = w[m[3]][i];
      return m[1] + { ar: ' (' + a + ': اخترت ' + b + ')', vi: ' (' + a + ': bạn chọn ' + b + ')', zh: '（' + a + '：您选择了' + b + '）', hi: ' (' + a + ': आपने ' + b + ' चुना)' }[L];
    }],
    ['(.+) \\(fixed for (\\d+) years?: you chose (\\d+)\\)', function (m, L) {
      return m[1] + { ar: ' (ثابت لمدة ' + arY(m[2]) + ': اخترت ' + arY(m[3]) + ')', vi: ' (cố định ' + m[2] + ' năm: bạn chọn ' + m[3] + ')', zh: '（固定 ' + m[2] + ' 年：您选择了 ' + m[3] + ' 年）', hi: ' (' + m[2] + ' साल फ़िक्स्ड: आपने ' + m[3] + ' चुना)' }[L];
    }],
    ['(\\d+) loans compared\\.', function (m) { return 'تمت مقارنة ' + arCount(m[1], 'قرض واحد', 'قرضين', 'قروض', 'قرضًا') + '.'; }, 'So sánh $1 khoản vay.', '比较了 $1 款贷款。', '$1 लोन की तुलना की गई।'],
    ['We emailed it to (.+)\\. It can take a minute; check your junk folder if it isn\'t there\\.', 'أرسلناه بالبريد الإلكتروني إلى $1. قد يستغرق دقيقة؛ تحقّق من مجلد البريد غير المرغوب فيه إن لم تجده.', 'Chúng tôi đã gửi mã đến $1. Có thể mất một phút; hãy kiểm tra thư mục thư rác nếu không thấy.', '我们已发送至 $1。可能需要一分钟；如果没有收到，请查看垃圾邮件文件夹。', 'हमने इसे $1 पर ईमेल किया है। इसमें एक मिनट लग सकता है; न मिले तो जंक फ़ोल्डर देखें।']
  ];

  // Legal notices: kept in English on purpose (see the top of this file)
  var KEEP = [/^Products from the lenders on our panel/, /credit representatives? of LJ Hooker Home Loans/i, /\(Credit Representative \d+\)/, /^No fee to you\. The lender pays us/,
    /^Call Aneis on .*AFCA/, /referred you and may receive a referral fee/, /^I have received the Credit Guide/, /^Why we ask:/, /^By continuing you consent/,
    /^Based on published rates only/, /^Comparison rates are based on/, /WARNING: This comparison rate/, /^Credit [Rr]epresentative /, /^Credit provided by /,
    /^Rates from .*(rate sheet|product schedule)/, /^Your answers and contact details go to$/, /Credit assistance by$/, /^Email me if rates move enough/];
  function isKeep(c) { for (var i = 0; i < KEEP.length; i++) if (KEEP[i].test(c)) return true; return false; }

  var MAP = { ar: {}, vi: {}, zh: {}, hi: {} };
  T.forEach(function (r) { for (var k in IDX) MAP[k][r[0]] = r[IDX[k]]; });
  var PAT = P.map(function (p) { return { re: new RegExp('^' + p[0] + '$'), v: p.slice(1) }; });
  var ASK = { ar: '(? = اسأل Aneis)', vi: '(? = hỏi Aneis)', zh: '（? = 请咨询 Aneis）', hi: '(? = Aneis से पूछें)' };

  function fill(tpl, m, L) {
    if (typeof tpl === 'function') return tpl(m, L);
    return tpl.replace(/\$(\d)/g, function (_, n) { return m[n] == null ? '' : m[n]; });
  }
  function core(c, L) {
    if (!/[A-Za-z]/.test(c) || isKeep(c)) return null;
    var d = MAP[L][c];
    if (d != null) return d;
    var pm = c.match(/^(✓ |\+ |…)(.+)$/);
    if (pm) { var r1 = core(pm[2], L); if (r1 != null) return pm[1] + r1; }
    var ask = c.match(/^(.+?) \(\? = ask Aneis\)$/);
    if (ask) { var r2 = core(ask[1], L); if (r2 != null) return r2 + ' ' + ASK[L]; }
    var mk = c.match(/^(.+?)( ·| ✓| ✗| \?)$/);
    if (mk) { var r3 = core(mk[1], L); if (r3 != null) return r3 + mk[2]; }
    for (var i = 0; i < PAT.length; i++) {
      var m = c.match(PAT[i].re), t = PAT[i].v[IDX[L] - 1] || PAT[i].v[0];
      if (m && t) { var pr = fill(t, m, L); if (pr != null) return pr; }
    }
    if (c.indexOf(' · ') > 0) {
      var any = false, parts = c.split(' · ').map(function (x) { var r = core(x, L); if (r != null) { any = true; return r; } return x; });
      if (any) return parts.join(' · ');
    }
    var k = c.indexOf(': ');
    if (k > 0) {
      var a = core(c.slice(0, k), L), b = c.slice(k + 2), bt = core(b, L);
      if (a != null && (bt != null || !/[A-Za-z]{3}/.test(b))) return a + (L === 'zh' ? '：' : ': ') + (bt != null ? bt : b);
    }
    return null;
  }
  function tr(s, L) {
    if (!L || L === 'en' || !s) return null;
    var core0 = s.trim();
    if (!core0) return null;
    var out = core(core0, L);
    if (out == null) return null;
    var lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0];
    return lead + out + trail;
  }

  // ---- applying it to the page ----
  var lang = 'en';
  var ATTRS = ['placeholder', 'aria-label', 'title'];
  var orig = new WeakMap(), shown = new WeakMap();   // text node -> English it came from / what we put there
  function skipped(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
      var t = e.tagName;
      // X-DC / TEMPLATE: the app's raw page template, read once by support.js. Never touch it, or the
      // translation would be baked into the app (and switching back to English would not work).
      if (t === 'X-DC' || t === 'TEMPLATE' || t === 'SCRIPT' || t === 'STYLE' || t === 'OPTION' || t === 'TEXTAREA' || t === 'NOSCRIPT' || e.hasAttribute('data-no-tr')) return true;
    }
    return false;
  }
  function markEnglish(el, on) {
    if (!el || el.nodeType !== 1) return;
    if (on && !el.hasAttribute('lang')) { el.setAttribute('lang', 'en'); el.setAttribute('data-tr-en', ''); }
    if (!on && el.hasAttribute('data-tr-en')) { el.removeAttribute('lang'); el.removeAttribute('data-tr-en'); }
  }
  function doText(n) {
    if (!n.parentElement || skipped(n.parentElement)) return;
    var cur = n.nodeValue;
    var en = shown.get(n) === cur ? orig.get(n) : cur;   // our own text: go back to its English
    orig.set(n, en);
    var out = tr(en, lang);
    var want = out == null ? en : out;
    if (lang !== 'en' && out == null && isKeep(en.trim())) markEnglish(n.parentElement, true); else markEnglish(n.parentElement, false);
    // Arabic pages read right to left: English left as is (lender and product names) keeps its own word order
    var pe = n.parentElement;
    if (lang === 'ar' && out == null && /^[^A-Za-z\u0600-\u06FF]*[A-Za-z]/.test(en)) pe.setAttribute('data-tr-ltr', ''); else if (pe.hasAttribute('data-tr-ltr')) pe.removeAttribute('data-tr-ltr');
    if (want !== cur) { shown.set(n, want); n.nodeValue = want; } else if (out != null) shown.set(n, want);
  }
  function doAttrs(el) {
    if (skipped(el)) return;
    if (!el.__trOrig) el.__trOrig = {};
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var cur = el.getAttribute(a), rec = el.__trOrig[a];
      var en = rec && rec.shown === cur ? rec.en : cur;
      var out = tr(en, lang), want = out == null ? en : out;
      el.__trOrig[a] = { en: en, shown: want };
      if (want !== cur) el.setAttribute(a, want);
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.matches && root.matches('[placeholder],[aria-label],[title]')) doAttrs(root);
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],[title]') : [];
    for (var i = 0; i < els.length; i++) doAttrs(els[i]);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) doText(t);
  }
  var busy = false;
  var obs = new MutationObserver(function (recs) {
    if (busy) return;
    busy = true;
    try {
      for (var i = 0; i < recs.length; i++) {
        var r = recs[i];
        if (r.type === 'characterData') doText(r.target);
        else if (r.type === 'attributes') doAttrs(r.target);
        else for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
      }
    } finally { obs.takeRecords(); busy = false; }
  });
  function applyDoc() {
    var de = document.documentElement;
    if (!document.getElementById('bwl-i18n-css') && document.head) {
      var st = document.createElement('style'); st.id = 'bwl-i18n-css';
      st.textContent = 'html[dir="rtl"] [data-tr-ltr]{unicode-bidi:plaintext;text-align:right}html[dir="rtl"] [data-tr-en]{direction:ltr;text-align:left}';
      document.head.appendChild(st);
    }
    de.setAttribute('lang', HTML_LANG[lang]);
    de.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (document.body) { busy = true; try { walk(document.body); } finally { obs.takeRecords(); busy = false; } }
  }
  function set(code) {
    if (CODES.indexOf(code) < 0) code = 'en';
    lang = code;
    try { localStorage.setItem('bwl_lang', code); } catch (e) {}
    applyDoc();
    try { window.dispatchEvent(new CustomEvent('bwl-lang', { detail: code })); } catch (e) {}
  }
  (function start() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    var saved = null;
    try { saved = localStorage.getItem('bwl_lang'); } catch (e) {}
    lang = CODES.indexOf(q) >= 0 ? q : CODES.indexOf(saved) >= 0 ? saved : 'en';
    if (CODES.indexOf(q) >= 0) { try { localStorage.setItem('bwl_lang', q); } catch (e) {} }
    obs.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    if (lang !== 'en') applyDoc();
    document.addEventListener('DOMContentLoaded', function () { if (lang !== 'en') applyDoc(); });
  })();

  window.BWL_I18N = {
    langs: CODES.map(function (c) { return { code: c, name: NAMES[c] }; }),
    get lang() { return lang; },
    englishName: function (c) { return ENGLISH_NAMES[c] || 'English'; },
    set: set,
    t: function (s, L) { var o = tr(s, L || lang); return o == null ? s : o; },
    // For checking: English text on screen that has no translation yet (legal notices excluded)
    missing: function () {
      var out = [];
      if (lang === 'en' || !document.body) return out;
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) {
        var v = n.nodeValue.trim(), el = n.parentElement;
        if (!v || !el || el.offsetParent === null || skipped(el) || shown.get(n) === n.nodeValue) continue;
        if (/[A-Za-z]{3,}/.test(v) && !isKeep(v)) out.push(v);
      }
      return out;
    }
  };
})();
