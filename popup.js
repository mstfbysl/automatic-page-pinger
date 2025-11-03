document.addEventListener('DOMContentLoaded', () => {
  const newTitleInput = document.getElementById('new-title');
  const newUrlInput = document.getElementById('new-url');
  const newIntervalInput = document.getElementById('new-interval');
  const addUrlButton = document.getElementById('add-url');
  const urlListContainer = document.getElementById('url-list-container');

  // Helper function to get next run time
  const getNextRunTime = (interval) => {
    const now = new Date();
    const nextRun = new Date(now.getTime() + interval * 60000);
    return nextRun.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  // Update topic count
  const updateTopicCount = (count) => {
    const topicCountEl = document.getElementById('topic-count');
    if (topicCountEl) {
      topicCountEl.textContent = `${count} ${count === 1 ? 'page' : 'pages'}`;
    }
  };

  // Enter edit mode for a URL item
  const enterEditMode = (urlItem, urlData) => {
    urlItem.classList.add('editing');
    const nextRunTime = urlData.enabled ? getNextRunTime(urlData.interval) : 'Disabled';
    
    urlItem.innerHTML = `
      <div class="url-info-edit">
        <div class="edit-field">
          <label>Title</label>
          <input type="text" class="edit-title-input" value="${urlData.title}" placeholder="Page title" />
        </div>
        <div class="edit-field">
          <label>URL</label>
          <input type="text" class="edit-url-input" value="${urlData.url}" placeholder="https://example.com/page.html" />
        </div>
        <div class="edit-field">
          <label>Interval</label>
          <select class="edit-interval-select">
            <option value="1" ${urlData.interval === 1 ? 'selected' : ''}>1 Minute</option>
            <option value="5" ${urlData.interval === 5 ? 'selected' : ''}>5 Minutes</option>
            <option value="10" ${urlData.interval === 10 ? 'selected' : ''}>10 Minutes</option>
            <option value="15" ${urlData.interval === 15 ? 'selected' : ''}>15 Minutes</option>
            <option value="30" ${urlData.interval === 30 ? 'selected' : ''}>30 Minutes</option>
            <option value="60" ${urlData.interval === 60 ? 'selected' : ''}>60 Minutes</option>
          </select>
        </div>
      </div>
      <div class="url-actions-edit">
        <button class="save-btn" title="Save">
          <span>✅</span> Save
        </button>
        <button class="cancel-btn" title="Cancel">
          <span>❌</span> Cancel
        </button>
      </div>
    `;
    
    // Focus on title input
    setTimeout(() => {
      const titleInput = urlItem.querySelector('.edit-title-input');
      if (titleInput) {
        titleInput.focus();
        titleInput.select();
      }
      
      // Add Enter key handler to save
      const inputs = urlItem.querySelectorAll('.edit-title-input, .edit-url-input, .edit-interval-select');
      inputs.forEach(input => {
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            const saveBtn = urlItem.querySelector('.save-btn');
            if (saveBtn) {
              saveBtn.click();
            }
          }
          if (e.key === 'Escape') {
            e.preventDefault();
            const cancelBtn = urlItem.querySelector('.cancel-btn');
            if (cancelBtn) {
              cancelBtn.click();
            }
          }
        });
      });
    }, 10);
  };

  // Exit edit mode (helper function, though we'll use renderUrls)
  const exitEditMode = (urlItem) => {
    urlItem.classList.remove('editing');
  };

  // Load URLs from storage and render them
  const renderUrls = () => {
    chrome.storage.local.get({ urls: [] }, (data) => {
      urlListContainer.innerHTML = '';
      updateTopicCount(data.urls.length);
      
      if (data.urls.length === 0) {
        urlListContainer.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon">📄</div>
            <p class="empty-message">No pages added yet</p>
            <p class="empty-hint">Add a page above to start automatic pinging</p>
          </div>
        `;
        return;
      }

      data.urls.forEach((urlData) => {
        const urlItem = document.createElement('div');
        urlItem.className = 'url-item';
        urlItem.dataset.url = urlData.url;
        const nextRunTime = urlData.enabled ? getNextRunTime(urlData.interval) : 'Disabled';
        urlItem.innerHTML = `
          <div class="url-info">
            <span class="url-title">${urlData.title}</span>
            <span class="url-url">${urlData.url}</span>
            <span class="interval-text">
              <span class="interval-badge">${urlData.interval} min</span>
              ${urlData.enabled ? `<span class="next-run">Next: ${nextRunTime}</span>` : '<span class="disabled-badge">Disabled</span>'}
            </span>
          </div>
          <div class="url-actions">
            <label class="switch" title="${urlData.enabled ? 'Disable' : 'Enable'}">
              <input type="checkbox" class="toggle-switch" data-url="${urlData.url}" ${urlData.enabled ? 'checked' : ''}>
              <span class="slider round"></span>
            </label>
            <button class="edit-btn" data-url="${urlData.url}" data-title="${urlData.title}" data-interval="${urlData.interval}" title="Edit">
              <span>✏️</span>
            </button>
            <button class="trigger-btn" data-url="${urlData.url}" title="Trigger now">
              <span>▶️</span>
            </button>
            <button class="delete-btn" data-url="${urlData.url}" title="Delete">
              <span>🗑️</span>
            </button>
          </div>
        `;
        urlListContainer.appendChild(urlItem);
      });
    });
  };

  // Add a new URL
  addUrlButton.addEventListener('click', () => {
    const title = newTitleInput.value.trim();
    const url = newUrlInput.value.trim();
    const interval = parseInt(newIntervalInput.value);

    if (!title || !url || !interval) {
      alert('Please fill in all fields.');
      return;
    }

    chrome.storage.local.get({ urls: [] }, (data) => {
      const urls = data.urls;
      if (urls.some(u => u.url === url)) {
        alert('This page has already been added.');
        return;
      }
      urls.push({ title, url, interval, enabled: true });
      chrome.storage.local.set({ urls }, () => {
        newTitleInput.value = '';
        newUrlInput.value = '';
        renderUrls();
        chrome.runtime.sendMessage({ type: 'schedule-alarms' });
      });
    });
  });

  // Handle URL deletion, toggling, editing, and triggering
  urlListContainer.addEventListener('click', (e) => {
    const target = e.target;
    let url = target.dataset.url;
    // Handle clicks on child elements (like spans inside buttons)
    if (!url && target.closest('[data-url]')) {
      url = target.closest('[data-url]').dataset.url;
    }

    if (target.classList.contains('delete-btn') || target.closest('.delete-btn')) {
      const deleteBtn = target.classList.contains('delete-btn') ? target : target.closest('.delete-btn');
      const deleteUrl = deleteBtn.dataset.url;
      chrome.storage.local.get({ urls: [] }, (data) => {
        const filteredUrls = data.urls.filter(u => u.url !== deleteUrl);
        chrome.storage.local.set({ urls: filteredUrls }, () => {
          renderUrls();
          chrome.runtime.sendMessage({ type: 'schedule-alarms' });
        });
      });
    }

    if (target.classList.contains('edit-btn') || target.closest('.edit-btn')) {
      const editBtn = target.classList.contains('edit-btn') ? target : target.closest('.edit-btn');
      const editUrl = editBtn.dataset.url;
      
      // Find the url-item containing this edit button
      const urlItem = editBtn.closest('.url-item');
      if (!urlItem || urlItem.classList.contains('editing')) return;
      
      // Cancel any other items in edit mode
      const currentlyEditing = urlListContainer.querySelector('.url-item.editing');
      if (currentlyEditing && currentlyEditing !== urlItem) {
        exitEditMode(currentlyEditing);
        renderUrls();
        // Wait for re-render before entering new edit mode
        setTimeout(() => {
          chrome.storage.local.get({ urls: [] }, (data) => {
            const urlData = data.urls.find(u => u.url === editUrl);
            if (!urlData) return;
            
            const newUrlItem = urlListContainer.querySelector(`.url-item[data-url="${editUrl}"]`);
            if (newUrlItem) {
              enterEditMode(newUrlItem, urlData);
            }
          });
        }, 50);
        return;
      }
      
      // Get the current URL data from storage
      chrome.storage.local.get({ urls: [] }, (data) => {
        const urlData = data.urls.find(u => u.url === editUrl);
        if (!urlData) return;
        
        // Enter edit mode
        enterEditMode(urlItem, urlData);
      });
    }

    // Handle save button
    if (target.classList.contains('save-btn') || target.closest('.save-btn')) {
      const saveBtn = target.classList.contains('save-btn') ? target : target.closest('.save-btn');
      const urlItem = saveBtn.closest('.url-item');
      const editUrl = urlItem.dataset.url;
      
      const titleInput = urlItem.querySelector('.edit-title-input');
      const urlInput = urlItem.querySelector('.edit-url-input');
      const intervalInput = urlItem.querySelector('.edit-interval-select');
      
      const newTitle = titleInput.value.trim();
      const newUrl = urlInput.value.trim();
      const newInterval = parseInt(intervalInput.value);
      
      if (!newTitle || !newUrl || !newInterval || isNaN(newInterval) || newInterval <= 0) {
        alert('Please fill in all fields with valid values.');
        return;
      }
      
      // Check if URL already exists (excluding current item)
      chrome.storage.local.get({ urls: [] }, (data) => {
        if (newUrl !== editUrl && data.urls.some(u => u.url === newUrl)) {
          alert('This URL has already been added.');
          return;
        }
        
        const updatedUrls = data.urls.map(u => {
          if (u.url === editUrl) {
            u.title = newTitle;
            u.url = newUrl;
            u.interval = newInterval;
          }
          return u;
        });
        chrome.storage.local.set({ urls: updatedUrls }, () => {
          renderUrls();
          chrome.runtime.sendMessage({ type: 'schedule-alarms' });
        });
      });
    }

    // Handle cancel button
    if (target.classList.contains('cancel-btn') || target.closest('.cancel-btn')) {
      const cancelBtn = target.classList.contains('cancel-btn') ? target : target.closest('.cancel-btn');
      const urlItem = cancelBtn.closest('.url-item');
      exitEditMode(urlItem);
      renderUrls();
    }

    if (target.classList.contains('trigger-btn') || target.closest('.trigger-btn')) {
      const triggerBtn = target.classList.contains('trigger-btn') ? target : target.closest('.trigger-btn');
      const urlToTrigger = triggerBtn.dataset.url;
      // Simply open the URL to trigger it
      chrome.tabs.create({ url: urlToTrigger, active: false }, () => {
        // Close the tab after a short delay
        setTimeout(() => {
          chrome.tabs.query({ url: urlToTrigger }, (tabs) => {
            if (tabs.length > 0) {
              chrome.tabs.remove(tabs[0].id);
            }
          });
        }, 1000);
      });
    }

    if (target.classList.contains('toggle-switch')) {
      chrome.storage.local.get({ urls: [] }, (data) => {
        const updatedUrls = data.urls.map(u => {
          if (u.url === url) {
            u.enabled = target.checked;
          }
          return u;
        });
        chrome.storage.local.set({ urls: updatedUrls }, () => {
          renderUrls();
          chrome.runtime.sendMessage({ type: 'schedule-alarms' });
        });
      });
    }
  });

  renderUrls();
});
