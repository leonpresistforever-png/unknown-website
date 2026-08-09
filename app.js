// Nexus AI — Restored Pristine Auth Page & Monaco Workspace Navigation

let currentAuthMode = 'signin';
let threeScene, threeCamera, threeRenderer, floatingMesh, particleSystem;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Initialize Three.js 3D Background
  initThreeJsBackground();

  // 3. Setup Sidebar Draggable Resizing
  setupDraggableResizing();

  // 4. Chatbox Handlers
  const sendBtn = document.getElementById('sendPromptBtn');
  const wandBtn = document.getElementById('wandPromptBtn');
  const chatInput = document.getElementById('chatInputText');

  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const txt = chatInput ? chatInput.value.trim() : '';
      if (!txt) return;
      simulateAgentResponse(txt);
      if (chatInput) chatInput.value = '';
    });
  }

  if (wandBtn) {
    wandBtn.addEventListener('click', () => {
      if (chatInput) {
        chatInput.value = 'Refactor ScreenRecorderService.kt with ConcurrentHashMap hardware codec caching & EGL null guards';
      }
    });
  }
});

// Navigation Functions between Auth Page and Workspace
window.navigateToWorkspace = function() {
  const authPage = document.getElementById('authPage');
  const mainApp = document.getElementById('mainApp');
  if (authPage && mainApp) {
    authPage.style.display = 'none';
    mainApp.style.display = 'flex';
    if (window.lucide) window.lucide.createIcons();
  }
};

window.navigateToAuth = function() {
  const authPage = document.getElementById('authPage');
  const mainApp = document.getElementById('mainApp');
  if (authPage && mainApp) {
    mainApp.style.display = 'none';
    authPage.style.display = 'flex';
    if (window.lucide) window.lucide.createIcons();
  }
};

// ----------------------------------------------------
// THREE.JS 3D BACKGROUND ANIMATION (LIGHT SAAS THEME)
// ----------------------------------------------------
function initThreeJsBackground() {
  const container = document.getElementById('three-canvas-container');
  if (!container || typeof THREE === 'undefined') return;

  threeScene = new THREE.Scene();
  threeScene.background = new THREE.Color(0xffffff);

  threeCamera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
  threeCamera.position.z = 12;

  threeRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  threeRenderer.setSize(window.innerWidth, window.innerHeight);
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(threeRenderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xf8fafc, 0.9);
  threeScene.add(ambientLight);

  const dirLight1 = new THREE.DirectionalLight(0x2563eb, 1.2);
  dirLight1.position.set(5, 8, 5);
  threeScene.add(dirLight1);

  const dirLight2 = new THREE.DirectionalLight(0x7c3aed, 1.0);
  dirLight2.position.set(-5, -5, 5);
  threeScene.add(dirLight2);

  // Floating Geometry: Modern Soft Iridescent Glass TorusKnot
  const geometry = new THREE.TorusKnotGeometry(2.5, 0.7, 120, 16);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x3b82f6,
    roughness: 0.1,
    transmission: 0.85,
    thickness: 1.2,
    wireframe: true,
    transparent: true,
    opacity: 0.18
  });

  floatingMesh = new THREE.Mesh(geometry, material);
  floatingMesh.position.set(3.5, 0, -2);
  threeScene.add(floatingMesh);

  // Particles
  const particleCount = 80;
  const particleGeo = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePositions[i] = (Math.random() - 0.5) * 20;
    particlePositions[i + 1] = (Math.random() - 0.5) * 20;
    particlePositions[i + 2] = (Math.random() - 0.5) * 10;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x4f46e5,
    size: 0.08,
    transparent: true,
    opacity: 0.4
  });

  particleSystem = new THREE.Points(particleGeo, particleMat);
  threeScene.add(particleSystem);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
  });

  window.addEventListener('resize', () => {
    threeCamera.aspect = window.innerWidth / window.innerHeight;
    threeCamera.updateProjectionMatrix();
    threeRenderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    if (floatingMesh) {
      floatingMesh.rotation.x += 0.003;
      floatingMesh.rotation.y += 0.005;
      floatingMesh.position.x += (3.5 + mouseX * 2 - floatingMesh.position.x) * 0.05;
      floatingMesh.position.y += (-mouseY * 2 - floatingMesh.position.y) * 0.05;
    }
    if (particleSystem) {
      particleSystem.rotation.y += 0.001;
    }
    threeRenderer.render(threeScene, threeCamera);
  }

  animate();
}

// AUTH MODE SWITCHER (SIGN IN <-> SIGN UP)
window.switchAuthMode = function(mode) {
  currentAuthMode = mode;

  const tabSignIn = document.getElementById('tabSignInBtn');
  const tabSignUp = document.getElementById('tabSignUpBtn');
  const glider = document.getElementById('toggleGlider');

  const headline = document.getElementById('authMainTitle');
  const subline = document.getElementById('authSubTitle');
  const groupFullName = document.getElementById('groupFullName');
  const forgotPwWrapper = document.getElementById('forgotPwWrapper');
  const submitBtnText = document.getElementById('submitBtnText');

  if (mode === 'signin') {
    tabSignIn.classList.add('active');
    tabSignUp.classList.remove('active');
    glider.style.transform = 'translateX(0%)';

    headline.textContent = 'Welcome back';
    subline.textContent = 'Enter your credentials to access your AI workspace';
    groupFullName.style.display = 'none';
    forgotPwWrapper.style.display = 'flex';
    submitBtnText.textContent = 'Sign in to Nexus';
  } else {
    tabSignUp.classList.add('active');
    tabSignIn.classList.remove('active');
    glider.style.transform = 'translateX(100%)';

    headline.textContent = 'Create an account';
    subline.textContent = 'Get started with your free AI workspace today';
    groupFullName.style.display = 'flex';
    forgotPwWrapper.style.display = 'none';
    submitBtnText.textContent = 'Create Nexus Account';
  }
};

window.togglePasswordVisibility = function() {
  const pwInput = document.getElementById('inputPassword');
  const eyeIcon = document.getElementById('pwEyeIcon');

  if (pwInput.type === 'password') {
    pwInput.type = 'text';
    if (eyeIcon) eyeIcon.setAttribute('data-lucide', 'eye-off');
  } else {
    pwInput.type = 'password';
    if (eyeIcon) eyeIcon.setAttribute('data-lucide', 'eye');
  }
  if (window.lucide) window.lucide.createIcons();
};

window.openForgotPasswordModal = function(e) {
  e.preventDefault();
  const email = document.getElementById('inputEmail').value.trim();
  if (email) {
    showToast(`Password reset link sent to ${email}`);
  } else {
    showToast('Please enter your email address to reset password');
  }
};

window.handleAuthSubmit = function(e) {
  e.preventDefault();
  const email = document.getElementById('inputEmail').value.trim();
  showToast(`Authenticated as ${email}! Redirecting to workspace...`);
  setTimeout(() => {
    navigateToWorkspace();
  }, 1000);
};

function showToast(msg) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;
  toast.textContent = msg;
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.display = 'none';
  }, 3500);
}

// Collapsible Left & Right Sidebars
window.toggleLeftSidebar = function() {
  const leftSb = document.getElementById('leftSidebar');
  const leftExpandBtn = document.getElementById('leftExpandBtn');
  if (!leftSb) return;

  if (leftSb.style.display === 'none') {
    leftSb.style.display = 'flex';
    if (leftExpandBtn) leftExpandBtn.style.display = 'none';
  } else {
    leftSb.style.display = 'none';
    if (leftExpandBtn) leftExpandBtn.style.display = 'flex';
  }
};

window.toggleRightSidebar = function() {
  const rightSb = document.getElementById('rightSidebar');
  if (!rightSb) return;

  if (rightSb.style.display === 'none') {
    rightSb.style.display = 'flex';
  } else {
    rightSb.style.display = 'none';
  }
};

window.toggleSection = function(secId) {
  const content = document.getElementById(secId);
  if (!content) return;
  const parent = content.parentElement;
  if (parent) {
    parent.classList.toggle('closed');
  }
};

window.updateTemperatureVal = function(val) {
  const badge = document.getElementById('tempValBadge');
  if (badge) {
    badge.textContent = parseFloat(val).toFixed(2);
  }
};

function setupDraggableResizing() {
  const leftHandle = document.getElementById('leftResizeHandle');
  const rightHandle = document.getElementById('rightResizeHandle');
  const leftSidebar = document.getElementById('leftSidebar');
  const rightSidebar = document.getElementById('rightSidebar');

  let isDraggingLeft = false;
  let isDraggingRight = false;

  if (leftHandle && leftSidebar) {
    leftHandle.addEventListener('mousedown', () => {
      isDraggingLeft = true;
      leftHandle.classList.add('dragging');
      document.body.style.cursor = 'col-resize';
    });
  }

  if (rightHandle && rightSidebar) {
    rightHandle.addEventListener('mousedown', () => {
      isDraggingRight = true;
      rightHandle.classList.add('dragging');
      document.body.style.cursor = 'col-resize';
    });
  }

  document.addEventListener('mousemove', (e) => {
    if (isDraggingLeft && leftSidebar) {
      const newWidth = Math.max(180, Math.min(450, e.clientX));
      leftSidebar.style.width = `${newWidth}px`;
    }
    if (isDraggingRight && rightSidebar) {
      const newWidth = Math.max(200, Math.min(500, window.innerWidth - e.clientX));
      rightSidebar.style.width = `${newWidth}px`;
    }
  });

  document.addEventListener('mouseup', () => {
    isDraggingLeft = false;
    isDraggingRight = false;
    if (leftHandle) leftHandle.classList.remove('dragging');
    if (rightHandle) rightHandle.classList.remove('dragging');
    document.body.style.cursor = 'default';
  });
}

function simulateAgentResponse(query) {
  const container = document.querySelector('.workspace-scroll-area');
  if (!container) return;

  const msgBox = document.createElement('div');
  msgBox.className = 'agent-chat-message';
  msgBox.innerHTML = `
    <div class="agent-avatar-icon">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#09090B"/>
      </svg>
    </div>
    <div class="agent-message-content">
      <div class="agent-message-header">
        <span class="agent-name">Nexus AI Agent</span>
        <span class="agent-time">Just now</span>
      </div>
      <p class="agent-text">Executed query: <code>${query}</code>. Applied refactoring to workspace files with 0 syntax errors.</p>
    </div>
  `;

  container.appendChild(msgBox);
  container.scrollTop = container.scrollHeight;
}
