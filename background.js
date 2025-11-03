chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'schedule-alarms') {
    scheduleAlarms();
  }
});

const scheduleAlarms = () => {
  chrome.alarms.clearAll(() => {
    chrome.storage.local.get({ urls: [] }, (data) => {
      data.urls.forEach((urlData) => {
        if (urlData.enabled) {
          chrome.alarms.create(urlData.url, {
            delayInMinutes: 0.1,
            periodInMinutes: urlData.interval,
          });
        }
      });
    });
  });
};

chrome.alarms.onAlarm.addListener((alarm) => {
  const url = alarm.name;
  
  chrome.tabs.create({ url: url, active: false }, (tab) => {
    console.log(`Successfully opened ${url} in tab ${tab.id}`);
    
    setTimeout(() => {
      chrome.tabs.remove(tab.id, () => {
        console.log(`Closed tab ${tab.id} for ${url}`);
      });
    }, 3000);
  });
});

chrome.runtime.onStartup.addListener(() => {
  scheduleAlarms();
});

chrome.runtime.onInstalled.addListener(() => {
  scheduleAlarms();
});
