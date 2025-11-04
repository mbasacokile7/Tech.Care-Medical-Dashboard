# Tech.Care Medical Dashboard

A modern, interactive healthcare dashboard built with Node.js and Express, featuring real-time patient monitoring, vital statistics visualization, and comprehensive medical record display.

![Tech.Care Dashboard](public/images/Dashboard-Screenshot.png)

## Features

- **Interactive Patient Management**
  - Dynamic patient selection and data display
  - Real-time vital statistics monitoring
  - Comprehensive patient information viewing

- **Medical Data Visualization**
  - Blood pressure tracking with Chart.js
  - Six-month historical data display
  - Interactive graphs with hover effects

- **Clinical Information Display**
  - Diagnostic history tracking
  - Lab results management
  - Vital signs monitoring
  - Patient demographics and contact information

- **Modern UI/UX**
  - Clean, professional interface
  - Responsive design
  - Interactive elements
  - Intuitive navigation

## Technology Stack

- **Frontend**
  - EJS (Embedded JavaScript Templates)
  - Chart.js for data visualization
  - Bootstrap 5 for layout
  - Custom CSS for styling

- **Backend**
  - Node.js
  - Express.js
  - Axios for API integration

- **Data Management**
  - RESTful API integration
  - Real-time data updates
  - Efficient state management

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/mbasacokile7/Tech.Care-Medical-Dashboard.git
   cd Tech.Care-Medical-Dashboard
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the development server
   ```bash
   node index.js
   ```

4. Open your browser and navigate to
   ```
   http://localhost:3000
   ```

## Project Structure

\`\`\`
Tech.Care-Medical-Dashboard/
├── public/
│   ├── images/        # Image assets
│   └── styles/        # CSS files
├── views/
│   └── index.ejs      # Main dashboard template
├── index.js           # Express server and routes
└── package.json       # Project dependencies
\`\`\`

## Key Features Implementation

### Patient Selection
- Real-time patient data updates
- Dynamic content loading
- Smooth transitions between patient records

### Vital Statistics
- Blood pressure visualization
- Temperature monitoring
- Heart rate tracking
- Respiratory rate display

### Medical Records
- Comprehensive diagnostic history
- Interactive lab results display
- Emergency contact information
- Insurance details

## API Integration

The dashboard integrates with a healthcare API endpoint for real-time patient data:
- Secure authentication
- Real-time data fetching
- Efficient data caching
- Error handling

## Responsive Design

- Desktop-optimized layout
- Tablet-friendly interface
- Mobile-responsive elements
- Cross-browser compatibility

## Future Enhancements

- [ ] Advanced patient search functionality
- [ ] Dark mode implementation
- [ ] Enhanced mobile responsiveness
- [ ] Data export capabilities
- [ ] Offline mode support
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the LICENSE file for details.

## Acknowledgments

- Chart.js for data visualization
- Bootstrap team for the responsive framework
- Node.js community for excellent tools and packages

## Author

**Mbasa Cokile**
- GitHub: [@mbasacokile7](https://github.com/mbasacokile7)

---

*This dashboard is a demonstration project and does not contain real patient data.*