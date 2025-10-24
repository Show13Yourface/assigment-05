# Donation App

## Overview
The Donation App is a web application designed to facilitate donations to various causes. It features a user-friendly interface with a sticky navbar, donation cards, and a history section to track donations. The application is responsive and works seamlessly across different devices.

## Features
- **Sticky Navbar**: A visually appealing navbar with a logo, navigation buttons, and account balance.
- **Donation Cards**: Users can view and donate to various causes through donation cards that display relevant information.
- **History Section**: Users can view their donation history, including transaction details.
- **Input Validation**: Ensures that donation amounts are valid and do not exceed the account balance.
- **Static Modal**: Displays a success message upon successful donations.
- **Responsive Design**: The application is designed to be responsive for various screen sizes.

## File Structure
```
donation-app
├── src
│   ├── index.html
│   ├── blog.html
│   ├── css
│   │   ├── styles.css
│   │   └── responsive.css
│   ├── js
│   │   ├── main.js
│   │   ├── donations.js
│   │   └── history.js
│   ├── components
│   │   ├── navbar.html
│   │   └── modal.html
│   └── data
│       └── donations.json
├── package.json
├── .gitignore
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd donation-app
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Open `src/index.html` in your web browser to view the application.

## Usage
- Navigate through the navbar to access the donation and history sections.
- Enter a donation amount in the input field of the donation cards and click "Donate Now" to make a donation.
- View your donation history by clicking the "History" button.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License.