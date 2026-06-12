const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const required = ['package.json', 'index.html', 'vite.config.js', 'src/main.jsx', 'src/styles.css'];
const missing = required.filter((file) => !fs.existsSync(path.join(root, file)));

if (missing.length) {
  console.error(`Missing required files: ${missing.join(', ')}`);
  process.exit(1);
}

const source = fs.readFileSync(path.join(root, 'src/main.jsx'), 'utf8');
const sections = ['个人介绍', '技能展示', '项目经历', '联系方式'];
const absentSections = sections.filter((section) => !source.includes(section));

if (absentSections.length) {
  console.error(`Missing required page sections: ${absentSections.join(', ')}`);
  process.exit(1);
}

const loginMarkers = ['Demo Login', '退出登录', 'localStorage', 'INACTIVITY_TIMEOUT_MS', 'mousemove', 'keydown', 'touchstart', 'LOGIN_SUCCESS_REDIRECT_URL', 'https://acrobat-forum-male-citations.trycloudflare.com'];
const absentLoginMarkers = loginMarkers.filter((marker) => !source.includes(marker));

if (absentLoginMarkers.length) {
  console.error(`Missing demo login gate markers: ${absentLoginMarkers.join(', ')}`);
  process.exit(1);
}

const forbiddenPatterns = [
  /access[-_ ]?key/i,
  /access[-_ ]?secret/i,
  /aliyun\s+ecs/i
];
const hit = forbiddenPatterns.find((pattern) => pattern.test(source));
if (hit) {
  console.error(`Source contains forbidden sensitive/deployment pattern: ${hit}`);
  process.exit(1);
}

console.log('Static check passed: required files and homepage sections are present.');
