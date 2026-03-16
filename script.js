const fields = {
  receiverName: document.getElementById('receiverName'),
  receiverPhone: document.getElementById('receiverPhone'),
  receiverAddress: document.getElementById('receiverAddress'),
  senderName: document.getElementById('senderName'),
  senderPhone: document.getElementById('senderPhone'),
  senderAddress: document.getElementById('senderAddress')
};

const out = {
  timestamp: document.getElementById('timestamp'),
  waybillNo: document.getElementById('waybillNo'),
  routeLeft: document.getElementById('routeLeft'),
  routeRight: document.getElementById('routeRight'),
  privacyNo: document.getElementById('privacyNo'),
  receiverNameOut: document.getElementById('receiverNameOut'),
  receiverPhoneOut: document.getElementById('receiverPhoneOut'),
  receiverAddressOut: document.getElementById('receiverAddressOut'),
  senderNameOut: document.getElementById('senderNameOut'),
  senderPhoneOut: document.getElementById('senderPhoneOut'),
  senderAddressOut: document.getElementById('senderAddressOut'),
  sortCode: document.getElementById('sortCode'),
  miniNo: document.getElementById('miniNo'),
  mainBarcode: document.getElementById('mainBarcode'),
  miniBarcode: document.getElementById('miniBarcode'),
  qrCode: document.getElementById('qrCode')
};

const names = ['王伟', '李娜', '刘洋', '陈敏', '张磊', '赵静', '周超', '吴婷'];
const cities = ['南京市', '杭州市', '上海市', '合肥市', '苏州市', '宁波市'];
const districts = ['玄武区', '鼓楼区', '浦东新区', '滨江区', '义乌市', '雨花台区'];
const roads = ['中山路', '青年路', '福田路', '光华路', '建国路', '河西大道'];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomPhone() {
  return `1${Math.floor(Math.random() * 9 + 3)}${String(Math.floor(Math.random() * 1e9)).padStart(9, '0')}`;
}

function randomAddress() {
  return `江苏省${pick(cities)}${pick(districts)}${pick(roads)}${Math.floor(Math.random() * 300 + 1)}号`;
}

function randomWaybillNo() {
  return String(Math.floor(Math.random() * 9e11 + 1e11));
}

function maskName(name) {
  return name.length > 1 ? `${name[0]}**` : `${name}*`;
}

function maskPhone(phone) {
  return `${phone.slice(0, 3)}****${phone.slice(-4)}`;
}

function createBarcodeSvg(value, color, height = 60) {
  let x = 0;
  const bars = [];
  for (const ch of value) {
    const n = Number(ch);
    const w = (n % 3) + 1;
    bars.push(`<rect x="${x}" y="0" width="${w}" height="${height}" fill="${color}" />`);
    x += w + 1;
  }
  return `<svg viewBox="0 0 ${x} ${height}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">${bars.join('')}</svg>`;
}

function generateQr(seed) {
  out.qrCode.innerHTML = '';
  const hash = Array.from(seed).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  for (let i = 0; i < 144; i += 1) {
    const isBlack = (hash + i * 17 + (i % 11) * 3) % 5 < 2;
    if (isBlack) {
      const dot = document.createElement('span');
      out.qrCode.appendChild(dot);
    } else {
      out.qrCode.appendChild(document.createElement('i'));
    }
  }
}

function fillRandom() {
  fields.receiverName.value = pick(names);
  fields.receiverPhone.value = randomPhone();
  fields.receiverAddress.value = randomAddress();
  fields.senderName.value = pick(names);
  fields.senderPhone.value = randomPhone();
  fields.senderAddress.value = randomAddress();
}

function nowString() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function generateLabel() {
  const waybillNo = randomWaybillNo();
  out.timestamp.textContent = `${nowString()}  第1/500张`;
  out.waybillNo.textContent = waybillNo;
  out.routeLeft.textContent = `${pick(cities).slice(0, 2)}转`;
  out.routeRight.textContent = pick(['新华二村', '下沙园区', '上城站', '金城站']);
  out.privacyNo.textContent = `${Math.floor(Math.random() * 900000000 + 100000000)}转${waybillNo.slice(-4)}`;

  out.receiverNameOut.textContent = maskName(fields.receiverName.value || '收件人');
  out.receiverPhoneOut.textContent = maskPhone(fields.receiverPhone.value || randomPhone());
  out.receiverAddressOut.textContent = fields.receiverAddress.value || randomAddress();

  out.senderNameOut.textContent = maskName(fields.senderName.value || '寄件人');
  out.senderPhoneOut.textContent = maskPhone(fields.senderPhone.value || randomPhone());
  out.senderAddressOut.textContent = fields.senderAddress.value || randomAddress();

  out.sortCode.textContent = `T${Math.floor(Math.random() * 900 + 100)}`;
  out.miniNo.textContent = waybillNo;

  out.mainBarcode.innerHTML = createBarcodeSvg(waybillNo + waybillNo.slice(0, 6), '#ff0018');
  out.miniBarcode.innerHTML = createBarcodeSvg(waybillNo, '#ff0018', 40);
  generateQr(waybillNo + out.receiverAddressOut.textContent);
}

document.getElementById('randomBtn').addEventListener('click', fillRandom);
document.getElementById('generateBtn').addEventListener('click', generateLabel);
document.getElementById('printBtn').addEventListener('click', () => window.print());

fillRandom();
generateLabel();
