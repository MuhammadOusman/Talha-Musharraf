exports.handler = async function(event, context) {
  try {
    const response = await fetch("https://www.reddit.com/user/talhamusharraf/submitted.json?raw_json=1");
    const data = await response.json();
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch Reddit blogs" })
    };
  }
};
