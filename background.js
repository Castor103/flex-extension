chrome.runtime.onInstalled.addListener(() => {
  console.log('Flex 근무 계산 확장, Installed!')
  calculateStart()
})

chrome.runtime.onStartup.addListener(() => {
  console.log('Flex 근무 계산 확장, Chrome restarted, reinitializing background!')
  calculateStart()
});

function calculateStart() {
  checkTabInfo()
  setInterval(checkTabInfo, 2 * 1000) // 1s = 1 * 1000 ms
}

function checkTabInfo() {
  const targetUrl = 'https://flex.team/time-tracking/my-work-record'
  chrome.tabs.query({}, (tabs) => {
    // 쿼리(?date= 등)는 허용하고 구성원 근무(/my-work-record/members) 같은 하위 경로는 제외
    const matchingTabs = tabs.filter((tab) => {
      if (!tab.url) return false

      const url = new URL(tab.url)

      return url.origin + url.pathname === targetUrl
    })
    if (matchingTabs.length > 0) {
      matchingTabs.forEach((tab) => {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js'],
        })
      })
    } 
  })
}
