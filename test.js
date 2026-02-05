export default {
  fetch(request) {
    const userAgent = request.headers.get("user-agent") || "";

    if (userAgent.toLowerCase().includes("curl")) {
      return Response.redirect(
        "https://developers.cloudflare.com/workers/about/",
        302
      );
    }

    return new Response("Not a cURL request", {
      status: 200,
      headers: { "content-type": "text/plain" },
    });
  },
};

