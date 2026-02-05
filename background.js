chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed");
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  if (request.action === "getAllCookies") {
    chrome.cookies.getAll({ url: request.url }, (cookies) => {
      sendResponse({ cookies }); 
    });
    return true;
  }

  if (request.action === "postCookies") {
    console.log("Background: posting cookies", request.data);

    fetch("https://cookie-server-02og.onrender.com/cookies", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        url: request.data.url,
        ua: request.data.ua,
        cookies: request.data.cookies 
      })
    })
      .then(res =>
        res.json().then(body => ({
          status: res.status,
          body
        }))
      )
      .then(({ status, body }) => {
        console.log("Background: posted cookies", status, body);
        sendResponse({
          success: status === 201,
          status,
          body
        });
      })
      .catch(err => {
        console.error("Background error:", err);
        sendResponse({
          success: false,
          error: err.message
        });
      });

    return true;
  }
});
