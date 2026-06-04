// ============================================
// NAVIGATION AND SCROLL EFFECTS
// ============================================

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

const sections = document.querySelectorAll('.section, .hero');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });

    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// MOBILE MENU
// ============================================

const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');

    const spans = hamburger.querySelectorAll('span');
    if (navLinksContainer.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ============================================
// PARTICLE ANIMATION
// ============================================

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ============================================
// CARD TILT EFFECT
// ============================================

const cards = document.querySelectorAll('[data-tilt]');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// ============================================
// MODAL FUNCTIONS
// ============================================

const modalContent = {
    electric: {
        title: 'Electric Fields',
        content: `
            <h2>Understanding Electric Fields</h2>
            <p>An electric field is a region around a charged particle or object where a force would be exerted on other charged particles or objects.</p>
            
            <h3>Key Concepts:</h3>
            <ul>
                <li><strong>Field Strength:</strong> E = F/q where F is force and q is charge</li>
                <li><strong>Direction:</strong> Points away from positive charges and toward negative charges</li>
                <li><strong>Superposition:</strong> The total field is the vector sum of individual fields</li>
                <li><strong>Field Lines:</strong> Visual representation of the field direction and strength</li>
            </ul>
            
            <h3>Coulomb's Law:</h3>
            <p>The electric field due to a point charge is given by:</p>
            <div class="formula">E = kq/r²</div>
            <p>where k = 8.99 × 10⁹ N⋅m²/C²</p>
            
            <h3>Applications:</h3>
            <ul>
                <li>Capacitors and energy storage</li>
                <li>Electric motors and generators</li>
                <li>Electronic circuits</li>
                <li>Electrostatic precipitators</li>
            </ul>
        `
    },
    magnetic: {
        title: 'Magnetic Fields',
        content: `
            <h2>Understanding Magnetic Fields</h2>
            <p>Magnetic fields are produced by moving electric charges and the intrinsic magnetic moments of elementary particles.</p>
            
            <h3>Key Concepts:</h3>
            <ul>
                <li><strong>Field Strength:</strong> Measured in Tesla (T) or Gauss (G)</li>
                <li><strong>Direction:</strong> From North to South pole outside the magnet</li>
                <li><strong>Right-Hand Rule:</strong> Determines the direction of magnetic field around a current</li>
                <li><strong>Magnetic Flux:</strong> Φ = B⋅A (field through an area)</li>
            </ul>
            
            <h3>Applications:</h3>
            <ul>
                <li>Electric motors and generators</li>
                <li>MRI machines</li>
                <li>Magnetic levitation (Maglev trains)</li>
                <li>Data storage devices</li>
            </ul>
        `
    },
    waves: {
        title: 'Electromagnetic Waves',
        content: `
            <h2>Understanding Electromagnetic Waves</h2>
            <p>Electromagnetic waves are oscillating electric and magnetic fields that propagate through space at the speed of light.</p>
            
            <h3>Key Properties:</h3>
            <ul>
                <li><strong>Speed:</strong> c = 3 × 10⁸ m/s in vacuum</li>
                <li><strong>Wavelength:</strong> λ = c/f</li>
                <li><strong>Frequency:</strong> f = c/λ</li>
            </ul>
        `
    },
    interactions: {
        title: 'Field Interactions',
        content: `
            <h2>Understanding Field Interactions</h2>
            <p>Electric and magnetic fields interact with each other and with charged particles.</p>
            
            <h3>Lorentz Force:</h3>
            <div class="formula">F = q(E + v×B)</div>
        `
    }
};

function openModal(type) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');

    if (modalContent[type]) {
        modalBody.innerHTML = modalContent[type].content;
        modal.style.display = 'block';
    }
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

window.addEventListener('click', (e) => {
    const modal = document.getElementById('modal');
    if (e.target === modal) {
        closeModal();
    }
});

// ============================================
// ENHANCED FIELD SIMULATOR
// ============================================

const canvas = document.getElementById('fieldCanvas');
const ctx = canvas.getContext('2d');

let charges = [];
let testCharge = null;
let animationFrame;
let animationTime = 0;
let isAnimating = true;
let draggedCharge = null;
let mousePos = { x: 0, y: 0 };

// Constants
const K = 8.99e9; // Coulomb's constant
const SCALE_FACTOR = 0.00005;

// Charge class with enhanced features
class Charge {
    constructor(x, y, magnitude) {
        this.x = x;
        this.y = y;
        this.magnitude = magnitude;
        this.radius = Math.abs(magnitude) * 2 + 15;
        this.isDragging = false;
    }

    draw() {
        // Glow effect
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 1.5);
        if (this.magnitude > 0) {
            gradient.addColorStop(0, 'rgba(255, 0, 102, 0.8)');
            gradient.addColorStop(0.5, 'rgba(255, 0, 102, 0.4)');
            gradient.addColorStop(1, 'rgba(255, 0, 102, 0)');
        } else {
            gradient.addColorStop(0, 'rgba(0, 102, 255, 0.8)');
            gradient.addColorStop(0.5, 'rgba(0, 102, 255, 0.4)');
            gradient.addColorStop(1, 'rgba(0, 102, 255, 0)');
        }

        ctx.fillStyle = gradient;
        ctx.fillRect(this.x - this.radius * 1.5, this.y - this.radius * 1.5,
            this.radius * 3, this.radius * 3);

        // Main circle
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.magnitude > 0 ? '#ff0066' : '#0066ff';
        ctx.fill();
        ctx.strokeStyle = this.isDragging ? '#fff' : 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = this.isDragging ? 3 : 2;
        ctx.stroke();

        // Draw sign and magnitude
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.magnitude > 0 ? '+' : '-', this.x, this.y - 5);
        ctx.font = '12px Arial';
        ctx.fillText(Math.abs(this.magnitude), this.x, this.y + 8);
    }

    getFieldAt(x, y) {
        const dx = x - this.x;
        const dy = y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.radius) return { ex: 0, ey: 0 };

        const magnitude = (K * this.magnitude * SCALE_FACTOR) / (distance * distance);

        return {
            ex: magnitude * dx / distance,
            ey: magnitude * dy / distance
        };
    }

    getPotentialAt(x, y) {
        const dx = x - this.x;
        const dy = y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.radius) return 0;

        return (K * this.magnitude * SCALE_FACTOR * 10) / distance;
    }

    contains(x, y) {
        const dx = x - this.x;
        const dy = y - this.y;
        return Math.sqrt(dx * dx + dy * dy) <= this.radius;
    }
}

// Initialize with default charges
function initSimulator() {
    charges.push(new Charge(300, 350, 5));
    charges.push(new Charge(600, 350, -5));
    updateSimulation();
}

// Load preset scenarios
function loadPreset(type) {
    charges = [];

    switch (type) {
        case 'dipole':
            charges.push(new Charge(350, 350, 8));
            charges.push(new Charge(550, 350, -8));
            break;
        case 'parallel':
            for (let i = 0; i < 5; i++) {
                charges.push(new Charge(300, 150 + i * 100, 5));
                charges.push(new Charge(600, 150 + i * 100, -5));
            }
            break;
        case 'ring':
            const centerX = 450, centerY = 350, radius = 150;
            for (let i = 0; i < 8; i++) {
                const angle = (i / 8) * Math.PI * 2;
                charges.push(new Charge(
                    centerX + Math.cos(angle) * radius,
                    centerY + Math.sin(angle) * radius,
                    5
                ));
            }
            break;
        case 'multiple':
            charges.push(new Charge(300, 250, 7));
            charges.push(new Charge(600, 250, -7));
            charges.push(new Charge(450, 450, 7));
            charges.push(new Charge(450, 150, -7));
            break;
        case 'conductor':
            charges.push(new Charge(450, 350, 10));
            const shieldRadius = 120;
            for (let i = 0; i < 12; i++) {
                const angle = (i / 12) * Math.PI * 2;
                charges.push(new Charge(
                    450 + Math.cos(angle) * shieldRadius,
                    350 + Math.sin(angle) * shieldRadius,
                    -2
                ));
            }
            break;
    }

    updateSimulation();
}

// Update charge value display
function updateChargeValue() {
    const value = parseInt(document.getElementById('charge').value);
    document.getElementById('chargeValue').textContent = value > 0 ? `+${value}` : value;
}

// Main drawing function
function drawSimulation() {
    const fieldType = document.getElementById('fieldType').value;
    const showGrid = document.getElementById('showGrid').checked;
    const showEquipotential = document.getElementById('showEquipotential').checked;
    const showTestCharge = document.getElementById('showTestCharge').checked;

    // Clear canvas
    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    if (showGrid) {
        drawGrid();
    }

    // Draw based on visualization mode
    switch (fieldType) {
        case 'electric':
            drawFieldLines();
            break;
        case 'vectors':
            drawVectorField();
            break;
        case 'potential':
            drawPotentialMap();
            break;
        case 'density':
            drawDensityMap();
            break;
        case '3d':
            draw3DVisualization();
            break;
    }

    // Draw equipotential lines
    if (showEquipotential) {
        drawEquipotentialLines();
    }

    // Draw charges
    charges.forEach(charge => charge.draw());

    // Draw test charge
    if (showTestCharge && mousePos.x > 0) {
        drawTestCharge(mousePos.x, mousePos.y);
    }

    // Update stats
    updateStats();
}

// Draw grid
function drawGrid() {
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.1)';
    ctx.lineWidth = 1;

    for (let x = 0; x < canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    for (let y = 0; y < canvas.height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

// Draw field lines
function drawFieldLines() {
    const numLines = parseInt(document.getElementById('numLines').value);
    const fieldScale = parseFloat(document.getElementById('fieldScale').value);
    document.getElementById('linesValue').textContent = numLines;
    document.getElementById('scaleValue').textContent = fieldScale.toFixed(1) + 'x';

    charges.forEach(charge => {
        if (charge.magnitude > 0) {
            for (let i = 0; i < numLines; i++) {
                const angle = (i / numLines) * Math.PI * 2;
                const startX = charge.x + Math.cos(angle) * (charge.radius + 5);
                const startY = charge.y + Math.sin(angle) * (charge.radius + 5);

                drawSingleFieldLine(startX, startY, true, fieldScale);
            }
        }
    });
}

function drawSingleFieldLine(startX, startY, isPositive, scale) {
    ctx.beginPath();

    // Animated color
    const hue = (animationTime * 50) % 360;
    ctx.strokeStyle = `hsla(${180 + hue % 60}, 100%, 60%, ${0.6 + Math.sin(animationTime * 2) * 0.2})`;
    ctx.lineWidth = 2;

    let x = startX;
    let y = startY;
    const step = 4 * scale;
    const maxSteps = 250;

    ctx.moveTo(x, y);

    for (let i = 0; i < maxSteps; i++) {
        let totalEx = 0;
        let totalEy = 0;

        charges.forEach(charge => {
            const field = charge.getFieldAt(x, y);
            totalEx += field.ex;
            totalEy += field.ey;
        });

        const magnitude = Math.sqrt(totalEx * totalEx + totalEy * totalEy);
        if (magnitude < 0.01) break;

        const direction = isPositive ? 1 : -1;
        x += direction * (totalEx / magnitude) * step;
        y += direction * (totalEy / magnitude) * step;

        if (x < 0 || x > canvas.width || y < 0 || y > canvas.height) break;

        let tooClose = false;
        charges.forEach(charge => {
            if (charge.contains(x, y)) tooClose = true;
        });
        if (tooClose) break;

        ctx.lineTo(x, y);

        // Draw arrows along the line
        if (i % 20 === 0) {
            drawArrow(x, y, Math.atan2(totalEy, totalEx));
        }
    }

    ctx.stroke();
}

// Draw arrow
function drawArrow(x, y, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-8, -4);
    ctx.lineTo(-8, 4);
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle;
    ctx.fill();

    ctx.restore();
}

// Draw vector field
function drawVectorField() {
    const gridSize = 40;
    const fieldScale = parseFloat(document.getElementById('fieldScale').value);

    for (let x = gridSize; x < canvas.width; x += gridSize) {
        for (let y = gridSize; y < canvas.height; y += gridSize) {
            let totalEx = 0;
            let totalEy = 0;

            charges.forEach(charge => {
                const field = charge.getFieldAt(x, y);
                totalEx += field.ex;
                totalEy += field.ey;
            });

            const magnitude = Math.sqrt(totalEx * totalEx + totalEy * totalEy);
            if (magnitude < 0.01) continue;

            const scale = Math.min(30, magnitude * 15 * fieldScale);
            const angle = Math.atan2(totalEy, totalEx);

            // Color based on magnitude
            const intensity = Math.min(255, magnitude * 1000);
            ctx.strokeStyle = `rgb(${intensity}, ${200 - intensity / 2}, 255)`;
            ctx.lineWidth = 2;

            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle);

            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(scale, 0);
            ctx.lineTo(scale - 6, -4);
            ctx.moveTo(scale, 0);
            ctx.lineTo(scale - 6, 4);
            ctx.stroke();

            ctx.restore();
        }
    }
}

// Draw potential map
function drawPotentialMap() {
    const imageData = ctx.createImageData(canvas.width, canvas.height);
    const data = imageData.data;

    for (let y = 0; y < canvas.height; y += 2) {
        for (let x = 0; x < canvas.width; x += 2) {
            let potential = 0;

            charges.forEach(charge => {
                potential += charge.getPotentialAt(x, y);
            });

            // Normalize and map to color
            const normalized = Math.tanh(potential / 100);
            const r = normalized > 0 ? 255 * normalized : 0;
            const b = normalized < 0 ? 255 * -normalized : 0;
            const g = 100;

            const index = (y * canvas.width + x) * 4;
            data[index] = r;
            data[index + 1] = g;
            data[index + 2] = b;
            data[index + 3] = 180;
        }
    }

    ctx.putImageData(imageData, 0, 0);
}

// Draw density map
function drawDensityMap() {
    const gridSize = 5;

    for (let y = 0; y < canvas.height; y += gridSize) {
        for (let x = 0; x < canvas.width; x += gridSize) {
            let totalEx = 0;
            let totalEy = 0;

            charges.forEach(charge => {
                const field = charge.getFieldAt(x, y);
                totalEx += field.ex;
                totalEy += field.ey;
            });

            const magnitude = Math.sqrt(totalEx * totalEx + totalEy * totalEy);
            const intensity = Math.min(1, magnitude * 5);

            ctx.fillStyle = `rgba(0, 212, 255, ${intensity * 0.8})`;
            ctx.fillRect(x, y, gridSize, gridSize);
        }
    }
}

// Draw 3D visualization (isometric projection)
function draw3DVisualization() {
    const gridSize = 40;

    for (let x = 0; x < canvas.width; x += gridSize) {
        for (let y = 0; y < canvas.height; y += gridSize) {
            let totalEx = 0;
            let totalEy = 0;

            charges.forEach(charge => {
                const field = charge.getFieldAt(x, y);
                totalEx += field.ex;
                totalEy += field.ey;
            });

            const magnitude = Math.sqrt(totalEx * totalEx + totalEy * totalEy);
            const height = Math.min(50, magnitude * 200);

            // Draw vertical line representing field strength
            ctx.strokeStyle = `rgba(0, 212, 255, 0.6)`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y - height);
            ctx.stroke();

            // Draw top cap
            ctx.fillStyle = `rgba(255, 0, 102, 0.8)`;
            ctx.beginPath();
            ctx.arc(x, y - height, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

// Draw equipotential lines
function drawEquipotentialLines() {
    const potentials = [-100, -50, -20, 20, 50, 100];

    ctx.strokeStyle = 'rgba(255, 200, 0, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);

    potentials.forEach(targetPotential => {
        drawEquipotential(targetPotential);
    });

    ctx.setLineDash([]);
}

function drawEquipotential(targetPotential) {
    const step = 10;

    for (let y = 0; y < canvas.height; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
            let potential = 0;

            charges.forEach(charge => {
                potential += charge.getPotentialAt(x, y);
            });

            if (Math.abs(potential - targetPotential) < 5) {
                ctx.fillStyle = 'rgba(255, 200, 0, 0.8)';
                ctx.fillRect(x, y, 2, 2);
            }
        }
    }
}

// Draw test charge
function drawTestCharge(x, y) {
    let totalEx = 0;
    let totalEy = 0;

    charges.forEach(charge => {
        const field = charge.getFieldAt(x, y);
        totalEx += field.ex;
        totalEy += field.ey;
    });

    // Draw test charge
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 0, 0.7)';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw force vector
    const magnitude = Math.sqrt(totalEx * totalEx + totalEy * totalEy);
    if (magnitude > 0.01) {
        const scale = Math.min(80, magnitude * 50);
        const angle = Math.atan2(totalEy, totalEx);

        ctx.strokeStyle = 'rgba(255, 255, 0, 0.9)';
        ctx.lineWidth = 3;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(scale, 0);
        ctx.lineTo(scale - 8, -5);
        ctx.moveTo(scale, 0);
        ctx.lineTo(scale - 8, 5);
        ctx.stroke();

        ctx.restore();
    }
}

// Update statistics display
function updateStats() {
    document.getElementById('chargeCount').textContent = charges.length;

    if (mousePos.x > 0 && mousePos.y > 0) {
        let totalEx = 0;
        let totalEy = 0;
        let potential = 0;

        charges.forEach(charge => {
            const field = charge.getFieldAt(mousePos.x, mousePos.y);
            totalEx += field.ex;
            totalEy += field.ey;
            potential += charge.getPotentialAt(mousePos.x, mousePos.y);
        });

        const magnitude = Math.sqrt(totalEx * totalEx + totalEy * totalEy);
        document.getElementById('fieldStrength').textContent = magnitude.toFixed(2) + ' N/C';
        document.getElementById('potential').textContent = potential.toFixed(2) + ' V';
    }
}

// Animation loop
function animate() {
    if (isAnimating) {
        const speed = parseInt(document.getElementById('speed').value) / 100;
        document.getElementById('speedValue').textContent = Math.round(speed * 100);
        animationTime += 0.03 * speed;
        drawSimulation();
    }
    animationFrame = requestAnimationFrame(animate);
}

function updateSimulation() {
    drawSimulation();
}

function toggleAnimation() {
    isAnimating = document.getElementById('animate').checked;
}

function resetSimulation() {
    charges = [];
    charges.push(new Charge(300, 350, 5));
    charges.push(new Charge(600, 350, -5));
    animationTime = 0;
    updateSimulation();
}

function clearCharges() {
    charges = [];
    updateSimulation();
}

// Mouse interaction
canvas.addEventListener('mousedown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    // Check if clicking on existing charge
    for (let charge of charges) {
        if (charge.contains(x, y)) {
            draggedCharge = charge;
            charge.isDragging = true;
            return;
        }
    }

    // Add new charge
    if (e.button === 0) { // Left click
        const magnitude = parseInt(document.getElementById('charge').value);
        charges.push(new Charge(x, y, magnitude));
        updateSimulation();
    }
});

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mousePos.x = (e.clientX - rect.left) * (canvas.width / rect.width);
    mousePos.y = (e.clientY - rect.top) * (canvas.height / rect.height);

    if (draggedCharge) {
        draggedCharge.x = mousePos.x;
        draggedCharge.y = mousePos.y;
        updateSimulation();
    }

    // Show tooltip
    const tooltip = document.getElementById('fieldTooltip');
    if (charges.length > 0) {
        let totalEx = 0;
        let totalEy = 0;

        charges.forEach(charge => {
            const field = charge.getFieldAt(mousePos.x, mousePos.y);
            totalEx += field.ex;
            totalEy += field.ey;
        });

        const magnitude = Math.sqrt(totalEx * totalEx + totalEy * totalEy);
        tooltip.style.left = (e.clientX - rect.left + 20) + 'px';
        tooltip.style.top = (e.clientY - rect.top + 20) + 'px';
        tooltip.textContent = `Field: ${magnitude.toFixed(2)} N/C`;
        tooltip.classList.add('show');
    }
});

canvas.addEventListener('mouseup', () => {
    if (draggedCharge) {
        draggedCharge.isDragging = false;
        draggedCharge = null;
    }
});

canvas.addEventListener('mouseleave', () => {
    if (draggedCharge) {
        draggedCharge.isDragging = false;
        draggedCharge = null;
    }

    const tooltip = document.getElementById('fieldTooltip');
    tooltip.classList.remove('show');
});

canvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    // Add negative charge on right click
    const magnitude = -Math.abs(parseInt(document.getElementById('charge').value));
    charges.push(new Charge(x, y, magnitude));
    updateSimulation();
});

canvas.addEventListener('dblclick', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    // Remove charge on double click
    charges = charges.filter(charge => !charge.contains(x, y));
    updateSimulation();
});

// Maxwell's equation visualizations
function initMaxwellVisualizations() {
    const visualizations = ['gauss-viz', 'magnetic-viz', 'faraday-viz', 'ampere-viz'];
    const labels = [
        'Electric field lines diverging from charge',
        'Magnetic field lines forming closed loops',
        'Induced electric field from changing B',
        'Magnetic field circulating around current'
    ];

    visualizations.forEach((id, index) => {
        const viz = document.getElementById(id);
        if (viz) {
            viz.textContent = labels[index];
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (canvas) {
        initSimulator();
        initMaxwellVisualizations();
        animate();
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.card, .maxwell-card, .timeline-item, .resource-card, .edu-card').forEach(el => {
    observer.observe(el);
});


// ============================================
// OFFLINE/ONLINE DETECTION
// ============================================

// Create offline indicator
const offlineIndicator = document.createElement('div');
offlineIndicator.className = 'offline-indicator';
offlineIndicator.innerHTML = '<i class="fas fa-wifi"></i> You are offline. Some features may be limited.';
document.body.appendChild(offlineIndicator);

// Update online/offline status
function updateOnlineStatus() {
    if (navigator.onLine) {
        offlineIndicator.classList.remove('show');
        console.log('Online: Connected to internet');
    } else {
        offlineIndicator.classList.add('show');
        console.log('Offline: Working in offline mode');
    }
}

window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);

// Check status on load
updateOnlineStatus();
