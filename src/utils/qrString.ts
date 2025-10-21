import { generateQrs } from "@saleor/misc";
import namer from "color-namer";
import { parseJson } from "@saleor/misc";
import moment from "moment";

interface Order {
  number?: string;
  deliveryDate?: string;
  created?: string;
  user?: { firstName?: string; lastName?: string };
  service?: { name?: string };
  totalGarments?: number;
  lines: Array<{
    productName?: string;
    subQuantity?: number;
    statusDisplay?: string;
    status?: string;
    quantity?: number;
    deliveryDate?: string;
    created?: string;
    totalPrice?: { gross?: { amount?: number; currency?: string } };
  }>;
}

export async function generateQrTagString(
  orders: Order[],
  clientName: string,
  clientCode: string,
  dateFormatter: (date?: string) => string
): Promise<string> {
  const cardSections = await Promise.all(
    orders.map(async order => {
      const headerHTML = `
        <div class="header">
          <p>ORDER NUMBER: ${order?.number || "N/A"}</p>
          <p>DUE DATE: ${dateFormatter(order?.deliveryDate)}</p>
        </div>
      `;

      // Flatten lines within this order
      const garments = order.lines.flatMap((item, lineIdx) => {
        const quantity = item.subQuantity || item.quantity || 1;

        return Array.from({ length: quantity }).map((_, i) => ({
          item,
          lineIdx,
          garmentNumber: i + 1 // local index per order
        }));
      });

      const garmentCards = await Promise.all(
        garments.map(async ({ item, lineIdx }, idx) => {
          const garmentNumber = idx + 1;

          const totalGarments = order.lines.reduce(
            (acc, line) => acc + (line.subQuantity || line.quantity || 1),
            0
          );

          const qrBase64 = await generateQrs(
            order?.number,
            totalGarments,
            garmentNumber
          );

          return `
            <div class="card">
              <div class="title">Tumbledry</div>
              <div class="subtitle">${clientName} | ${clientCode}</div>
              <div class="dashed-line"></div>
              <h4>${order?.user?.firstName || ""} ${order?.user?.lastName ||
            ""}</h4>
              <img src="${qrBase64}" alt="QR Code">
              <p style="font-size: 10px;padding-bottom:20px; font-weight: 800; line-height: 1px">
                ${order?.number} - ${garmentNumber}/${totalGarments}
              </p>
              <div style="margin:-10px;"></div>
              <p style="font-size:14px; margin-bottom: 8px">
                ${dateFormatter(
                  order?.created || item?.created
                )} - ${dateFormatter(item?.deliveryDate || order?.deliveryDate)}
              </p>
              <p style="font-size: 12px;line-height:12px;font-weight: 500;margin: 8px;">
                ${order?.service?.name || "Service"}/Fold/${item?.productName}
              </p>
            </div>
          `;
        })
      );

      return headerHTML + garmentCards.join("");
    })
  );

  return `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter" />
    <title>Order Card Design</title>
    <style>
      .qr-ticket-body {
        font-family: 'Inter', sans-serif;
        max-width: 286px;
        margin: auto;
        margin-top: 1rem;
        margin-bottom: 1rem;
        background: #fff;
        border-radius: 25px;
      }
      .main-header {
        display: flex;
        justify-content: space-between;
        text-align: center;
        font-size: 15px;
      }
      .header p {
        margin: 15px 5px;
        font-size: 16px;
        color: #555;
      }
      .card {
        margin: 20px;
        border-radius: 10px;
        padding: 10px;
        text-align: center;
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
    <div class="qr-ticket-body">
      <div class="main-header">
          <h2>TOTAL ORDERS: ${orders.length}</h2>
      </div>
      ${cardSections.join("")}
    </div>
  </body>
  </html>`;
}

interface Order {
  number?: string;
  deliveryDate?: string;
  created?: string;
  user?: { firstName?: string; lastName?: string };
  service?: { name?: string };
}

interface OrderLine {
  productName?: string;
  statusDisplay?: string;
  status?: string;
  quantity?: number;
  deliveryDate?: string;
  created?: string;
  totalPrice?: { gross?: { amount?: number; currency?: string } };
}

export async function generateQrTagStringLite(
  order: Order,
  lines: OrderLine[],
  clientName: string,
  clientCode: string,
  isLineOnly: boolean
): Promise<string> {
  const garments = lines.flatMap((item, lineIdx) => {
    const quantity = item.quantity || 1;
    return Array.from({ length: quantity }).map(() => ({
      item,
      lineIdx
    }));
  });
  const totalGarments = garments.length;
  const getColorName = (hex: string): string => {
    try {
      const result = namer(hex);
      return result.ntc[0].name;
    } catch (e) {
      return hex;
    }
  };
  const garmentCards = await Promise.all(
    garments.map(async ({ item, lineIdx }, idx) => {
      const garmentNumber = idx + 1;
      const qrBase64 = await generateQrs(
        order?.number,
        totalGarments,
        garmentNumber
      );
      const extraDataMap = (item.extraData || []).reduce<
        Record<string, string>
      >((acc, cur) => {
        acc[cur.key] = cur.value;
        return acc;
      }, {});

      const brandArray = (() => {
        try {
          return JSON.parse(extraDataMap["brand"] || "[]");
        } catch {
          return [];
        }
      })();

      const colorArray = (() => {
        try {
          return JSON.parse(extraDataMap["color"] || "[]");
        } catch {
          return [];
        }
      })();

      const brand = brandArray[0] || "";
      const colorHex = colorArray[0] || "";
      const color = colorHex ? getColorName(colorHex) : "";
      const defectDescription = extraDataMap["defect_description"] || "";
      const brandColorText = [brand, color].filter(Boolean).join(" / ");
      // const addOn = item.extraData?.[0]?.orderLine?.addOns?.[0];
      // const variantName = addOn?.childLine?.variantName?.trim() || "";
      const variantNameList =
        item.addOns
          ?.map(addon => addon?.childLine?.variantName?.trim())
          .filter(Boolean) || [];

      const truncate = (str: string, max = 15) =>
        str.length > max ? str.slice(0, max - 3) + "..." : str;

      const variantNameJoined = variantNameList.join(", ");
      const rawText = variantNameJoined ? ` / ${variantNameJoined}` : "";
      const variantNameText =
        rawText.length > 15
          ? ` / ${variantNameJoined.slice(0, 12)}...`
          : rawText;

      const firstName = truncate(order?.user?.firstName || "");
      const lastName = truncate(order?.user?.lastName || "");
      return `
      <div class="card">
        <div class="subtitle">${clientName} | ${clientCode}</div>
        <h4>${order?.number ||
          "N/A"} - <span class="counts"> ${garmentNumber}/${totalGarments}</span></h4>
        <h4 class="customer-name">${firstName} ${lastName}</h4>
        <img src="${qrBase64}" alt="QR Code">
        <p class="date-text">
    ${
      moment(order?.created || item?.created).isValid()
        ? moment(order?.created || item?.created).format("DD MMM YY")
        : "Invalid Date"
    }
    <span class="secondDate">
      / ${
        moment(item?.deliveryDate || order?.deliveryDate).isValid()
          ? moment(item?.deliveryDate || order?.deliveryDate).format(
              "DD MMM YY"
            )
          : "Invalid Date"
      }
    </span>

        </p>
        <p class="service-line" >
      ${order?.service?.serviceCode || "Service"}${variantNameText}
        </p>
        <p class="details">
      <span  class="product-name" >${item?.productName}</span>${
        brandColorText ? " / " + brandColorText : ""
      }
        </p>
        <p class="details">${defectDescription}</p>
        ${idx !== totalGarments - 1 ? '<div class="dashed-line"></div>' : ""}

      </div>
      
    `;
    })
  );

  return `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter" />
    <title>Order Card Design</title>
    <style>
  .qr-ticket-body {
    font-family: 'Inter', sans-serif;
    max-width: 286px;
    margin: auto;
    margin-top: 1rem;
    margin-bottom: 1rem;
    background: #fff;
    border-radius: 25px;
  }
  .main-header {
    display: flex;
    justify-content: space-between;
    text-align: center;
    font-size: 15px;
  }
  .header p {
    margin: 15px 5px;
    font-size: 16px;
    color: #555;
  }
  .card {
    border-radius: 10px;
    text-align: center;
  }
  .card .title {
    font-weight: bold;
    font-size: 24px;
  }
  .card .subtitle {
    font-size: 14px;
    margin-bottom: 8px;
    font-weight: 500;
  }
  .card h4 {
    font-size: 14px;
    font-weight: 800;
    margin: 2px;
  }
  .card h4 span {
    font-size: 10px;
    font-weight: normal;
  }
  .card img {
    width: 80px;
    height: 80px;
    margin: 7px 0;
  }
  .card .details {
    font-size: 11px;
    margin: 5px;
    color: #000000;
    font-weight: 400;
  }

  /* Scoped overrides */
  .card .customer-name {
    font-size: 16px;
    font-weight: 800;
    margin-top: 4px;
  }
  .card .date-text {
    font-size: 10px;
    margin-bottom: 8px;
    margin-top: 0px;
  }
  .card .secondDate {
    font-size: 11px;
    font-weight: 800;
  }
  .card .service-line {
    font-size: 12px;
    line-height: 12px;
    font-weight: 800;
    margin: 8px;
  }
  .card .product-name {
    font-size: 12px;
    font-weight: 800;
  }

  .dashed-line {
    border: 1px dashed #9c9d9eff;
    margin: 15px 0px;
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
    <div class="qr-ticket-body">
    <!--   <div class="main-header">
        <h2>TOTAL ORDER: ${isLineOnly ? "1" : totalGarments}</h2>
      </div>
      <div class="header">
        <p>ORDER NUMBER: ${order?.number || "N/A"}</p>
       <p>DUE DATE: ${
         moment(order?.deliveryDate || lines[0]?.deliveryDate).isValid()
           ? moment(order?.deliveryDate || lines[0]?.deliveryDate).format(
               "DD/MM/YY"
             )
           : "Invalid Date"
       }</p>

       </div> -->
       ${garmentCards.join("")}
     </div>
  </body>
  </html>`;
}
