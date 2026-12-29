const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const data = fs.readFileSync('/input/' + name);
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  const isUpper = b >= 65 && b <= 90;
  const isLower = b >= 97 && b <= 122;
  if (isUpper || isLower) data[i] = b ^ 32;
}
const outName = name.replace(/\.in$/, '.out');
fs.writeFileSync('/output/' + outName, data);
