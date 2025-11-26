const text = "Veena Vinayan";

const hexBuffer= Buffer.from(text,'utf8');

console.log("Buffer Hex ::",hexBuffer);

const hexData = hexBuffer.toString('hex');

console.log("Hex Data ::",hexData);

const base64Data = hexBuffer.toString('base64');

console.log("Base64 ::",base64Data);

console.log('Original Data ::', Buffer.from(hexData,'hex').toString('utf8'));