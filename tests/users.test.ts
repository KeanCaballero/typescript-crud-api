import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:4000';

async function test() {
  console.log('--- Creating a user ---');
  const createRes = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'Admin',
    }),
  });
  const createData = await createRes.json();
  console.log('Create:', createData);

  console.log('\n--- Getting all users ---');
  const getAllRes = await fetch(`${BASE_URL}/users`);
  const allUsers = await getAllRes.json();
  console.log('All Users:', JSON.stringify(allUsers, null, 2));
}

test().catch(console.error);
