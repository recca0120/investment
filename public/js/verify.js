// 查核後的更正：優先改用官方來源。最後載入，覆寫前面的同名項目。
Object.assign(FACTS, {
 fail: ['違約交割', '違約金最高為成交金額的 7%（當沖以價差計算）。2027 年 4 月 1 日起，違約紀錄追蹤由 1 年延長為 5 年；第一次違約後恢復交易，須預收全額款券 10 個營業日，再犯為 30 個。', ['工商時報', 'https://www.ctee.com.tw/news/20261013702109-430201']],
 nhi: ['健保補充保費', '單次股利達 2 萬元，扣 2.11%，單次超過 1,000 萬元的部分免扣。改成年度累計的方案已在 2025 年 11 月宣布暫緩，之後可能再變。', ['健保署手冊', 'https://www.nhi.gov.tw/ch/dl-80533-c20642489ad44b04b635c3628493aeb2-1.pdf']],
 deposit: ['存款保險', '每人在同一家銀行，本金加利息最高保障 300 萬元，外幣合併計算。基金、股票、ETF、債券都不保障。', ['中央存款保險公司', 'https://www.cdic.gov.tw/main_deposit/faq.aspx?uid=59&pid=59']],
 scam: ['查證業者', '到金管會的「防範非法證券期貨業宣導專區」查合法名單。合法業者不收現金，也不會要你匯到個人帳戶。可撥 165。', ['新住民全球新聞網', 'https://news.immigration.gov.tw/NewsSection/Detail/492d0084-b879-4d69-9db7-a377307542d8?lang=TW']],
 card: ['信用卡循環利率', '法定上限為年利率 15%。', ['ETtoday 引述銀行法', 'https://finance.ettoday.net/news/1887132']],
 oversea: ['海外所得申報', '全戶一年未達 100 萬元不計入；達 100 萬元全部計入基本所得額。超過 750 萬元的部分乘以 20%，和一般所得稅比較後繳較高者。', ['臺北國稅局', 'https://www.ntbt.gov.tw/multiplehtml/d8a7d1c8487443ce94ff0fc798d176c0']],
 etftax: ['ETF 證交稅', '賣出時收 0.1%。', L.law],
 gain: ['賣股票的價差', '證券交易所得停止課徵所得稅，虧損也不能拿來抵稅。', ['所得稅法', 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340003']],
 source: ['ETF 配息的稅', '股利和利息要課所得稅，單次達 2 萬元扣 2.11% 補充保費；國內證券價差與收益平準金不用繳所得稅；海外來源計入海外所得。', ['信傳媒引述中區國稅局', 'https://www.cmmedia.com.tw/home/articles/46756']],
 ter: ['0050 費用', '依基金規模分級：經理費 0.15% 到 0.05%，保管費 0.03% 到 0.025%，規模越大費率越低。加上其他支出，媒體估計 2026 年總費用率約 0.18%。', ['元大投信', 'https://www.yuantafunds.com/active/ETF0050/index.html']],
 tw50: ['臺灣 50 指數規則', '依總市值取前 50 大上市公司，每年 3、6、9、12 月審核。', ['證交所指數規則', 'https://www.twse.com.tw/downloads/zh/products/indices/IndexS31.pdf']],
 split: ['0050 分割', '2025 年 6 月 1 股分為 4 股，分割前收盤 188.65 元，6 月 18 日恢復交易。', ['數位時代', 'https://www.bnext.com.tw/article/82332/0050-etf-split']],
 ustax: ['美股股息預扣稅', '非美國人的美國股息一般預扣 30%。降低台灣投資人稅率的美國法案，到 2026 年 12 月 18 日仍未通過。', ['美國國稅局', 'https://irs.gov/instructions/iw8ben']],
 usgain: ['美股價差', '非美國居民一年內在美國停留達 183 天，美國來源的資本利得才課 30%；一般在台投資人通常不課。', ['美國國稅局', 'https://www.irs.gov/node/1801']],
 us646: ['台股掛牌的標普 500 ETF', '以元大 S&P 500（00646）為例，經理費加保管費約 0.51%，高於 VOO 的 0.03%。', ['費用整理', 'https://larrychen.com.tw/00646-etf/']],
 report: ['財報期限', '月營收在次月 10 日前，第一到第三季在季末後 45 天內，年度財報在 3 個月內。2025 年度的財報，資本額 100 億元以上和金融保險業提前到 2026 年 3 月 16 日。', ['聯合新聞網', 'https://udn.com/news/story/7239/9357736']],
 sim: ['API 測試與模擬模式', '以永豐金 Shioaji 為例，要在模擬模式完成登入和下單測試，審核通過才能正式下單。', ['Shioaji 官方文件', 'https://sinotrade.github.io/zh/tutor/prepare/terms/']]
});
{
 const add = (id, ...k) => { const l = LINES.find(l => l.id === id); l.facts = [...l.facts, ...k]; };
 add('etf', 'tw50', 'split'); add('tw', 'gain'); add('us', 'usgain', 'us646');
}
