/**
 * Revision Technologue - Dropbox API Integration
 * 
 * CONFIGURATION: Ajoutez votre token Dropbox ci-dessous
 */

// ===================================
// CONFIGURATION - AJOUTEZ VOTRE TOKEN ICI
// ===================================
// ===================================
// CONFIGURATION AUTHENTIFICATION (Login persistant)
// ===================================
const DROPBOX_APP_KEY = 'hm7axp4hdrqtthg';      // VOTRE_APP_KEY
const DROPBOX_APP_SECRET = 'uwmpvg3uyo2zsqm';   // VOTRE_APP_SECRET
const DROPBOX_REFRESH_TOKEN = 'kyBMaCebcNUAAAAAAAAAAZZULihifV82tQsi_XSn8UtCKwIRmIUKFAVmGYHgK2xP'; // VOTRE_REFRESH_TOKEN

// Fallback pour l'ancien système (sera utilisé si pas de Refresh Token)
let currentAccessToken = '';
let tokenExpiration = 0; // Timestamp expire
// ===================================
// Dropbox API Configuration
// ===================================
const DROPBOX_API_BASE = 'https://api.dropboxapi.com/2';
const DROPBOX_CONTENT_BASE = 'https://content.dropboxapi.com/2';
const ROOT_FOLDER = '/Revision Technologue';

// Cache for API responses
const apiCache = new Map();

// ===================================
// Dropbox API Functions
// ===================================

/**
 * Get valid access token
 */
async function getAccessToken() {
    // If we have a refresh token and current token is invalid/expired
    if (DROPBOX_REFRESH_TOKEN && DROPBOX_APP_KEY && DROPBOX_APP_SECRET) {
        if (!currentAccessToken || Date.now() >= tokenExpiration) {
            await refreshAccessToken();
        }
    }
    return currentAccessToken;
}

/**
 * Refresh Access Token
 */
async function refreshAccessToken() {
    console.log('🔄 Refreshing Access Token...');
    try {
        const response = await fetch('https://api.dropbox.com/oauth2/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                'grant_type': 'refresh_token',
                'refresh_token': DROPBOX_REFRESH_TOKEN,
                'client_id': DROPBOX_APP_KEY,
                'client_secret': DROPBOX_APP_SECRET
            })
        });

        if (!response.ok) {
            throw new Error('Failed to refresh token');
        }

        const data = await response.json();
        currentAccessToken = data.access_token;
        // Set expiration (usually 14400s = 4h, remove 5min for safety)
        tokenExpiration = Date.now() + ((data.expires_in - 300) * 1000);
        console.log('✅ Token Refreshed!');
    } catch (error) {
        console.error('refreshAccessToken Error:', error);
        throw error;
    }
}

/**
 * Make authenticated API request to Dropbox
 */
async function dropboxApiCall(endpoint, data, retryCount = 0) {
    const cacheKey = JSON.stringify({ endpoint, data });
    if (apiCache.has(cacheKey)) {
        return apiCache.get(cacheKey);
    }

    try {
        const token = await getAccessToken();

        const response = await fetch(`${DROPBOX_API_BASE}${endpoint}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const error = await response.json();

            // Handle Expired Token
            if (response.status === 401 && error.error && error.error['.tag'] === 'expired_access_token') {
                if (retryCount < 1 && DROPBOX_REFRESH_TOKEN) {
                    console.log('⚠️ Token expired in request, refreshing...');
                    await refreshAccessToken(); // Force refresh
                    return dropboxApiCall(endpoint, data, retryCount + 1); // Retry
                }
            }

            throw new Error(error.error_summary || 'API Error');
        }

        const result = await response.json();
        apiCache.set(cacheKey, result);
        return result;
    } catch (error) {
        console.error('Dropbox API Error:', error);
        throw error;
    }
}

/**
 * List files and folders in a path
 */
async function listFolder(path = ROOT_FOLDER) {
    return dropboxApiCall('/files/list_folder', {
        path: path,
        recursive: false,
        include_media_info: false,
        include_deleted: false,
        include_has_explicit_shared_members: false,
        include_mounted_folders: true,
        limit: 2000
    });
}

/**
 * List all files recursively
 */
async function listFolderRecursive(path = ROOT_FOLDER) {
    const result = await dropboxApiCall('/files/list_folder', {
        path: path,
        recursive: true,
        include_media_info: false,
        include_deleted: false,
        limit: 2000
    });

    let entries = result.entries;
    let cursor = result.cursor;

    // Continue if there are more entries
    while (result.has_more) {
        const more = await dropboxApiCall('/files/list_folder/continue', { cursor });
        entries = entries.concat(more.entries);
        cursor = more.cursor;
        if (!more.has_more) break;
    }

    return entries;
}

/**
 * Get or create a shared link for a file
 */
async function getSharedLink(path) {
    try {
        // Try to get existing shared links
        const existing = await dropboxApiCall('/sharing/list_shared_links', {
            path: path,
            direct_only: true
        });

        if (existing.links && existing.links.length > 0) {
            return existing.links[0].url;
        }

        // Create new shared link
        const result = await dropboxApiCall('/sharing/create_shared_link_with_settings', {
            path: path,
            settings: {
                requested_visibility: 'public',
                audience: 'public',
                access: 'viewer'
            }
        });
        return result.url;
    } catch (error) {
        // If link already exists, try to extract from error
        if (error.message && error.message.includes('shared_link_already_exists')) {
            const existing = await dropboxApiCall('/sharing/list_shared_links', {
                path: path,
                direct_only: true
            });
            if (existing.links && existing.links.length > 0) {
                return existing.links[0].url;
            }
        }
        console.error('Error getting shared link:', error);
        return null;
    }
}

/**
 * Convert Dropbox shared link to direct preview link
 */
function getPreviewUrl(sharedLink) {
    if (!sharedLink) return '#';
    // Convert dl=0 to dl=0 (keep for preview) or raw=1 for direct download
    return sharedLink.replace('?dl=0', '?dl=0');
}

// ===================================
// File Categorization
// ===================================

/**
 * Categorize file based on its path and name
 */
function categorizeFile(entry) {
    const path = entry.path_lower;
    const name = entry.name.toLowerCase();

    // Determine category based on path or filename
    if (path.includes('/concours/') || path.includes('concours')) {
        if (name.includes('corrig') || name.includes('correction')) {
            return 'corriges';
        }
        return 'examens';
    }
    if (name.includes('corrig') || name.includes('correction') || name.includes('solution')) {
        return 'corriges';
    }
    if (name.includes('examen') || name.includes('sujet') || name.includes('concours')) {
        return 'examens';
    }
    if (name.includes('exercice') || name.includes('td') || name.includes('tp') || name.includes('serie')) {
        return 'exercices';
    }
    if (name.includes('cours') || name.includes('chapitre') || name.includes('lecon')) {
        return 'cours';
    }

    // Default to cours
    return 'cours';
}

/**
 * Extract discipline from path
 */
function extractDiscipline(entry) {
    const path = entry.path_lower;

    if (path.includes('math')) return 'Mathématiques';
    if (path.includes('physique') || path.includes('phys')) return 'Physique';
    if (path.includes('informatique') || path.includes('info')) return 'Informatique';
    if (path.includes('electron')) return 'Électronique';
    if (path.includes('automat')) return 'Automatique';
    if (path.includes('gestion')) return 'Gestion';
    if (path.includes('francais') || path.includes('français')) return 'Français';
    if (path.includes('anglais') || path.includes('english')) return 'Anglais';

    return 'Général';
}

// ===================================
// UI Functions
// ===================================

/**
 * Create file card HTML - opens in modal preview
 */
function createFileCard(file, sharedLink) {
    const name = file.name;
    const size = file.size ? formatBytes(file.size) : '';
    const category = categorizeFile(file);
    const discipline = extractDiscipline(file);

    // Convert to embeddable URL for iframe
    const embedUrl = sharedLink ? sharedLink.replace('?dl=0', '?raw=1') : '#';

    const categoryColors = {
        'cours': '#3b82f6',
        'examens': '#ef4444',
        'exercices': '#f59e0b',
        'corriges': '#10b981'
    };

    const categoryLabels = {
        'cours': 'Cours',
        'examens': 'Examen',
        'exercices': 'Exercice',
        'corriges': 'Corrigé'
    };

    return `
        <div class="file-card" style="--card-color: ${categoryColors[category]}" onclick="openPdfModal('${encodeURIComponent(name)}', '${embedUrl}', '${sharedLink || '#'}')">
            <div class="file-icon pdf">📄</div>
            <div class="file-info">
                <div class="file-name" title="${name}">${name}</div>
                <div class="file-meta">
                    <span class="file-category" style="background: ${categoryColors[category]}20; color: ${categoryColors[category]}">${categoryLabels[category]}</span>
                    <span class="file-discipline">${discipline}</span>
                    ${size ? `<span class="file-size">${size}</span>` : ''}
                </div>
            </div>
            <div class="file-arrow">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                </svg>
            </div>
        </div>
    `;
}

/**
 * Create folder card HTML
 */
function createFolderCard(folder) {
    const name = folder.name;
    const icons = {
        'concours': '📝',
        'deciplines': '📚',
        'disciplines': '📚',
        'prep': '🎯',
        'documentation': '📄',
        'default': '📁'
    };

    const icon = icons[name.toLowerCase()] || icons['default'];

    return `
        <div class="folder-card" data-path="${folder.path_display}" onclick="loadFolder('${folder.path_display}')">
            <div class="folder-icon-wrapper">
                <span class="folder-icon">${icon}</span>
            </div>
            <div class="folder-info">
                <h3>${name}</h3>
                <p>Cliquez pour explorer</p>
            </div>
            <div class="folder-arrow">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 18l6-6-6-6"/>
                </svg>
            </div>
        </div>
    `;
}

/**
 * Format bytes to human readable
 */
function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

/**
 * Show loading state
 */
function showLoading(container) {
    container.innerHTML = `
        <div class="loading-state">
            <div class="loading-spinner"></div>
            <p>Chargement des fichiers depuis Dropbox...</p>
        </div>
    `;
}

/**
 * Show error state
 */
function showError(container, message) {
    container.innerHTML = `
        <div class="error-state">
            <span class="error-icon">⚠️</span>
            <h3>Erreur de chargement</h3>
            <p>${message}</p>
            <button class="btn btn-primary" onclick="location.reload()">Réessayer</button>
        </div>
    `;
}

/**
 * Show token missing state
 */
function showTokenMissing(container) {
    container.innerHTML = `
        <div class="error-state">
            <span class="error-icon">🔑</span>
            <h3>Token Dropbox requis</h3>
            <p>Ajoutez votre token d'accès Dropbox dans le fichier <code>app.js</code></p>
            <p style="font-size: 0.9rem; color: var(--gray-500); margin-top: 1rem;">
                Ligne 10: <code>const DROPBOX_ACCESS_TOKEN = 'VOTRE_TOKEN_ICI';</code>
            </p>
        </div>
    `;
}

// ===================================
// PDF Modal Preview (PDF.js)
// ===================================

let pdfDoc = null;
let scale = 1.5;
let pageRendering = false;

/**
 * Get direct download URL for CORS access
 */
function getDirectDownloadUrl(sharedLink) {
    if (!sharedLink) return '';
    // Replace www.dropbox.com with dl.dropboxusercontent.com for CORS access
    let url = sharedLink.replace('www.dropbox.com', 'dl.dropboxusercontent.com');
    url = url.replace('?dl=0', '');
    url = url.replace('&dl=0', '');
    return url;
}

/**
 * Create modal HTML if it doesn't exist
 */
function createModalIfNeeded() {
    if (document.getElementById('pdf-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'pdf-modal';
    modal.className = 'pdf-modal';
    modal.innerHTML = `
        <div class="pdf-modal-overlay" onclick="closePdfModal()"></div>
        <div class="pdf-modal-content">
            <div class="pdf-modal-header">
                <h3 class="pdf-modal-title">Document</h3>
                <div class="pdf-modal-controls">
                    <span class="pdf-info"><span id="page_count">0</span> pages</span>
                    <div class="zoom-controls">
                        <button class="pdf-control-btn" onclick="onZoomOut()" title="Zoom Arrière"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg></button>
                        <button class="pdf-control-btn" onclick="onZoomIn()" title="Zoom Avant"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg></button>
                    </div>
                </div>
                <div class="pdf-modal-actions">
                    <a href="#" class="pdf-modal-btn" id="pdf-open-new" target="_blank" title="Ouvrir dans Dropbox">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                            <polyline points="15,3 21,3 21,9"/>
                            <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                    </a>
                    <button class="pdf-modal-btn pdf-modal-close" onclick="closePdfModal()" title="Fermer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="pdf-modal-body" id="pdf-container">
                <div class="pdf-loading">
                    <div class="loading-spinner"></div>
                    <p>Chargement du document...</p>
                </div>
                <div class="canvas-container" id="canvas-container">
                    <!-- Canvases will be injected here -->
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

/**
 * Render all pages
 */
async function renderAllPages() {
    const container = document.getElementById('canvas-container');
    container.innerHTML = ''; // Clear existing

    if (!pdfDoc) return;

    for (let num = 1; num <= pdfDoc.numPages; num++) {
        // Create canvas for this page
        const canvas = document.createElement('canvas');
        canvas.id = `page-${num}`;
        canvas.className = 'pdf-page';
        container.appendChild(canvas);

        try {
            const page = await pdfDoc.getPage(num);
            const viewport = page.getViewport({ scale: scale });
            canvas.height = viewport.height;
            canvas.width = viewport.width;

            const renderContext = {
                canvasContext: canvas.getContext('2d'),
                viewport: viewport
            };

            await page.render(renderContext).promise;
        } catch (error) {
            console.error(`Error rendering page ${num}:`, error);
        }
    }
}

/**
 * Zoom In
 */
function onZoomIn() {
    scale += 0.25;
    renderAllPages();
}

/**
 * Zoom Out
 */
function onZoomOut() {
    scale = Math.max(0.5, scale - 0.25);
    renderAllPages();
}

/**
 * Open PDF in modal with PDF.js
 */
function openPdfModal(fileName, dropboxUrl) {
    createModalIfNeeded();

    const modal = document.getElementById('pdf-modal');
    const title = document.querySelector('.pdf-modal-title');
    const openNewBtn = document.getElementById('pdf-open-new');
    const loading = document.querySelector('.pdf-loading');
    const container = document.getElementById('canvas-container');

    // Reset state
    pdfDoc = null;
    scale = 1.25; // Good default size
    container.innerHTML = '';

    // Setup UI
    title.textContent = decodeURIComponent(fileName);
    openNewBtn.href = dropboxUrl;
    loading.style.display = 'flex';
    container.style.display = 'none';

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Get direct URL
    const directUrl = getDirectDownloadUrl(dropboxUrl);

    // Load PDF
    pdfjsLib.getDocument(directUrl).promise.then(async function (pdfDoc_) {
        pdfDoc = pdfDoc_;
        document.getElementById('page_count').textContent = pdfDoc.numPages;

        loading.style.display = 'none';
        container.style.display = 'flex';

        await renderAllPages();
    }).catch(function (error) {
        console.error('Error loading PDF:', error);
        loading.innerHTML = `
            <span style="font-size: 2rem">⚠️</span>
            <p>Erreur de chargement du PDF</p>
            <p style="font-size: 0.8rem; opacity: 0.7">${error.message}</p>
            <a href="${dropboxUrl}" target="_blank" class="btn btn-primary" style="margin-top: 1rem">Ouvrir dans Dropbox</a>
        `;
    });
}

/**
 * Close PDF modal
 */
function closePdfModal() {
    const modal = document.getElementById('pdf-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePdfModal();
    }
});

// ===================================
// Main Application
// ===================================

let currentPath = ROOT_FOLDER;
let allFiles = [];

/**
 * Load and display folder contents
 */
async function loadFolder(path = ROOT_FOLDER) {
    currentPath = path;
    const foldersGrid = document.getElementById('folders-grid');
    const filesGrid = document.getElementById('files-grid');
    const breadcrumb = document.getElementById('breadcrumb');

    // Check if token is set
    if (currentAccessToken === 'VOTRE_TOKEN_ICI' && !DROPBOX_REFRESH_TOKEN) {
        if (foldersGrid) showTokenMissing(foldersGrid);
        return;
    }

    // Show loading
    if (foldersGrid) showLoading(foldersGrid);

    try {
        // Fetch folder contents
        const result = await listFolder(path);
        const entries = result.entries;

        // Separate folders and files
        const folders = entries.filter(e => e['.tag'] === 'folder');
        const files = entries.filter(e => e['.tag'] === 'file' && e.name.toLowerCase().endsWith('.pdf'));

        // Update breadcrumb
        if (breadcrumb) {
            const pathParts = path.split('/').filter(p => p);
            let breadcrumbHtml = `<a href="#" onclick="loadFolder('${ROOT_FOLDER}'); return false;">🏠 Accueil</a>`;
            let currentPathBuilder = '';

            pathParts.forEach((part, index) => {
                currentPathBuilder += '/' + part;
                if (index === pathParts.length - 1) {
                    breadcrumbHtml += ` <span class="separator">/</span> <span class="current">${part}</span>`;
                } else {
                    breadcrumbHtml += ` <span class="separator">/</span> <a href="#" onclick="loadFolder('${currentPathBuilder}'); return false;">${part}</a>`;
                }
            });

            breadcrumb.innerHTML = breadcrumbHtml;
        }

        // Render folders
        if (foldersGrid && folders.length > 0) {
            foldersGrid.innerHTML = folders.map(createFolderCard).join('');
        } else if (foldersGrid && folders.length === 0) {
            foldersGrid.innerHTML = '';
        }

        // Get shared links for files and render
        if (filesGrid && files.length > 0) {
            filesGrid.innerHTML = '<div class="loading-state"><div class="loading-spinner"></div><p>Génération des liens...</p></div>';

            const fileCards = await Promise.all(files.map(async (file) => {
                const link = await getSharedLink(file.path_display);
                return createFileCard(file, link);
            }));

            filesGrid.innerHTML = fileCards.join('');
        } else if (filesGrid) {
            filesGrid.innerHTML = files.length === 0 && folders.length === 0
                ? '<p class="empty-state">Aucun fichier PDF dans ce dossier</p>'
                : '';
        }

        // Initialize animations
        initScrollAnimations();

    } catch (error) {
        console.error('Error loading folder:', error);
        if (foldersGrid) showError(foldersGrid, error.message);
    }
}

/**
 * Load all files for search/filter
 */
async function loadAllFiles() {
    if (currentAccessToken === 'VOTRE_TOKEN_ICI' && !DROPBOX_REFRESH_TOKEN) return;

    try {
        const entries = await listFolderRecursive(ROOT_FOLDER);
        allFiles = entries.filter(e => e['.tag'] === 'file' && e.name.toLowerCase().endsWith('.pdf'));
        console.log(`Loaded ${allFiles.length} PDF files`);
    } catch (error) {
        console.error('Error loading all files:', error);
    }
}

/**
 * Filter and display files by category
 */
async function filterByCategory(category) {
    const filesGrid = document.getElementById('files-grid');
    const foldersGrid = document.getElementById('folders-grid');
    if (!filesGrid) return;

    // Hide folders when filtering
    if (foldersGrid) foldersGrid.innerHTML = '';

    showLoading(filesGrid);

    if (allFiles.length === 0) {
        await loadAllFiles();
    }

    const filtered = allFiles.filter(file => categorizeFile(file) === category);

    if (filtered.length === 0) {
        filesGrid.innerHTML = '<p class="empty-state">Aucun fichier dans cette catégorie</p>';
        return;
    }

    const fileCards = await Promise.all(filtered.slice(0, 50).map(async (file) => {
        const link = await getSharedLink(file.path_display);
        return createFileCard(file, link);
    }));

    filesGrid.innerHTML = fileCards.join('');
    initScrollAnimations();
}

// ===================================
// Animation Functions
// ===================================

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.folder-card, .file-card').forEach(el => {
        observer.observe(el);
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                window.scrollTo({
                    top: target.offsetTop - navHeight - 20,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(3, 7, 18, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(3, 7, 18, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// ===================================
// Initialization
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Revision Technologue - Dropbox API Integration');

    // Initialize UI features
    initSmoothScroll();
    initNavbarScroll();
    initMobileMenu(); // Add mobile menu

    // Load initial folder
    loadFolder(ROOT_FOLDER);

    // Pre-load all files for filtering (in background)
    setTimeout(loadAllFiles, 2000);
});

function initMobileMenu() {
    const btn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav-links');

    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
        nav.classList.toggle('active');
        // Animate hamburger lines
        const spans = btn.querySelectorAll('span');
        if (nav.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            const spans = btn.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// Make functions available globally
window.loadFolder = loadFolder;
window.filterByCategory = filterByCategory;
window.openPdfModal = openPdfModal;
window.closePdfModal = closePdfModal;
window.onZoomIn = onZoomIn;
window.onZoomOut = onZoomOut;
