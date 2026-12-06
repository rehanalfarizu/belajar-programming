const response = new Response('{"stock":5}', { status: 404 });
console.log((await response.json()).stock);
