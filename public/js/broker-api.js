// 券商下單 API 的補充：先不要真的下單，以及依電腦系統選 API
{
const more = (id, ...sections) => LESSONS.find(l => l.id === id).text.push(...sections);
more('algo-paper', ['先假設每一筆都是真單', '不是每家券商的 API 都有模擬環境，有些透過 API 送出的都是真實委託。所以模擬階段不要接下單功能，先讓程式只印出「本來會下什麼單」。',
`DRY_RUN = True    # 模擬階段永遠保持 True

def order(side, shares, price):
    if DRY_RUN:
        print("模擬", side, shares, "股，價格", price)
        return
    raise RuntimeError("還沒有寫真實下單的部分")

order("買進", 10, 99.5)`]);
more('algo-live', ['申請前先看你的電腦能不能用', '最簡單的做法是只用程式算訊號，自己在券商 App 手動下單，任何電腦都可以。要讓程式下單時，先確認三件事：支援的作業系統、有沒有模擬環境、要申請哪些文件。例如富邦新一代 API 和永豐金 Shioaji 有 Mac 版本；群益的 API 文件要求 Windows 11 以上，而且沒有提供模擬環境。']);
Object.assign(FACTS, {
 mac_api: ['支援 Mac 的下單 API', '富邦新一代 API 與永豐金 Shioaji 都有 Apple 晶片和 Intel 的 Mac 版本。富邦的測試環境不需申請；正式下單都要有該券商的帳戶。', ['富邦 API 文件', 'https://www.fbs.com.tw/TradeAPI/en/docs/welcome/']],
 win_api: ['只支援 Windows 的下單 API', '以群益為例：需要 Windows 11 以上繁體中文版，文件未提供模擬環境，並提醒 API 委託都是真單。', ['群益 API 文件', 'https://www.capital.com.tw/apiforum/docs/preparations/']]
});
LINES.find(l => l.id === 'algo').facts.push('mac_api', 'win_api');
}
