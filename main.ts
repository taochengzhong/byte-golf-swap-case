const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const data = fs.readFileSync('/input/' + name);
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) data[i] = b ^ 32;
}
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), data);
