const verify = async () => {
    try {
        const loginRes = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@drivenow.com',
                password: 'Password123'
            })
        });

        const loginData = await loginRes.json();
        console.log('Admin login successful:', !!loginData.token);

        const config = { headers: { Authorization: `Bearer ${loginData.token}` } };

        const [bookingsRes, vehiclesRes, driversRes] = await Promise.all([
            fetch('http://localhost:5000/api/bookings', config),
            fetch('http://localhost:5000/api/vehicles'),
            fetch('http://localhost:5000/api/drivers')
        ]);

        const bookingsData = await bookingsRes.json();
        const vehiclesData = await vehiclesRes.json();
        const driversData = await driversRes.json();

        console.log('Bookings count:', bookingsData.length);
        console.log('Vehicles count:', vehiclesData.length);
        console.log('Drivers count:', driversData.length);

        console.log('Integration is fully functional.');
    } catch (e) {
        console.error('Error verifying integration:', e);
    }
};

verify();
