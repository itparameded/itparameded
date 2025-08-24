//file:  src/payment.js
const express = require('express');
const app = express();
const QRCode = require('qrcode');
const generatePayload = require('promptpay-qr');
const _ = require('lodash');             // ✅ แก้ชื่อ
const cors = require('cors');
const bodyParser = require('body-parser'); // ✅ require body-parser

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const server = app.listen(3000, () => {
    console.log("Server running on port 3000");
});

app.post('/generateQR', (req, res) => {
    const amount = parseFloat(_.get(req, ["body", "amount"], 0)); // ✅ ใช้ amount ให้ตรงกัน
    const mobileNumber = "0823793101";
    const payload = generatePayload(mobileNumber, { amount });
    const option = {
        color: { dark: '#000', light: '#fff' }
    };

    QRCode.toDataURL(payload, option, (err, url) => {
        if (err) {
            console.log('generate fail');
            return res.status(400).json({
                RespCode: 400,
                RespMessage: 'bad : ' + err
            });
        } else {
            return res.status(200).json({   // ✅ success = 200
                RespCode: 200,
                RespMessage: 'good',
                Result: url
            });
        }
    });
});
