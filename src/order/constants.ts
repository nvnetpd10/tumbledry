import dateFormatter from "@saleor/utils/dateFormatter";

export default function QrTagHTML(selectedRow, clientName: string, clientCode: string, qrImages: string[]) {
    return `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter">
    <title>Order Card Design</title>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            max-width: 286px;
            margin: auto;
            margin-top: 1rem;
            margin-bottom: 1rem;
            background: #fff;
            border: 1px solid #000;
            border-radius: 25px;
            overflow: ;
        }

        .main-header {
            display: flex;
            justify-content: space-between;
            text-align: center;
            font-size: 15px
        }

        .header p {
            margin: 15px 5px;
            font-size: 16px;
            color: #555;
        }

        .card {
            margin: 20px;
            border: 1px solid #000;
            border-radius: 10px;
            padding: 10px;
            text-align: center;
            position: relative;
        }


        .card .title {
            font-weight: bold;
            font-size: 24px;
        }

        .card .subtitle {
            font-size: 10px;
            margin-bottom: 10px;
            font-weight: 500;
        }

        .card h4 {
            margin: 2px;
        }

        .card img {
            width: 80px;
            height: 80px;
            margin: 10px 0;
        }

        .card .details {
            font-size: 11px;
            margin: 5px;
            color: #666;
            font-weight: 400;

        }

        .dashed-line {
            border-top: 2px dashed #000;
            margin: 10px 0;
        }

        .print-button {
            padding: 10px 100px;
            border-radius: 8px;
            font-size: 14px;
            background-color: #A8C820;
            color: #fff;
            border: none;
            line-height: 24px;

        }
    </style>
</head>

<body>

    <div class="main-header">
        <h2>TOTAL ORDER: 1</h2>
    </div>
    
    <div class="header">
        <p>ORDER NUMBER: ${selectedRow?.number}</p>
        <p>DUE DATE: ${dateFormatter(selectedRow?.deliveryDate)}</p>
    </div>

    ${selectedRow?.lines?.map((item, index) => (
        `<div class="card">
        <div class="title">Tumbledry</div>
        <div class="subtitle">${clientName} | ${clientCode}</div>
        <div class="dashed-line"></div>
        <h4>${selectedRow?.number}</h4>
        <h4>${selectedRow?.user?.firstName} ${selectedRow?.user?.lastName}</h4>
        <img src="${qrImages[index]}" alt="QR Code">
        <p style="font-size: 10px;padding-bottom:20px; font-weight: 800; line-height: 1px">T12454 - ${index + 1}/${selectedRow?.lines?.length}</p>
        <div style="margin:-10px;border: 2px solid #000"></div>
        <p style="font-size:14px; margin-bottom: 8px">${dateFormatter(selectedRow?.created)} - ${dateFormatter(selectedRow?.deliveryDate)}</p>
        <p style="font-size: 12px;line-height:12px;font-weight: 500;margin: 8px;">${selectedRow?.service?.name}/Fold/${item?.productName}</p>
        <p class="details">Lacoste/Black</p>
        <p class="details">Coffee Stain, Button Repair</p>
    </div>`
    ))}

</body>

</html>
`}