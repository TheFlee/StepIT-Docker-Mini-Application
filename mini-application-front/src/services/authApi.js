async function postJson(path, body) {
  const response = await fetch(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const payload = await response.json().catch(() => ({
    success: false,
    message: 'API response could not be read.',
  }));

  if (!response.ok) {
    throw new Error(payload.message ?? 'Request failed.');
  }

  return payload;
}

export function signUp(data) {
  return postJson('/api/auth/signup', data);
}

export function signIn(data) {
  return postJson('/api/auth/signin', data);
}
