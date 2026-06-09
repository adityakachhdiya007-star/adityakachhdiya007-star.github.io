// js/app.js - QCRA Interactive Animations

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Navigation Smooth Scroll
    document.querySelectorAll('.nav-link').forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 2. Typewriter Effect for Hacker Text
    const hackerText = document.querySelector('.hacker-text');
    if (hackerText) {
        const fullText = hackerText.getAttribute('data-value');
        hackerText.innerHTML = "";
        let i = 0;
        
        setTimeout(() => {
            const typer = setInterval(() => {
                if (i < fullText.length) {
                    hackerText.innerHTML += fullText.charAt(i);
                    i++;
                } else {
                    clearInterval(typer);
                }
            }, 30);
        }, 1000);
    }

    // 3. Glitch Effect on Title
    const glitchedText = document.querySelector('.glitched');
    if (glitchedText) {
        setInterval(() => {
            if(Math.random() > 0.9) {
                glitchedText.style.transform = `translate(${Math.random()*4-2}px, ${Math.random()*4-2}px)`;
                glitchedText.style.opacity = Math.random() > 0.5 ? 0.8 : 1;
                setTimeout(() => {
                    glitchedText.style.transform = 'translate(0, 0)';
                    glitchedText.style.opacity = 1;
                }, 50);
            }
        }, 100);
    }

    // 4. Initialize ThreeJS Particle Background (The Matrix / Quantum Grid)
    initQuantumCanvas();
});

// Trigger Poison Pill Demo
window.triggerPoisonPill = function() {
    const btn = document.querySelector('.btn-fatal');
    const terminal = document.getElementById('terminal-wipe');
    
    btn.style.display = 'none';
    terminal.classList.remove('hidden');
    terminal.style.display = 'block';

    // Simulate wipe
    let wipeText = terminal.innerHTML;
    let iterations = 0;
    
    const w = setInterval(() => {
        let memoryDump = "";
        for(let i=0; i<5; i++) {
            memoryDump += `0x${Math.floor(Math.random()*16777215).toString(16).padStart(8, '0')} ZEROIZED<br>`;
        }
        terminal.innerHTML = wipeText + "<br>" + memoryDump;
        iterations++;
        
        if (iterations > 10) {
            clearInterval(w);
            terminal.innerHTML = "<span style='color:white; font-size: 2rem;'>SYSTEM TERMINATED.</span>";
            setTimeout(() => {
                // Return to normal after demo
                terminal.style.display = 'none';
                btn.style.display = 'block';
                terminal.innerHTML = wipeText; // Reset
            }, 3000);
        }
    }, 150);
};

// Three.js Quantum Background
function initQuantumCanvas() {
    const container = document.getElementById('canvas-container');
    if (!container || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    // Dark fog for depth
    scene.fog = new THREE.FogExp2(0x050505, 0.002);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Create a particle network (Quantum Keys)
    const geometry = new THREE.BufferGeometry();
    const particlesCount = 700;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const material = new THREE.PointsMaterial({
        size: 0.15,
        color: 0xff2a2a, // Neon Red
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(geometry, material);
    scene.add(particlesMesh);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth - 0.5;
        mouseY = e.clientY / window.innerHeight - 0.5;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        particlesMesh.rotation.y = elapsedTime * 0.05;
        particlesMesh.rotation.x = elapsedTime * 0.02;

        // Mouse parallax
        camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 5 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
