// const crypto = require('node:crypto');

// const algorithm='aes-256-cbc';
// const key = crypto.randomBytes(32);
// const iv = crypto.randomBytes(16);

// function encrypt(text){
//      const cipher = crypto.createCipheriv(algorithm,key,iv);
//      const encrypted = cipher.update(text,'utf8');
//      encrypted+=cipher.final('hex');
//      return encrypted;
// }

// function decrypt(encryptedText){
//      const decipher = crypto.createDecipheriv(algorithm,key,iv);
//      const decrypted = decipher.update(encryptedText,'hex','utf8');
//      decrypted+=decipher.final('utf8');
//      return decrypted;
// }

// module.exports ={ encrypt , decrypt };

const crypto = require('crypto');
const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const encrypt =(text) =>{
     const cipher = crypto.createCipheriv(algorithm,key,iv);
     const encrypted = cipher.update(text,'utf8');
     encrypted+=cipher.final('hex');
     return encrypted;
}

const decrypt = (encryptedText) =>{
     const deciper = crypto.createDecipheriv(algorithm,key,iv);
     const decrypted = deciper.update(encryptedText,'hex','utf8');
     decrypted+=cipher.final('utf8');
     return decrypted;
}

module.exports = { encrypt, decrypt };
