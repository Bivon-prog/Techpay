# TechPay - M-Pesa Donation Portal

A modern, secure donation portal powered by M-Pesa Daraja API with a beautiful UI and smooth animations.

## Features

- 💰 Secure M-Pesa STK Push integration
- 📱 Mobile-responsive design
- ✨ Smooth animations and transitions
- 🔒 Secure payment processing
- 📊 Real-time donation statistics
- ❤️ User-friendly donation interface

## Technologies Used

- HTML5
- CSS3 (with animations and backdrop filters)
- Vanilla JavaScript
- M-Pesa Daraja API

## Setup

1. Clone the repository:
```bash
git clone https://github.com/Bivon-prog/Techpay.git
cd Techpay
```

2. Update the backend URL in `script.js`:
```javascript
const response = await fetch("https://YOUR-BACKEND-URL/stkpush", {
```

3. Open `index.html` in your browser or deploy to your hosting service.

## File Structure

```
Techpay/
├── index.html      # Main HTML file
├── styles.css      # Styling and animations
├── script.js       # JavaScript logic
└── README.md       # Project documentation
```

## Usage

1. Enter your M-Pesa registered phone number (format: 254712345678)
2. Enter the donation amount
3. Click "Donate Now"
4. Complete the transaction on your phone

## Backend Integration

This frontend requires a backend server to handle M-Pesa API requests. Make sure to:

- Set up M-Pesa Daraja API credentials
- Create an endpoint at `/stkpush` that accepts POST requests
- Return JSON response with `success` status

## License

MIT License

## Author

Bivon-prog

## Contributing

Pull requests are welcome. For major changes, please open an issue first.
