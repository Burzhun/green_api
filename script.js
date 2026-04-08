const BASE_URL = 'https://1105.api.green-api.com';

function getCredentials() {
  return {
    idInstance: document.getElementById('idInstance').value.trim(),
    apiToken: document.getElementById('apiTokenInstance').value.trim(),
  };
}

function showResponse(data) {
  const box = document.getElementById('responseBox');
  box.classList.remove('loading', 'error');
  box.textContent = JSON.stringify(data, null, 2);
}

function showError(msg) {
  const box = document.getElementById('responseBox');
  box.classList.add('error');
  box.textContent = 'Ошибка: ' + msg;
}

function showLoading() {
  const box = document.getElementById('responseBox');
  box.classList.add('loading');
  box.classList.remove('error');
  box.textContent = 'Loading...';
}

async function apiFetch(path, options = {}) {
  const { idInstance, apiToken } = getCredentials();
  if (!idInstance) {
    showError('Введите idInstance');
    return;
  }
  if (!apiToken) {
    showError('Введите ApiTokenInstance');
    return;
  }
  showLoading();
  try {
    const url = `${BASE_URL}/waInstance${idInstance}/${path}/${apiToken}`;
    const res = await fetch(url, options);
    const data = await res.json();
    showResponse(data);
  } catch (e) {
    showError(e.message);
  }
}

function getSettings() {
  apiFetch('getSettings');
}

function getStateInstance() {
  apiFetch('getStateInstance');
}

function sendMessage() {
  const phone = document.getElementById('phoneNumber').value.replace(/\D/g, '');
  const message = document.getElementById('messageText').value.trim();
  if (!phone) {
    showError('Введите номер телефона');
    return;
  }
  if (!message) {
    showError('Введите сообщение');
    return;
  }
  apiFetch('sendMessage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chatId: `${phone}@c.us`, message }),
  });
}

function sendFileByUrl() {
  const phone = document.getElementById('phoneNumberFile').value.replace(/\D/g, '');
  const url = document.getElementById('fileUrl').value.trim();
  if (!phone) {
    showError('Введите номер телефона');
    return;
  }
  if (!url) {
    showError('Введите адрес файла');
    return;
  }
  const fileName = url.split('/').pop() || 'file';
  apiFetch('sendFileByUrl', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chatId: `${phone}@c.us`, urlFile: url, fileName }),
  });
}
