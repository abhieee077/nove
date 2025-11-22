
async function testLogin() {
    try {
        console.log("Sending login request...");
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: 'testuser',
                password: 'password',
            }),
        });

        console.log('Status:', response.status);
        console.log('Status Text:', response.statusText);
        const text = await response.text();
        console.log('Response Body:', text);

        if (response.ok) {
            console.log('\n✅ Login successful!');
        } else {
            console.log('\n❌ Login failed!');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

testLogin();
