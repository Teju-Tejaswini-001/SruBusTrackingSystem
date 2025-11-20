// Dummy user credentials
const users = {
    'student@edu.in': {
        password: 'student123',
        role: 'student',
        name: 'Student User'
    },
    'parent@gmail.com': {
        password: 'parent123',
        role: 'parent',
        name: 'Parent User'
    },
    'driver@edu.in': {
        password: 'driver123',
        role: 'driver',
        name: 'Driver User'
    },
    'admin@edu.in': {
        password: 'admin123',
        role: 'admin',
        name: 'Admin User'
    }
};

// DOM elements
const loginSection = document.getElementById('loginSection');
const studentDashboard = document.getElementById('studentDashboard');
const parentDashboard = document.getElementById('parentDashboard');
const loginForm = document.getElementById('loginForm');
const errorAlert = document.getElementById('errorAlert');
const successAlert = document.getElementById('successAlert');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateCurrentTime();

    // Check if user is already logged in
    const userData = JSON.parse(localStorage.getItem('srUniversityUser'));
    if (userData) {
        showDashboard(userData);
    }
});

function initializeApp() {
    // Initialize role change handlers
    document.querySelectorAll('input[name="role"]').forEach(radio => {
        radio.addEventListener('change', function() {
            updateCredentialsForRole(this.value);
        });
    });

    // Initialize password toggle
    document.getElementById('togglePassword').addEventListener('click', togglePasswordVisibility);
}

function setupEventListeners() {
    // Login form submission
    loginForm.addEventListener('submit', handleLogin);

    // Student Dashboard buttons
    if (document.getElementById('checkInBtn')) {
        document.getElementById('checkInBtn').addEventListener('click', handleCheckIn);
    }
    if (document.getElementById('helpBtn')) {
        document.getElementById('helpBtn').addEventListener('click', showHelp);
    }

    // Parent Dashboard buttons
    if (document.getElementById('callDriverBtn')) {
        document.getElementById('callDriverBtn').addEventListener('click', callDriver);
    }
    if (document.getElementById('parentHelpBtn')) {
        document.getElementById('parentHelpBtn').addEventListener('click', showParentHelp);
    }

    // Auto-update time every minute
    setInterval(updateCurrentTime, 60000);
    setInterval(updateBusTime, 60000);
}

function updateCredentialsForRole(role) {
    const emailField = document.getElementById('email');
    const passwordField = document.getElementById('password');

    const credentials = {
        'student': {
            email: 'student@edu.in',
            password: 'student123'
        },
        'parent': {
            email: 'parent@gmail.com',
            password: 'parent123'
        },
        'driver': {
            email: 'driver@edu.in',
            password: 'driver123'
        },
        'admin': {
            email: 'admin@edu.in',
            password: 'admin123'
        }
    };

    if (credentials[role]) {
        emailField.value = credentials[role].email;
        passwordField.value = credentials[role].password;
    }
}

function togglePasswordVisibility() {
    const passwordField = document.getElementById('password');
    const toggleButton = document.getElementById('togglePassword');
    const icon = toggleButton.querySelector('i');

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordField.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const selectedRole = document.querySelector('input[name="role"]:checked').value;

    // Clear previous messages
    hideAlerts();

    // Show loading
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<div class="spinner-border-custom me-2"></div>Logging in...';
    submitButton.disabled = true;

    // Simulate login delay
    setTimeout(() => {
        if (authenticateUser(email, password, selectedRole)) {
            const userData = {
                email: email,
                role: selectedRole,
                name: users[email].name,
                loginTime: new Date().toISOString()
            };

            localStorage.setItem('srUniversityUser', JSON.stringify(userData));

            showSuccessMessage('Login successful! Loading dashboard...');

            setTimeout(() => {
                showDashboard(userData);
            }, 1500);
        } else {
            showErrorMessage('Invalid credentials or role mismatch. Please check your email, password, and selected role.');
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    }, 1000);
}

function authenticateUser(email, password, role) {
    const user = users[email];
    return user && user.password === password && user.role === role;
}

function showDashboard(userData) {
    // Hide login section
    loginSection.classList.add('d-none');

    // Show appropriate dashboard based on role
    if (userData.role === 'student') {
        studentDashboard.classList.remove('d-none');
        initializeStudentDashboard(userData);
    } else if (userData.role === 'parent') {
        parentDashboard.classList.remove('d-none');
        initializeParentDashboard(userData);
    } else {
        // For other roles (driver, admin), show coming soon message
        alert(`Welcome ${userData.name}! Dashboard for ${userData.role} coming soon...`);
        logout();
    }
}

function initializeStudentDashboard(userData) {
    console.log('Student Dashboard loaded for:', userData.name);

    // Update bus time
    updateBusTime();

    // Start bus animation
    startBusAnimation();

    // Show welcome notification
    setTimeout(() => {
        showToast('Welcome to SR University Bus Tracking!', 'success');
    }, 2000);

    // Simulate bus arrival notification
    setTimeout(() => {
        showToast('Bus Route 12 is approaching your stop!', 'warning');
        const busIcon = document.getElementById('busIcon');
        if (busIcon) {
            busIcon.classList.add('notification-pulse');
        }
    }, 10000);
}

function initializeParentDashboard(userData) {
    console.log('Parent Dashboard loaded for:', userData.name);

    // Update bus time for parent
    updateParentBusTime();

    // Start parent bus animation
    startParentBusAnimation();

    // Update journey progress
    updateJourneyProgress();

    // Show welcome notification
    setTimeout(() => {
        showToast('Welcome Parent! Track your child\'s bus in real-time.', 'success');
    }, 2000);

    // Simulate child boarding notification
    setTimeout(() => {
        showToast('Your child has boarded the bus safely!', 'info');
    }, 8000);

    // Simulate arrival notification
    setTimeout(() => {
        showToast('Bus will reach school in 5 minutes', 'warning');
        updateJourneyProgress(85);
    }, 15000);
}

function updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: false
    });

    // Update both student and parent time displays
    const timeElement = document.getElementById('currentTime');
    const parentTimeElement = document.getElementById('parentCurrentTime');

    if (timeElement) {
        timeElement.textContent = timeString;
    }
    if (parentTimeElement) {
        parentTimeElement.textContent = timeString;
    }
}

function updateBusTime() {
    const now = new Date();
    const nextBusTime = new Date(now.getTime() + 15 * 60000); // 15 minutes from now

    const timeString = nextBusTime.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });

    const busTimeElement = document.getElementById('nextBusTime');
    if (busTimeElement) {
        busTimeElement.textContent = timeString;
    }
}

function updateParentBusTime() {
    const now = new Date();
    const nextBusTime = new Date(now.getTime() + 15 * 60000); // 15 minutes from now

    const timeString = nextBusTime.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });

    const parentBusTimeElement = document.getElementById('parentBusTime');
    if (parentBusTimeElement) {
        parentBusTimeElement.textContent = timeString;
    }
}

function updateJourneyProgress(percentage = 45) {
    const progressBar = document.getElementById('journeyProgress');
    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
        progressBar.parentElement.nextElementSibling.textContent = `${percentage}% completed`;
    }
}

function startBusAnimation() {
    const busIcon = document.getElementById('busIcon');
    if (busIcon) {
        let position = 0;

        setInterval(() => {
            position = (position + 1) % 100;
            const translateX = Math.sin(position * 0.1) * 10;
            busIcon.style.transform = `translateX(${translateX}px)`;
        }, 100);
    }
}

function startParentBusAnimation() {
    const parentBusIcon = document.getElementById('parentBusIcon');
    if (parentBusIcon) {
        let position = 0;

        setInterval(() => {
            position = (position + 1) % 100;
            const translateX = Math.sin(position * 0.1) * 15;
            parentBusIcon.style.transform = `translateX(${translateX}px)`;
        }, 120);
    }
}

function handleCheckIn() {
    showToast('✅ Checked in successfully! Your attendance has been recorded.', 'success');

    // Update attendance status
    const attendanceStatus = document.getElementById('attendanceStatus');
    if (attendanceStatus) {
        const now = new Date();
        attendanceStatus.textContent = `Checked in at ${now.toLocaleTimeString()}`;
        attendanceStatus.className = 'mb-0 text-success fw-semibold';
    }
}

function callDriver() {
    const driverContact = '+91-9876543210';
    showModal('Driver Contact', `
        <div class="text-center">
            <div class="mb-3">
                <i class="fas fa-user-circle fa-3x text-primary"></i>
            </div>
            <h5>Mr. Rajesh Kumar</h5>
            <p class="text-muted">Bus Route 12 Driver</p>
            <p class="mb-3"><strong>Contact:</strong> ${driverContact}</p>
            <div class="d-grid gap-2">
                <a href="tel:${driverContact}" class="btn btn-success">
                    <i class="fas fa-phone me-2"></i>Call Driver
                </a>
                <a href="sms:${driverContact}" class="btn btn-primary">
                    <i class="fas fa-sms me-2"></i>Send SMS
                </a>
            </div>
        </div>
    `);
}

function showHelp() {
    const helpContent = `
        <div class="text-start">
            <h6><i class="fas fa-bus me-2"></i>SR University Bus Tracking Help</h6>
            <ul class="list-unstyled">
                <li><i class="fas fa-map-marker-alt me-2 text-warning"></i>Track your bus in real-time</li>
                <li><i class="fas fa-bell me-2 text-info"></i>Get notifications for bus arrivals</li>
                <li><i class="fas fa-check me-2 text-success"></i>Check in when boarding</li>
                <li><i class="fas fa-history me-2 text-secondary"></i>View your attendance history</li>
            </ul>
            <hr>
            <p class="mb-1"><strong>Contact:</strong> support@sruniversity.edu</p>
            <p class="mb-0"><strong>Emergency:</strong> +91-9876543210</p>
        </div>
    `;

    showModal('Help & Support', helpContent);
}

function showParentHelp() {
    const helpContent = `
        <div class="text-start">
            <h6><i class="fas fa-users me-2"></i>Parent Portal Help</h6>
            <ul class="list-unstyled">
                <li><i class="fas fa-map-marker-alt me-2 text-warning"></i>Track your child's bus location</li>
                <li><i class="fas fa-clock me-2 text-info"></i>Get real-time pickup/drop notifications</li>
                <li><i class="fas fa-phone me-2 text-success"></i>Direct contact with bus driver</li>
                <li><i class="fas fa-chart-line me-2 text-primary"></i>View journey progress</li>
                <li><i class="fas fa-shield-alt me-2 text-danger"></i>Emergency alerts and SOS</li>
            </ul>
            <hr>
            <p class="mb-1"><strong>Support:</strong> parent.support@sruniversity.edu</p>
            <p class="mb-0"><strong>Emergency:</strong> +91-9876543210</p>
        </div>
    `;

    showModal('Parent Help & Support', helpContent);
}

function showSettings() {
    const settingsContent = `
        <div class="text-start">
            <h6><i class="fas fa-cog me-2"></i>Settings</h6>
            <div class="form-check form-switch">
                <input class="form-check-input" type="checkbox" id="notificationsToggle" checked>
                <label class="form-check-label" for="notificationsToggle">
                    Push Notifications
                </label>
            </div>
            <div class="form-check form-switch mt-2">
                <input class="form-check-input" type="checkbox" id="locationToggle" checked>
                <label class="form-check-label" for="locationToggle">
                    Location Services
                </label>
            </div>
            <div class="form-check form-switch mt-2">
                <input class="form-check-input" type="checkbox" id="autoCheckinToggle">
                <label class="form-check-label" for="autoCheckinToggle">
                    Auto Check-in
                </label>
            </div>
            <hr>
            <button class="btn btn-outline-danger btn-sm" onclick="logout()">
                <i class="fas fa-sign-out-alt me-1"></i>Logout
            </button>
        </div>
    `;

    showModal('Settings', settingsContent);
}

function showParentSettings() {
    const settingsContent = `
        <div class="text-start">
            <h6><i class="fas fa-bell me-2"></i>Alert Settings</h6>
            <div class="form-check form-switch">
                <input class="form-check-input" type="checkbox" id="boardingAlert" checked>
                <label class="form-check-label" for="boardingAlert">
                    Boarding Notifications
                </label>
            </div>
            <div class="form-check form-switch mt-2">
                <input class="form-check-input" type="checkbox" id="arrivalAlert" checked>
                <label class="form-check-label" for="arrivalAlert">
                    Arrival Alerts
                </label>
            </div>
            <div class="form-check form-switch mt-2">
                <input class="form-check-input" type="checkbox" id="emergencyAlert" checked>
                <label class="form-check-label" for="emergencyAlert">
                    Emergency Alerts
                </label>
            </div>
            <div class="form-check form-switch mt-2">
                <input class="form-check-input" type="checkbox" id="dailySummary">
                <label class="form-check-label" for="dailySummary">
                    Daily Summary Email
                </label>
            </div>
            <hr>
            <button class="btn btn-outline-danger btn-sm" onclick="logout()">
                <i class="fas fa-sign-out-alt me-1"></i>Logout
            </button>
        </div>
    `;

    showModal('Alert Settings', settingsContent);
}

function showModal(title, content) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('dynamicModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'dynamicModal';
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="modalTitle"></h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body" id="modalBody"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = content;

    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

function showToast(message, type = 'info') {
    const toastElement = document.getElementById('notificationToast');
    const toastBody = document.getElementById('toastMessage');

    // Update toast content
    toastBody.textContent = message;

    // Update toast style based on type
    const toastHeader = toastElement.querySelector('.toast-header');
    const icon = toastHeader.querySelector('i');

    // Reset classes
    icon.className = 'fas me-2';

    switch (type) {
        case 'success':
            icon.classList.add('fa-check-circle', 'text-success');
            break;
        case 'warning':
            icon.classList.add('fa-exclamation-triangle', 'text-warning');
            break;
        case 'error':
            icon.classList.add('fa-exclamation-circle', 'text-danger');
            break;
        case 'info':
            icon.classList.add('fa-info-circle', 'text-info');
            break;
        default:
            icon.classList.add('fa-bus', 'text-warning');
    }

    // Show toast
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
}

function showErrorMessage(message) {
    errorMessage.textContent = message;
    errorAlert.classList.remove('d-none');
    successAlert.classList.add('d-none');
}

function showSuccessMessage(message) {
    successMessage.textContent = message;
    successAlert.classList.remove('d-none');
    errorAlert.classList.add('d-none');
}

function hideAlerts() {
    errorAlert.classList.add('d-none');
    successAlert.classList.add('d-none');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('srUniversityUser');

        // Hide all dashboards and show login
        studentDashboard.classList.add('d-none');
        parentDashboard.classList.add('d-none');
        loginSection.classList.remove('d-none');

        // Reset login form
        loginForm.reset();
        hideAlerts();

        // Reset to default credentials
        updateCredentialsForRole('student');
        document.getElementById('student').checked = true;

        showToast('Logged out successfully!', 'success');
    }
}

// Global functions for HTML onclick events
window.logout = logout;
window.showSettings = showSettings;
window.showParentSettings = showParentSettings;

// Real Maps Integration for SR University Bus Tracking
let studentMap, parentMap;
let busMarker, busInfoWindow;
let routePolyline;
let isMapInitialized = false;

// SR University Campus Coordinates (Example - Hyderabad)
const SR_UNIVERSITY_LOCATION = {
    lat: 17.4065, // Replace with actual SR University coordinates
    lng: 78.4772
};

// Bus Route Coordinates (Example route around campus)
const BUS_ROUTE_COORDINATES = [{
        lat: 17.4065,
        lng: 78.4772,
        name: "SR University Main Gate"
    },
    {
        lat: 17.4045,
        lng: 78.4785,
        name: "Library Square"
    },
    {
        lat: 17.4025,
        lng: 78.4798,
        name: "Hostel Block A"
    },
    {
        lat: 17.4008,
        lng: 78.4812,
        name: "Cafeteria Junction"
    },
    {
        lat: 17.3995,
        lng: 78.4825,
        name: "Sports Complex"
    },
    {
        lat: 17.4015,
        lng: 78.4835,
        name: "Engineering Block"
    },
    {
        lat: 17.4035,
        lng: 78.4822,
        name: "CS & AI Building"
    },
    {
        lat: 17.4055,
        lng: 78.4808,
        name: "Administrative Block"
    },
    {
        lat: 17.4065,
        lng: 78.4772,
        name: "SR University Main Gate"
    } // Complete the loop
];

// Current bus location (simulated - in real app, get from GPS)
let currentBusLocation = {
    lat: 17.4045,
    lng: 78.4785,
    speed: 25, // km/h
    heading: 90 // degrees
};

// Initialize Google Maps
function initMaps() {
    console.log('Initializing Google Maps...');
    isMapInitialized = true;

    // Don't initialize maps until dashboards are visible
    // Maps will be initialized when user logs in and dashboard is shown
}

// Initialize Student Map
function initStudentMap() {
    const mapElement = document.getElementById('googleMap');
    if (!mapElement || !isMapInitialized) return;

    // Create map centered on SR University
    studentMap = new google.maps.Map(mapElement, {
        zoom: 16,
        center: SR_UNIVERSITY_LOCATION,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        styles: [{
            featureType: "poi.school",
            elementType: "labels",
            stylers: [{
                visibility: "on"
            }]
        }],
        mapTypeControl: true,
        streetViewControl: true,
        fullscreenControl: true,
        zoomControl: true
    });

    // Add bus route polyline
    addBusRoute(studentMap);

    // Add bus stops
    addBusStops(studentMap);

    // Add moving bus marker
    addBusMarker(studentMap);

    // Start real-time updates
    startRealTimeTracking();

    console.log('Student map initialized');
}

// Initialize Parent Map
function initParentMap() {
    const mapElement = document.getElementById('parentGoogleMap');
    if (!mapElement || !isMapInitialized) return;

    // Create map with broader view for parent
    parentMap = new google.maps.Map(mapElement, {
        zoom: 15,
        center: SR_UNIVERSITY_LOCATION,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        styles: [{
            featureType: "transit",
            elementType: "labels.icon",
            stylers: [{
                visibility: "on"
            }]
        }]
    });

    // Add route and markers for parent view
    addBusRoute(parentMap);
    addBusStops(parentMap);
    addBusMarker(parentMap);
    addHomeMarker(parentMap);

    console.log('Parent map initialized');
}

// Add bus route polyline
function addBusRoute(map) {
    routePolyline = new google.maps.Polyline({
        path: BUS_ROUTE_COORDINATES,
        geodesic: true,
        strokeColor: '#FF9A56',
        strokeOpacity: 1.0,
        strokeWeight: 4
    });

    routePolyline.setMap(map);
}

// Add bus stops markers
function addBusStops(map) {
    BUS_ROUTE_COORDINATES.forEach((stop, index) => {
        // Create custom marker for bus stops
        const stopMarker = new google.maps.Marker({
            position: {
                lat: stop.lat,
                lng: stop.lng
            },
            map: map,
            title: stop.name,
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                fillColor: '#28a745',
                fillOpacity: 1,
                strokeColor: '#fff',
                strokeWeight: 2,
                scale: 8
            }
        });

        // Add info window for each stop
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div class="stop-info-window">
                    <h6>${stop.name}</h6>
                    <p class="mb-1"><strong>Stop ${index + 1}</strong></p>
                    <small class="text-muted">ETA: ${Math.floor(Math.random() * 10) + 1} min</small>
                </div>
            `
        });

        stopMarker.addListener('click', () => {
            infoWindow.open(map, stopMarker);
        });
    });
}

// Add moving bus marker
function addBusMarker(map) {
    // Create custom bus icon
    const busIcon = {
        path: 'M12 2C13.1 2 14 2.9 14 4V6H18C18.6 6 19 6.4 19 7V17H17C17 18.7 15.7 20 14 20S11 18.7 11 20H9C9 18.7 7.7 20 6 20S3 18.7 3 20H1V7C1 6.4 1.4 6 2 6H6V4C6 2.9 6.9 2 8 2H12M8 4V6H12V4H8M6 15.5C6.8 15.5 7.5 16.2 7.5 17S6.8 18.5 6 18.5 4.5 17.8 4.5 17 5.2 15.5 6 15.5M14 15.5C14.8 15.5 15.5 16.2 15.5 17S14.8 18.5 14 18.5 12.5 17.8 12.5 17 13.2 15.5 14 15.5Z',
        fillColor: '#FF9A56',
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 2,
        scale: 1.5,
        anchor: new google.maps.Point(10, 10)
    };

    busMarker = new google.maps.Marker({
        position: currentBusLocation,
        map: map,
        title: 'Bus Route 12 - SRU-042',
        icon: busIcon,
        zIndex: 1000
    });

    // Bus info window
    busInfoWindow = new google.maps.InfoWindow({
        content: `
            <div class="bus-info-window">
                <div class="d-flex align-items-center mb-2">
                    <i class="fas fa-bus me-2 text-warning"></i>
                    <strong>Bus Route 12</strong>
                </div>
                <p class="mb-1">Vehicle: SRU-042</p>
                <p class="mb-1">Speed: <span id="mapBusSpeed">${currentBusLocation.speed} km/h</span></p>
                <p class="mb-1">Driver: Mr. Rajesh Kumar</p>
                <small class="text-muted">Last updated: ${new Date().toLocaleTimeString()}</small>
            </div>
        `
    });

    busMarker.addListener('click', () => {
        busInfoWindow.open(map, busMarker);
    });
}

// Add home marker for parent map
function addHomeMarker(map) {
    if (map === parentMap) {
        const homeLocation = {
            lat: 17.3980,
            lng: 78.4750
        }; // Example home location

        const homeMarker = new google.maps.Marker({
            position: homeLocation,
            map: map,
            title: 'Home - Rahul Sharma',
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                fillColor: '#007bff',
                fillOpacity: 1,
                strokeColor: '#fff',
                strokeWeight: 3,
                scale: 10
            }
        });

        const homeInfoWindow = new google.maps.InfoWindow({
            content: `
                <div class="home-info-window">
                    <h6><i class="fas fa-home me-2"></i>Home</h6>
                    <p class="mb-1">Rahul Sharma</p>
                    <p class="mb-0">Pickup Point</p>
                </div>
            `
        });

        homeMarker.addListener('click', () => {
            homeInfoWindow.open(map, homeMarker);
        });
    }
}

// Start real-time bus tracking simulation
function startRealTimeTracking() {
    let routeIndex = 1; // Start from second point

    setInterval(() => {
        // Simulate bus movement along route
        const targetPoint = BUS_ROUTE_COORDINATES[routeIndex];

        // Animate bus movement to next point
        animateBusMovement(currentBusLocation, targetPoint);

        // Update route index
        routeIndex = (routeIndex + 1) % BUS_ROUTE_COORDINATES.length;

        // Update UI elements
        updateLocationInfo();
        updateUpcomingStops(routeIndex);

    }, 8000); // Move to next stop every 8 seconds

    // More frequent position updates for smooth movement
    setInterval(() => {
        // Small random movements for realistic GPS simulation
        const lat = currentBusLocation.lat + (Math.random() - 0.5) * 0.0001;
        const lng = currentBusLocation.lng + (Math.random() - 0.5) * 0.0001;

        currentBusLocation.lat = lat;
        currentBusLocation.lng = lng;

        // Update marker position
        if (busMarker) {
            busMarker.setPosition(currentBusLocation);
        }

        // Update speed randomly
        currentBusLocation.speed = Math.floor(Math.random() * 20) + 15; // 15-35 km/h

        // Update speed display if info window is open
        const speedElement = document.getElementById('mapBusSpeed');
        if (speedElement) {
            speedElement.textContent = `${currentBusLocation.speed} km/h`;
        }

    }, 2000); // Update every 2 seconds
}

// Animate bus movement between points
function animateBusMovement(start, end) {
    const steps = 20;
    const latStep = (end.lat - start.lat) / steps;
    const lngStep = (end.lng - start.lng) / steps;

    let step = 0;
    const moveInterval = setInterval(() => {
        step++;

        currentBusLocation.lat = start.lat + (latStep * step);
        currentBusLocation.lng = start.lng + (lngStep * step);

        if (busMarker) {
            busMarker.setPosition(currentBusLocation);
        }

        if (step >= steps) {
            clearInterval(moveInterval);
        }
    }, 200); // Smooth animation over 4 seconds
}

// Update location info in UI
function updateLocationInfo() {
    // Reverse geocoding to get address (simplified)
    const locations = [
        'Near SR University Main Gate',
        'Approaching Library Square',
        'At Hostel Block A',
        'Near Cafeteria Junction',
        'Approaching Sports Complex',
        'At Engineering Block',
        'Near CS & AI Building',
        'At Administrative Block'
    ];

    const randomLocation = locations[Math.floor(Math.random() * locations.length)];

    const currentLocationElement = document.getElementById('currentLocation');
    const busSpeedElement = document.getElementById('busSpeed');
    const distanceElement = document.getElementById('distanceToStop');

    if (currentLocationElement) {
        currentLocationElement.textContent = randomLocation;
    }

    if (busSpeedElement) {
        busSpeedElement.textContent = `${currentBusLocation.speed} km/h`;
    }

    if (distanceElement) {
        const distance = Math.floor(Math.random() * 500) + 100; // 100-600 meters
        distanceElement.textContent = `${distance}m to next stop`;
    }
}

// Update upcoming stops list
function updateUpcomingStops(currentIndex) {
    const stopsContainer = document.getElementById('upcomingStops');
    if (!stopsContainer) return;

    let stopsHtml = '';
    for (let i = 0; i < 3; i++) {
        const stopIndex = (currentIndex + i) % BUS_ROUTE_COORDINATES.length;
        const stop = BUS_ROUTE_COORDINATES[stopIndex];
        const eta = (i + 1) * 2; // 2, 4, 6 minutes

        stopsHtml += `
            <div class="stop-item">
                <div class="stop-info">
                    <strong>${stop.name}</strong>
                    <small class="text-muted d-block">ETA: ${eta} min</small>
                </div>
            </div>
        `;
    }

    stopsContainer.innerHTML = stopsHtml;
}

// Map control functions
function toggleMapView() {
    if (!studentMap) return;

    const currentType = studentMap.getMapTypeId();
    const newType = currentType === google.maps.MapTypeId.ROADMAP ?
        google.maps.MapTypeId.SATELLITE :
        google.maps.MapTypeId.ROADMAP;

    studentMap.setMapTypeId(newType);

    const viewText = document.getElementById('mapViewText');
    if (viewText) {
        viewText.textContent = newType === google.maps.MapTypeId.ROADMAP ? 'Satellite' : 'Road';
    }
}

function centerOnBus() {
    if (studentMap && busMarker) {
        studentMap.panTo(currentBusLocation);
        studentMap.setZoom(18);

        // Open bus info window
        busInfoWindow.open(studentMap, busMarker);

        showToast('Centered on bus location', 'info');
    }
}

// Update existing dashboard initialization functions
function initializeStudentDashboard(userData) {
    console.log('Student Dashboard loaded for:', userData.name);

    // Initialize real map
    setTimeout(() => {
        initStudentMap();
    }, 500);

    // Update bus time
    updateBusTime();

    // Show welcome notification
    setTimeout(() => {
        showToast('Welcome to SR University Bus Tracking!', 'success');
    }, 2000);

    // Simulate bus arrival notification
    setTimeout(() => {
        showToast('Bus Route 12 is approaching your stop!', 'warning');
    }, 10000);
}

function initializeParentDashboard(userData) {
    console.log('Parent Dashboard loaded for:', userData.name);

    // Initialize real map
    setTimeout(() => {
        initParentMap();
    }, 500);

    // Update bus time for parent
    updateParentBusTime();

    // Update journey progress
    updateJourneyProgress();

    // Show welcome notification
    setTimeout(() => {
        showToast('Welcome Parent! Track your child\'s bus in real-time.', 'success');
    }, 2000);

    // Simulate child boarding notification
    setTimeout(() => {
        showToast('Your child has boarded the bus safely!', 'info');
    }, 8000);
}

// Add these to your existing global functions
window.toggleMapView = toggleMapView;
window.centerOnBus = centerOnBus;
window.initMaps = initMaps;

console.log('Real Maps JavaScript loaded');