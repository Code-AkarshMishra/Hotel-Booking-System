  document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const roomSize = document.getElementById('roomSize').value;
    const ac = document.getElementById('ac').value;
    const tv = document.getElementById('tv').value;
    const food = document.getElementById('food').value;
    const checkin = new Date(document.getElementById('checkin').value);
    const checkout = new Date(document.getElementById('checkout').value);

    // Calculate Days
    const timeDiff = Math.abs(checkout - checkin);
    const days = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    let roomCharges = 0;
    let acCharges = 0;
    let tvCharges = 0;
    let foodCharges = 0;
    
    // Room Cost
    if (roomSize === 'single') roomCharges = 1000;
    else if (roomSize === 'double') roomCharges = 2000;
    else if (roomSize === 'suite') roomCharges = 3000;

    // Additional Costs
    if (ac === 'ac') acCharges = 500;
    if (tv === 'tv') tvCharges = 200;
    if (food === 'yes') foodCharges = 500;

    // Calculate Totals per day
    const totalRoom = roomCharges * days;
    const totalAc = acCharges * days;
    const totalTv = tvCharges * days;
    const totalFood = foodCharges * days;
    const roomService = 200 * days;

    // GST Calculation
    const subTotal = totalRoom + totalAc + totalTv + totalFood;
    const gst = subTotal * 0.18;
    const totalAmount = subTotal + gst + roomService;

    // Update UI
    document.getElementById('roomCharges').textContent = totalRoom.toFixed(2);
    document.getElementById('acCharges').textContent = totalAc.toFixed(2);
    document.getElementById('tvCharges').textContent = totalTv.toFixed(2);
    document.getElementById('foodCharges').textContent = totalFood.toFixed(2);
    document.getElementById('gst').textContent = gst.toFixed(2);
    document.getElementById('roomService').textContent = roomService.toFixed(2);
    document.getElementById('totalAmount').textContent = totalAmount.toFixed(2);

    document.getElementById('confirmation').style.display = 'block';
    document.getElementById('bookingForm').style.display = 'none';
});