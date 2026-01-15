async function getSettings() {
    const idInstance = document.getElementById("idInstance").value.trim();
    const apiTokenInstance = document.getElementById("apiTokenInstance").value.trim();
    const responseField = document.getElementById("response");

    if (!idInstance || !apiTokenInstance) {
      responseField.value = "Ошибка: заполните idInstance и ApiTokenInstance";
      return;
    }

    const apiUrl = `https://api.green-api.com/waInstance${idInstance}/getSettings/${apiTokenInstance}`;

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      responseField.value = JSON.stringify(data, null, 2);

    } catch (error) {
      responseField.value = "Ошибка запроса: " + error.message;
    }
  }

async function getStateInstance() {
    const idInstance = document.getElementById("idInstance").value.trim();
    const apiTokenInstance = document.getElementById("apiTokenInstance").value.trim();
    const responseField = document.getElementById("response");

    if (!idInstance || !apiTokenInstance) {
      responseField.value = "Ошибка: заполните idInstance и ApiTokenInstance";
      return;
    }

    const apiUrl = `https://api.green-api.com/waInstance${idInstance}/getStateInstance/${apiTokenInstance}`;

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      responseField.value = JSON.stringify(data, null, 2);

    } catch (error) {
      responseField.value = "Ошибка запроса: " + error.message;
    }
}


async function sendMessage() {
    const idInstance = document.getElementById("idInstance").value.trim();
    const apiTokenInstance = document.getElementById("apiTokenInstance").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();
    const responseField = document.getElementById("response");

    if (!idInstance || !apiTokenInstance || !phone || !message) {
      responseField.value = "Ошибка: заполните все поля";
      return;
    }

    const chatId = phone + "@c.us";
    const url = `https://api.green-api.com/waInstance${idInstance}/sendMessage/${apiTokenInstance}`;

    const body = {
      chatId: chatId,
      message: message
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();
      responseField.value = JSON.stringify(data, null, 2);

    } catch (error) {
      responseField.value = "Ошибка запроса: " + error.message;
    }
}

async function sendFileByUrl() {
    const idInstance = document.getElementById("idInstance").value.trim();
    const apiTokenInstance = document.getElementById("apiTokenInstance").value.trim();
    const phone = document.getElementById("filePhone").value.trim();
    const fileUrl = document.getElementById("fileUrl").value.trim();
    const caption = document.getElementById("caption").value.trim();
    const responseField = document.getElementById("response");

    if (!idInstance || !apiTokenInstance || !phone || !fileUrl) {
      responseField.value = "Ошибка: заполните idInstance, ApiTokenInstance, телефон и URL файла";
      return;
    }

    const chatId = phone + "@c.us";
    const url = `https://api.green-api.com/waInstance${idInstance}/sendFileByUrl/${apiTokenInstance}`;

    const body = {
      chatId: chatId,
      urlFile: fileUrl,
      fileName: fileUrl.split("/").pop(),
      caption: caption
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();
      responseField.value = JSON.stringify(data, null, 2);

    } catch (error) {
      responseField.value = "Ошибка запроса: " + error.message;
    }
  }