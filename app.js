// Enhanced LinkedIn Sales Automation Tool - JavaScript

// Application state
let currentUser = null;
let currentPage = 'landing';
let selectedProspect = null;
let selectedCampaign = null;
let isDemoMode = false;
let confirmCallback = null;
let currentAnalyticsPeriod = 'daily';
let charts = {};

// Enhanced application data with full sample data
let appData = {
  campaigns: [
    {
      id: 1,
      name: "Q4 SaaS Outreach",
      targetIndustry: "SaaS",
      targetRoles: ["CTO", "Head of Engineering"],
      companySize: "50-200",
      region: "North America",
      brandVoice: "friendly",
      productService: "AI-powered development tools that help engineering teams ship faster with automated code reviews and deployment pipelines",
      outreachGoals: ["book demo", "schedule call"],
      status: "active",
      created: "2025-08-25",
      prospects: 24,
      contacted: 18,
      responded: 7,
      responseRate: 38.9,
      budget: 5000,
      spent: 1850,
      conversionRate: 16.7,
      avgResponseTime: "2.3 days"
    },
    {
      id: 2,
      name: "Healthcare Tech Push", 
      targetIndustry: "Healthcare",
      targetRoles: ["Chief Technology Officer", "IT Director"],
      companySize: "200-1000",
      region: "Global",
      brandVoice: "formal",
      productService: "HIPAA-compliant healthcare management platform with advanced patient data analytics",
      outreachGoals: ["book demo"],
      status: "active",
      created: "2025-08-20",
      prospects: 15,
      contacted: 12,
      responded: 3,
      responseRate: 25.0,
      budget: 3000,
      spent: 1200,
      conversionRate: 12.5,
      avgResponseTime: "4.1 days"
    },
    {
      id: 3,
      name: "Fintech Innovation Drive",
      targetIndustry: "FinTech", 
      targetRoles: ["VP of Engineering", "Technical Lead"],
      companySize: "100-500",
      region: "Europe",
      brandVoice: "enthusiastic",
      productService: "Blockchain infrastructure for financial services with real-time transaction processing",
      outreachGoals: ["schedule call", "network"],
      status: "paused",
      created: "2025-08-15",
      prospects: 31,
      contacted: 25,
      responded: 12,
      responseRate: 48.0,
      budget: 7500,
      spent: 4200,
      conversionRate: 22.6,
      avgResponseTime: "1.8 days"
    },
    {
      id: 4,
      name: "EdTech Expansion",
      targetIndustry: "EdTech",
      targetRoles: ["Head of Product", "Engineering Manager"],
      companySize: "50-200",
      region: "Asia Pacific",
      brandVoice: "friendly",
      productService: "AI-powered learning management system with personalized student analytics",
      outreachGoals: ["book demo", "feedback"],
      status: "completed",
      created: "2025-08-10",
      prospects: 19,
      contacted: 19,
      responded: 9,
      responseRate: 47.4,
      budget: 2500,
      spent: 2500,
      conversionRate: 31.6,
      avgResponseTime: "2.1 days"
    }
  ],
  prospects: [
    {
      id: 1,
      campaignId: 1,
      name: "Sarah Johnson",
      title: "Head of Engineering",
      company: "TechStartup Inc",
      linkedinUrl: "https://linkedin.com/in/sarahjohnson",
      status: "contacted",
      analysis: {
        background: "Senior engineering leader with 8+ years experience in scaling tech teams from 5 to 50+ engineers",
        interests: ["DevOps", "Team Leadership", "Product Development", "CI/CD", "Code Quality"],
        painPoints: ["Technical debt", "Developer productivity", "Team scaling", "Deployment bottlenecks"],
        communicationStyle: "Professional but approachable, values data-driven decisions",
        bestApproach: "Focus on team efficiency metrics and concrete productivity improvements"
      },
      lastContact: "2025-08-28",
      engagementScore: 85,
      contactAttempts: 2,
      responseTime: "24 hours"
    },
    {
      id: 2,
      campaignId: 1,
      name: "Michael Chen",
      title: "CTO",
      company: "InnovateNow",
      linkedinUrl: "https://linkedin.com/in/michaelchen",
      status: "pending",
      analysis: {
        background: "Technical leader focused on AI and machine learning implementations with 12+ years experience",
        interests: ["Artificial Intelligence", "Cloud Architecture", "Innovation", "Technical Strategy"],
        painPoints: ["Legacy system modernization", "AI integration complexity", "Technical debt management"],
        communicationStyle: "Data-driven and analytical, prefers detailed technical discussions",
        bestApproach: "Present concrete metrics, technical architecture, and ROI calculations"
      },
      engagementScore: 92,
      contactAttempts: 0,
      responseTime: null
    },
    {
      id: 3,
      campaignId: 2,
      name: "Dr. Emily Rodriguez",
      title: "Chief Technology Officer",
      company: "HealthTech Solutions",
      linkedinUrl: "https://linkedin.com/in/emilyrodriguez",
      status: "responded",
      analysis: {
        background: "Healthcare technology leader with focus on patient care systems and 15+ years in healthcare IT",
        interests: ["Healthcare Innovation", "Patient Safety", "Compliance", "Data Security", "Interoperability"],
        painPoints: ["HIPAA compliance complexity", "System integration challenges", "Data security concerns"],
        communicationStyle: "Formal and detail-oriented, emphasizes regulatory compliance",
        bestApproach: "Emphasize security, compliance certifications, and patient outcome improvements"
      },
      lastContact: "2025-08-29",
      engagementScore: 78,
      contactAttempts: 1,
      responseTime: "18 hours"
    },
    {
      id: 4,
      campaignId: 3,
      name: "Alex Thompson",
      title: "VP of Engineering",
      company: "FinanceFlow",
      linkedinUrl: "https://linkedin.com/in/alexthompson",
      status: "contacted",
      analysis: {
        background: "Fintech engineering leader specializing in high-frequency trading systems and blockchain",
        interests: ["Blockchain", "High-Performance Computing", "Financial Technology", "Security"],
        painPoints: ["Transaction processing speed", "Regulatory compliance", "System scalability"],
        communicationStyle: "Technical and direct, values innovation and cutting-edge solutions",
        bestApproach: "Focus on performance metrics, scalability, and innovative technical solutions"
      },
      lastContact: "2025-08-26",
      engagementScore: 89,
      contactAttempts: 3,
      responseTime: "8 hours"
    }
  ],
  analytics: {
    totalCampaigns: 4,
    activeCampaigns: 2,
    pausedCampaigns: 1,
    completedCampaigns: 1,
    totalProspects: 89,
    contactedProspects: 74,
    respondedProspects: 31,
    responseRate: 41.9,
    avgEngagementScore: 86,
    monthlyGrowth: 23.7,
    totalBudget: 18000,
    totalSpent: 9750,
    avgConversionRate: 20.9,
    topIndustry: "SaaS",
    bestPerformingCampaign: "Fintech Innovation Drive",
    dailyStats: [
      {"date": "2025-08-23", "prospects": 5, "contacted": 4, "responded": 2, "campaigns": 3},
      {"date": "2025-08-24", "prospects": 8, "contacted": 6, "responded": 1, "campaigns": 3},
      {"date": "2025-08-25", "prospects": 12, "contacted": 9, "responded": 4, "campaigns": 4},
      {"date": "2025-08-26", "prospects": 7, "contacted": 7, "responded": 3, "campaigns": 4},
      {"date": "2025-08-27", "prospects": 11, "contacted": 8, "responded": 5, "campaigns": 4},
      {"date": "2025-08-28", "prospects": 9, "contacted": 7, "responded": 2, "campaigns": 4},
      {"date": "2025-08-29", "prospects": 6, "contacted": 5, "responded": 3, "campaigns": 4}
    ],
    industryPerformance: [
      {"industry": "SaaS", "campaigns": 1, "responseRate": 38.9, "conversionRate": 16.7},
      {"industry": "Healthcare", "campaigns": 1, "responseRate": 25.0, "conversionRate": 12.5},
      {"industry": "FinTech", "campaigns": 1, "responseRate": 48.0, "conversionRate": 22.6},
      {"industry": "EdTech", "campaigns": 1, "responseRate": 47.4, "conversionRate": 31.6}
    ]
  },
  industries: ["SaaS", "EdTech", "FinTech", "Healthcare", "E-commerce", "Manufacturing", "Consulting", "Real Estate", "AI/ML", "Cybersecurity"],
  companySizes: ["1-50", "50-200", "200-1000", "1000-5000", "5000+"],
  regions: ["North America", "Europe", "Asia Pacific", "Global", "India", "United Kingdom", "Australia", "Latin America"],
  jobRoles: ["CEO", "CTO", "Head of Engineering", "VP of Sales", "Head of Marketing", "Product Manager", "HR Director", "Operations Manager", "Tech Lead", "Engineering Manager"],
  brandVoices: [
    {"value": "formal", "label": "Formal", "description": "Professional and structured approach"},
    {"value": "friendly", "label": "Friendly", "description": "Warm and approachable tone"}, 
    {"value": "enthusiastic", "label": "Enthusiastic", "description": "Energetic and passionate communication"}
  ],
  outreachGoals: [
    {"value": "book demo", "label": "Book a Demo", "icon": "📅"},
    {"value": "schedule call", "label": "Schedule a Call", "icon": "📞"},
    {"value": "network", "label": "Network/Connect", "icon": "🤝"},
    {"value": "recruit", "label": "Recruit Talent", "icon": "👥"},
    {"value": "feedback", "label": "Request Feedback", "icon": "💭"}
  ]
};

// Local storage utilities
function saveToStorage() {
  if (!isDemoMode) {
    try {
      localStorage.setItem('salesai_data', JSON.stringify(appData));
      localStorage.setItem('salesai_user', JSON.stringify(currentUser));
    } catch (e) {
      console.warn('Error saving to storage:', e);
    }
  }
}

function loadFromStorage() {
  try {
    const savedData = localStorage.getItem('salesai_data');
    const savedUser = localStorage.getItem('salesai_user');
    
    if (savedData) {
      appData = JSON.parse(savedData);
    }
    
    if (savedUser) {
      currentUser = JSON.parse(savedUser);
    }
  } catch (e) {
    console.warn('Error loading from storage:', e);
  }
}

// Utility functions
function showLoading() {
  const loadingOverlay = document.getElementById('loadingOverlay');
  if (loadingOverlay) {
    loadingOverlay.classList.remove('hidden');
  }
}

function hideLoading() {
  const loadingOverlay = document.getElementById('loadingOverlay');
  if (loadingOverlay) {
    loadingOverlay.classList.add('hidden');
  }
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const toastMessage = toast?.querySelector('.toast-message');
  
  if (toastMessage) {
    toastMessage.textContent = message;
    toast.className = `toast toast--${type}`;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 3000);
  }
}

function showConfirmModal(title, message, callback) {
  const modal = document.getElementById('confirmModal');
  const titleEl = document.getElementById('confirmTitle');
  const messageEl = document.getElementById('confirmMessage');
  
  if (titleEl) titleEl.textContent = title;
  if (messageEl) messageEl.textContent = message;
  
  confirmCallback = callback;
  
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function hideConfirmModal() {
  const modal = document.getElementById('confirmModal');
  if (modal) {
    modal.classList.add('hidden');
  }
  confirmCallback = null;
}

function showPage(pageId) {
  console.log('Showing page:', pageId);
  
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.add('hidden');
  });
  
  // Show selected page
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.remove('hidden');
    currentPage = pageId.replace('Page', '');
  } else {
    console.warn('Page not found:', pageId);
  }
  
  // Update navigation
  updateNavigation();
}

function updateNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === currentPage) {
      link.classList.add('active');
    }
  });
  
  // Show/hide auth elements based on user state
  const authButtons = document.querySelectorAll('#loginBtn, #signupBtn');
  const userMenu = document.getElementById('userMenu');
  const protectedNavs = document.querySelectorAll('[data-page="dashboard"], [data-page="campaigns"], [data-page="analytics"], [data-page="prospects"]');
  
  if (currentUser || isDemoMode) {
    authButtons.forEach(btn => btn.classList.add('hidden'));
    if (userMenu) userMenu.classList.remove('hidden');
    protectedNavs.forEach(nav => nav.classList.remove('hidden'));
  } else {
    authButtons.forEach(btn => btn.classList.remove('hidden'));
    if (userMenu) userMenu.classList.add('hidden');
    protectedNavs.forEach(nav => nav.classList.add('hidden'));
  }
  
  // Update user name
  const userName = document.querySelector('.user-name');
  if (userName && currentUser) {
    userName.textContent = currentUser.name;
  } else if (userName && isDemoMode) {
    userName.textContent = 'Demo User';
  }
}

function toggleDemoMode(enable) {
  console.log('Toggle demo mode:', enable);
  isDemoMode = enable;
  const demoBanner = document.getElementById('demoBanner');
  
  if (enable) {
    if (demoBanner) demoBanner.classList.remove('hidden');
    resetDemoData();
    showToast('Demo mode activated! Explore all features with sample data.');
  } else {
    if (demoBanner) demoBanner.classList.add('hidden');
    loadFromStorage();
    showToast('Demo mode deactivated.');
  }
  
  updateNavigation();
}

function resetDemoData() {
  // Reset data to original demo state - ensures demo data persists during session
  appData.campaigns = appData.campaigns.map(campaign => ({ ...campaign }));
}

// Authentication functions
function simulateLogin(email, password) {
  console.log('Simulating login for:', email);
  showLoading();
  
  setTimeout(() => {
    hideLoading();
    currentUser = { name: 'John Doe', email: email };
    toggleDemoMode(false);
    showToast('Successfully logged in!');
    showPage('dashboardPage');
    loadDashboard();
    saveToStorage();
  }, 1500);
}

function simulateSignup(name, email, password) {
  console.log('Simulating signup for:', name, email);
  showLoading();
  
  setTimeout(() => {
    hideLoading();
    currentUser = { name: name, email: email };
    toggleDemoMode(false);
    showToast('Account created successfully!');
    showPage('dashboardPage');
    loadDashboard();
    saveToStorage();
  }, 1500);
}

function startDemo() {
  console.log('Starting demo mode');
  toggleDemoMode(true);
  showPage('dashboardPage');
  loadDashboard();
}

function logout() {
  currentUser = null;
  toggleDemoMode(false);
  try {
    localStorage.removeItem('salesai_user');
  } catch (e) {
    console.warn('Error removing user from storage:', e);
  }
  showPage('landingPage');
  showToast('Logged out successfully');
}

// Dashboard functions
function loadDashboard() {
  console.log('Loading dashboard');
  updateStats();
  loadCampaignsList();
  setTimeout(createDashboardChart, 100); // Small delay to ensure DOM is ready
}

function updateStats() {
  const totalCampaigns = appData.campaigns.length;
  const activeCampaigns = appData.campaigns.filter(c => c.status === 'active').length;
  const totalProspects = appData.campaigns.reduce((sum, campaign) => sum + campaign.prospects, 0);
  const totalContacted = appData.campaigns.reduce((sum, campaign) => sum + campaign.contacted, 0);
  const totalResponded = appData.campaigns.reduce((sum, campaign) => sum + campaign.responded, 0);
  const responseRate = totalContacted > 0 ? ((totalResponded / totalContacted) * 100).toFixed(1) : 0;
  
  const elements = {
    totalCampaigns: document.getElementById('totalCampaigns'),
    totalProspects: document.getElementById('totalProspects'),
    totalContacted: document.getElementById('totalContacted'),
    responseRate: document.getElementById('responseRate')
  };
  
  if (elements.totalCampaigns) elements.totalCampaigns.textContent = totalCampaigns;
  if (elements.totalProspects) elements.totalProspects.textContent = totalProspects;
  if (elements.totalContacted) elements.totalContacted.textContent = totalContacted;
  if (elements.responseRate) elements.responseRate.textContent = responseRate + '%';
}

function loadCampaignsList() {
  const campaignsList = document.getElementById('campaignsList');
  if (!campaignsList) return;
  
  if (appData.campaigns.length === 0) {
    campaignsList.innerHTML = '<p>No campaigns yet. Create your first campaign to get started!</p>';
    return;
  }
  
  const searchTerm = document.getElementById('campaignSearch')?.value.toLowerCase() || '';
  const filteredCampaigns = appData.campaigns.filter(campaign => 
    campaign.name.toLowerCase().includes(searchTerm) ||
    campaign.targetIndustry.toLowerCase().includes(searchTerm)
  );
  
  campaignsList.innerHTML = filteredCampaigns.map(campaign => `
    <div class="campaign-item">
      <div class="campaign-info">
        <h4>${campaign.name}</h4>
        <div class="campaign-meta">
          ${campaign.targetIndustry} • ${campaign.region} • Created ${new Date(campaign.created).toLocaleDateString()}
          <span class="status status--${getStatusClass(campaign.status)}">${campaign.status}</span>
        </div>
      </div>
      <div class="campaign-stats">
        <div class="campaign-stat">
          <strong>${campaign.prospects}</strong>
          Prospects
        </div>
        <div class="campaign-stat">
          <strong>${campaign.contacted}</strong>
          Contacted
        </div>
        <div class="campaign-stat">
          <strong>${campaign.responded}</strong>
          Responded
        </div>
        <div class="campaign-stat">
          <strong>${campaign.responseRate}%</strong>
          Response Rate
        </div>
      </div>
      <div class="campaign-actions">
        <button class="btn btn--outline btn--sm" onclick="editCampaign(${campaign.id})">Edit</button>
        <button class="btn btn--outline btn--sm" onclick="toggleCampaignStatus(${campaign.id})">${campaign.status === 'active' ? 'Pause' : 'Activate'}</button>
      </div>
    </div>
  `).join('');
}

function createDashboardChart() {
  const ctx = document.getElementById('dashboardChart');
  if (!ctx || !window.Chart) return;
  
  // Destroy existing chart
  if (charts.dashboard) {
    charts.dashboard.destroy();
  }
  
  const dailyStats = appData.analytics.dailyStats;
  
  try {
    charts.dashboard = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dailyStats.map(stat => new Date(stat.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
        datasets: [
          {
            label: 'Prospects Added',
            data: dailyStats.map(stat => stat.prospects),
            borderColor: '#1FB8CD',
            backgroundColor: 'rgba(31, 184, 205, 0.1)',
            tension: 0.4
          },
          {
            label: 'Contacted',
            data: dailyStats.map(stat => stat.contacted),
            borderColor: '#FFC185',
            backgroundColor: 'rgba(255, 193, 133, 0.1)',
            tension: 0.4
          },
          {
            label: 'Responded',
            data: dailyStats.map(stat => stat.responded),
            borderColor: '#B4413C',
            backgroundColor: 'rgba(180, 65, 60, 0.1)',
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  } catch (error) {
    console.warn('Error creating dashboard chart:', error);
  }
}

// Campaign management functions
function loadCampaignsPage() {
  console.log('Loading campaigns page');
  displayCampaigns();
}

function displayCampaigns() {
  const campaignsGrid = document.getElementById('campaignsGrid');
  if (!campaignsGrid) return;
  
  const searchTerm = document.getElementById('campaignsSearch')?.value.toLowerCase() || '';
  const statusFilter = document.getElementById('campaignsStatusFilter')?.value || '';
  
  let filteredCampaigns = appData.campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm) ||
                         campaign.targetIndustry.toLowerCase().includes(searchTerm);
    const matchesStatus = !statusFilter || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  
  if (filteredCampaigns.length === 0) {
    campaignsGrid.innerHTML = '<p>No campaigns found. Create your first campaign to get started!</p>';
    return;
  }
  
  campaignsGrid.innerHTML = filteredCampaigns.map(campaign => `
    <div class="campaign-card">
      <div class="campaign-card__header">
        <div>
          <h3 class="campaign-card__title">${campaign.name}</h3>
          <div class="campaign-card__meta">
            ${campaign.targetIndustry} • ${campaign.region} • ${new Date(campaign.created).toLocaleDateString()}
          </div>
        </div>
        <span class="status status--${getStatusClass(campaign.status)}">${campaign.status}</span>
      </div>
      
      <div class="campaign-card__metrics">
        <div class="metric">
          <div class="metric__value">${campaign.prospects}</div>
          <div class="metric__label">Prospects</div>
        </div>
        <div class="metric">
          <div class="metric__value">${campaign.responseRate}%</div>
          <div class="metric__label">Response Rate</div>
        </div>
        <div class="metric">
          <div class="metric__value">$${campaign.spent}</div>
          <div class="metric__label">Spent</div>
        </div>
      </div>
      
      <div class="prospect-analysis">
        <p><strong>Target:</strong> ${campaign.targetRoles.join(', ')} in ${campaign.companySize} companies</p>
        <p><strong>Goals:</strong> ${campaign.outreachGoals.join(', ')}</p>
      </div>
      
      <div class="campaign-actions">
        <button class="btn btn--outline btn--sm" onclick="editCampaign(${campaign.id})">Edit</button>
        <button class="btn btn--outline btn--sm" onclick="toggleCampaignStatus(${campaign.id})">${campaign.status === 'active' ? 'Pause' : 'Activate'}</button>
        <button class="btn btn--outline btn--sm btn--danger" onclick="deleteCampaign(${campaign.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

function initializeCampaignForm(campaign = null) {
  console.log('Initializing campaign form with:', campaign);
  
  // Always populate form options first
  populateFormOptions();
  
  if (campaign) {
    document.getElementById('campaignFormTitle').textContent = 'Edit Campaign';
    document.getElementById('saveCampaignBtn').textContent = 'Update Campaign';
    document.getElementById('deleteCampaignBtn').classList.remove('hidden');
    document.getElementById('campaignId').value = campaign.id;
    
    // Populate form fields
    setTimeout(() => {
      const nameInput = document.querySelector('input[name="name"]');
      const industrySelect = document.querySelector('select[name="targetIndustry"]');
      const companySizeSelect = document.querySelector('select[name="companySize"]');
      const regionSelect = document.querySelector('select[name="region"]');
      const budgetInput = document.querySelector('input[name="budget"]');
      const productServiceTextarea = document.querySelector('textarea[name="productService"]');
      
      if (nameInput) nameInput.value = campaign.name;
      if (industrySelect) industrySelect.value = campaign.targetIndustry;
      if (companySizeSelect) companySizeSelect.value = campaign.companySize;
      if (regionSelect) regionSelect.value = campaign.region;
      if (budgetInput) budgetInput.value = campaign.budget || '';
      if (productServiceTextarea) productServiceTextarea.value = campaign.productService;
      
      // Set target roles
      campaign.targetRoles.forEach(role => {
        const checkbox = document.querySelector(`input[name="targetRoles"][value="${role}"]`);
        if (checkbox) checkbox.checked = true;
      });
      
      // Set brand voice
      const voiceRadio = document.querySelector(`input[name="brandVoice"][value="${campaign.brandVoice}"]`);
      if (voiceRadio) voiceRadio.checked = true;
      
      // Set outreach goals
      campaign.outreachGoals.forEach(goal => {
        const checkbox = document.querySelector(`input[name="outreachGoals"][value="${goal}"]`);
        if (checkbox) checkbox.checked = true;
      });
    }, 100);
  } else {
    document.getElementById('campaignFormTitle').textContent = 'Create New Campaign';
    document.getElementById('saveCampaignBtn').textContent = 'Create Campaign';
    document.getElementById('deleteCampaignBtn').classList.add('hidden');
    document.getElementById('campaignId').value = '';
    
    // Clear form
    setTimeout(() => {
      const form = document.getElementById('campaignForm');
      if (form) {
        form.reset();
        // Re-populate dropdowns after reset
        populateFormOptions();
      }
    }, 50);
  }
}

function populateFormOptions() {
  console.log('Populating form options');
  
  // Populate industries
  const industrySelect = document.querySelector('select[name="targetIndustry"]');
  if (industrySelect) {
    industrySelect.innerHTML = '<option value="">Select Industry</option>' +
      appData.industries.map(industry => `<option value="${industry}">${industry}</option>`).join('');
    console.log('Industry select populated with', appData.industries.length, 'options');
  }
  
  // Populate company sizes
  const companySizeSelect = document.querySelector('select[name="companySize"]');
  if (companySizeSelect) {
    companySizeSelect.innerHTML = '<option value="">Select Size</option>' +
      appData.companySizes.map(size => `<option value="${size}">${size}</option>`).join('');
    console.log('Company size select populated with', appData.companySizes.length, 'options');
  }
  
  // Populate regions
  const regionSelect = document.querySelector('select[name="region"]');
  if (regionSelect) {
    regionSelect.innerHTML = '<option value="">Select Region</option>' +
      appData.regions.map(region => `<option value="${region}">${region}</option>`).join('');
    console.log('Region select populated with', appData.regions.length, 'options');
  }
  
  // Populate target roles
  const targetRolesDiv = document.getElementById('targetRoles');
  if (targetRolesDiv) {
    targetRolesDiv.innerHTML = appData.jobRoles.map(role => `
      <div class="checkbox-item">
        <input type="checkbox" id="role-${role.replace(/\s+/g, '-')}" name="targetRoles" value="${role}">
        <label for="role-${role.replace(/\s+/g, '-')}">${role}</label>
      </div>
    `).join('');
    console.log('Target roles populated with', appData.jobRoles.length, 'options');
  }
  
  // Populate brand voice
  const brandVoiceDiv = document.getElementById('brandVoice');
  if (brandVoiceDiv) {
    brandVoiceDiv.innerHTML = appData.brandVoices.map(voice => `
      <div class="radio-item">
        <input type="radio" id="voice-${voice.value}" name="brandVoice" value="${voice.value}">
        <label for="voice-${voice.value}">${voice.label}</label>
        <small style="display: block; color: var(--color-text-secondary); margin-top: 4px;">${voice.description}</small>
      </div>
    `).join('');
    console.log('Brand voice populated with', appData.brandVoices.length, 'options');
  }
  
  // Populate outreach goals
  const outreachGoalsDiv = document.getElementById('outreachGoals');
  if (outreachGoalsDiv) {
    outreachGoalsDiv.innerHTML = appData.outreachGoals.map(goal => `
      <div class="checkbox-item">
        <input type="checkbox" id="goal-${goal.value}" name="outreachGoals" value="${goal.value}">
        <label for="goal-${goal.value}">${goal.icon} ${goal.label}</label>
      </div>
    `).join('');
    console.log('Outreach goals populated with', appData.outreachGoals.length, 'options');
  }
}

function saveCampaign(formData) {
  showLoading();
  
  setTimeout(() => {
    const campaignId = formData.get('campaignId');
    const isEditing = !!campaignId;
    
    const campaignData = {
      id: isEditing ? parseInt(campaignId) : Date.now(),
      name: formData.get('name'),
      targetIndustry: formData.get('targetIndustry'),
      targetRoles: formData.getAll('targetRoles'),
      companySize: formData.get('companySize'),
      region: formData.get('region'),
      brandVoice: formData.get('brandVoice'),
      productService: formData.get('productService'),
      outreachGoals: formData.getAll('outreachGoals'),
      budget: parseInt(formData.get('budget')) || 0,
      status: 'active',
      created: isEditing ? appData.campaigns.find(c => c.id === parseInt(campaignId)).created : new Date().toISOString().split('T')[0],
      prospects: isEditing ? appData.campaigns.find(c => c.id === parseInt(campaignId)).prospects : 0,
      contacted: isEditing ? appData.campaigns.find(c => c.id === parseInt(campaignId)).contacted : 0,
      responded: isEditing ? appData.campaigns.find(c => c.id === parseInt(campaignId)).responded : 0,
      responseRate: isEditing ? appData.campaigns.find(c => c.id === parseInt(campaignId)).responseRate : 0,
      spent: isEditing ? appData.campaigns.find(c => c.id === parseInt(campaignId)).spent : 0,
      conversionRate: isEditing ? appData.campaigns.find(c => c.id === parseInt(campaignId)).conversionRate : 0,
      avgResponseTime: isEditing ? appData.campaigns.find(c => c.id === parseInt(campaignId)).avgResponseTime : '0 days'
    };
    
    if (isEditing) {
      const index = appData.campaigns.findIndex(c => c.id === parseInt(campaignId));
      if (index !== -1) {
        appData.campaigns[index] = campaignData;
      }
    } else {
      appData.campaigns.push(campaignData);
    }
    
    hideLoading();
    showToast(isEditing ? 'Campaign updated successfully!' : 'Campaign created successfully!');
    showPage('campaignsPage');
    loadCampaignsPage();
    saveToStorage();
  }, 2000);
}

// Campaign action functions
function editCampaign(id) {
  selectedCampaign = appData.campaigns.find(c => c.id === id);
  if (selectedCampaign) {
    showPage('campaignPage');
    initializeCampaignForm(selectedCampaign);
  }
}

function deleteCampaign(id) {
  const campaign = appData.campaigns.find(c => c.id === id);
  if (campaign) {
    showConfirmModal(
      'Delete Campaign',
      `Are you sure you want to delete "${campaign.name}"? This action cannot be undone.`,
      () => {
        appData.campaigns = appData.campaigns.filter(c => c.id !== id);
        appData.prospects = appData.prospects.filter(p => p.campaignId !== id);
        showToast('Campaign deleted successfully');
        loadCampaignsPage();
        saveToStorage();
        hideConfirmModal();
      }
    );
  }
}

function toggleCampaignStatus(id) {
  const campaign = appData.campaigns.find(c => c.id === id);
  if (campaign) {
    campaign.status = campaign.status === 'active' ? 'paused' : 'active';
    showToast(`Campaign ${campaign.status === 'active' ? 'activated' : 'paused'} successfully`);
    loadCampaignsList();
    loadCampaignsPage();
    saveToStorage();
  }
}

// Analytics functions
function loadAnalytics() {
  console.log('Loading analytics');
  updateAnalyticsMetrics();
  setTimeout(createAnalyticsCharts, 100);
}

function updateAnalyticsMetrics() {
  const elements = {
    avgEngagementScore: document.getElementById('avgEngagementScore'),
    monthlyGrowth: document.getElementById('monthlyGrowth'),
    avgConversionRate: document.getElementById('avgConversionRate'),
    topIndustry: document.getElementById('topIndustry')
  };
  
  if (elements.avgEngagementScore) elements.avgEngagementScore.textContent = appData.analytics.avgEngagementScore + '%';
  if (elements.monthlyGrowth) elements.monthlyGrowth.textContent = '+' + appData.analytics.monthlyGrowth + '%';
  if (elements.avgConversionRate) elements.avgConversionRate.textContent = appData.analytics.avgConversionRate + '%';
  if (elements.topIndustry) elements.topIndustry.textContent = appData.analytics.topIndustry;
}

function createAnalyticsCharts() {
  createResponseChart();
  createIndustryChart();
  createCampaignChart();
  createBudgetChart();
}

function createResponseChart() {
  const ctx = document.getElementById('responseChart');
  if (!ctx || !window.Chart) return;
  
  if (charts.response) charts.response.destroy();
  
  const dailyStats = appData.analytics.dailyStats;
  
  try {
    charts.response = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dailyStats.map(stat => new Date(stat.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
        datasets: [
          {
            label: 'Prospects',
            data: dailyStats.map(stat => stat.prospects),
            borderColor: '#1FB8CD',
            backgroundColor: '#1FB8CD',
            tension: 0.4
          },
          {
            label: 'Contacted',
            data: dailyStats.map(stat => stat.contacted),
            borderColor: '#FFC185',
            backgroundColor: '#FFC185',
            tension: 0.4
          },
          {
            label: 'Responded',
            data: dailyStats.map(stat => stat.responded),
            borderColor: '#B4413C',
            backgroundColor: '#B4413C',
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  } catch (error) {
    console.warn('Error creating response chart:', error);
  }
}

function createIndustryChart() {
  const ctx = document.getElementById('industryChart');
  if (!ctx || !window.Chart) return;
  
  if (charts.industry) charts.industry.destroy();
  
  const industryData = appData.analytics.industryPerformance;
  
  try {
    charts.industry = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: industryData.map(item => item.industry),
        datasets: [
          {
            label: 'Response Rate (%)',
            data: industryData.map(item => item.responseRate),
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  } catch (error) {
    console.warn('Error creating industry chart:', error);
  }
}

function createCampaignChart() {
  const ctx = document.getElementById('campaignChart');
  if (!ctx || !window.Chart) return;
  
  if (charts.campaign) charts.campaign.destroy();
  
  const statusData = [
    appData.analytics.activeCampaigns,
    appData.analytics.pausedCampaigns,
    appData.analytics.completedCampaigns
  ];
  
  try {
    charts.campaign = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Active', 'Paused', 'Completed'],
        datasets: [{
          data: statusData,
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  } catch (error) {
    console.warn('Error creating campaign chart:', error);
  }
}

function createBudgetChart() {
  const ctx = document.getElementById('budgetChart');
  if (!ctx || !window.Chart) return;
  
  if (charts.budget) charts.budget.destroy();
  
  try {
    charts.budget = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: appData.campaigns.map(c => c.name),
        datasets: [
          {
            label: 'Budget',
            data: appData.campaigns.map(c => c.budget || 0),
            backgroundColor: '#5D878F'
          },
          {
            label: 'Spent',
            data: appData.campaigns.map(c => c.spent || 0),
            backgroundColor: '#DB4545'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  } catch (error) {
    console.warn('Error creating budget chart:', error);
  }
}

function switchAnalyticsPeriod(period) {
  currentAnalyticsPeriod = period;
  
  // Update active button
  document.querySelectorAll('[data-period]').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeBtn = document.querySelector(`[data-period="${period}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  
  // Refresh charts with new period data
  createAnalyticsCharts();
  showToast(`Analytics updated for ${period} view`);
}

// Prospects functions
function loadProspects() {
  console.log('Loading prospects');
  loadProspectFilters();
  displayProspects(appData.prospects);
}

function loadProspectFilters() {
  const campaignFilter = document.getElementById('campaignFilter');
  if (campaignFilter) {
    campaignFilter.innerHTML = '<option value="">All Campaigns</option>' +
      appData.campaigns.map(campaign => `<option value="${campaign.id}">${campaign.name}</option>`).join('');
  }
}

function displayProspects(prospects) {
  const prospectsList = document.getElementById('prospectsList');
  if (!prospectsList) return;
  
  if (prospects.length === 0) {
    prospectsList.innerHTML = '<p>No prospects found. Start by creating a campaign and adding prospects.</p>';
    return;
  }
  
  prospectsList.innerHTML = prospects.map(prospect => {
    const campaign = appData.campaigns.find(c => c.id === prospect.campaignId);
    
    return `
      <div class="prospect-card">
        <div class="prospect-header">
          <div class="prospect-info">
            <h4>${prospect.name}</h4>
            <p>${prospect.title} at ${prospect.company}</p>
            <p><small>Campaign: ${campaign ? campaign.name : 'Unknown'}</small></p>
            <div class="prospect-engagement">
              <span>Engagement: ${prospect.engagementScore}%</span>
              <div class="engagement-score" style="--score: ${prospect.engagementScore}%"></div>
            </div>
          </div>
          <span class="status status--${getStatusClass(prospect.status)}">${prospect.status}</span>
        </div>
        <div class="prospect-analysis">
          <h5>AI Analysis:</h5>
          <p><strong>Background:</strong> ${prospect.analysis.background}</p>
          <p><strong>Interests:</strong> ${prospect.analysis.interests.join(', ')}</p>
          <p><strong>Pain Points:</strong> ${prospect.analysis.painPoints.join(', ')}</p>
          <p><strong>Communication Style:</strong> ${prospect.analysis.communicationStyle}</p>
        </div>
        <div class="prospect-actions">
          <button class="btn btn--outline btn--sm" onclick="openMessageComposer(${prospect.id})">Compose Message</button>
          <button class="btn btn--outline btn--sm" onclick="viewProfile('${prospect.linkedinUrl}')">View Profile</button>
          <button class="btn btn--outline btn--sm btn--danger" onclick="deleteProspect(${prospect.id})">Delete</button>
        </div>
      </div>
    `;
  }).join('');
}

function filterProspects() {
  const campaignFilter = document.getElementById('campaignFilter');
  const statusFilter = document.getElementById('statusFilter');
  const engagementFilter = document.getElementById('engagementFilter');
  const searchTerm = document.getElementById('prospectsSearch')?.value.toLowerCase() || '';
  
  if (!campaignFilter || !statusFilter || !engagementFilter) return;
  
  let filteredProspects = appData.prospects.filter(prospect => {
    const matchesSearch = prospect.name.toLowerCase().includes(searchTerm) ||
                         prospect.company.toLowerCase().includes(searchTerm) ||
                         prospect.title.toLowerCase().includes(searchTerm);
    const matchesCampaign = !campaignFilter.value || prospect.campaignId == campaignFilter.value;
    const matchesStatus = !statusFilter.value || prospect.status === statusFilter.value;
    const matchesEngagement = !engagementFilter.value || 
      (engagementFilter.value === 'high' && prospect.engagementScore >= 80) ||
      (engagementFilter.value === 'medium' && prospect.engagementScore >= 60 && prospect.engagementScore < 80) ||
      (engagementFilter.value === 'low' && prospect.engagementScore < 60);
    
    return matchesSearch && matchesCampaign && matchesStatus && matchesEngagement;
  });
  
  displayProspects(filteredProspects);
}

function deleteProspect(id) {
  const prospect = appData.prospects.find(p => p.id === id);
  if (prospect) {
    showConfirmModal(
      'Delete Prospect',
      `Are you sure you want to delete ${prospect.name}? This action cannot be undone.`,
      () => {
        appData.prospects = appData.prospects.filter(p => p.id !== id);
        
        // Update campaign stats
        const campaign = appData.campaigns.find(c => c.id === prospect.campaignId);
        if (campaign && campaign.prospects > 0) {
          campaign.prospects--;
          if (prospect.status === 'contacted' && campaign.contacted > 0) {
            campaign.contacted--;
          }
          if (prospect.status === 'responded' && campaign.responded > 0) {
            campaign.responded--;
          }
          // Recalculate response rate
          if (campaign.contacted > 0) {
            campaign.responseRate = ((campaign.responded / campaign.contacted) * 100).toFixed(1);
          } else {
            campaign.responseRate = 0;
          }
        }
        
        showToast('Prospect deleted successfully');
        filterProspects();
        saveToStorage();
        hideConfirmModal();
      }
    );
  }
}

function viewProfile(url) {
  window.open(url, '_blank');
}

// Message composer functions
function openMessageComposer(prospectId) {
  selectedProspect = appData.prospects.find(p => p.id === prospectId);
  if (!selectedProspect) return;
  
  const modal = document.getElementById('messageModal');
  const prospectInfo = document.getElementById('modalProspectInfo');
  
  if (prospectInfo) {
    const campaign = appData.campaigns.find(c => c.id === selectedProspect.campaignId);
    prospectInfo.innerHTML = `
      <h4>${selectedProspect.name}</h4>
      <p>${selectedProspect.title} at ${selectedProspect.company}</p>
      <p><small>Campaign: ${campaign ? campaign.name : 'Unknown'}</small></p>
      <p><small>Engagement Score: ${selectedProspect.engagementScore}%</small></p>
    `;
  }
  
  generateMessage();
  
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function generateMessage() {
  if (!selectedProspect) return;
  
  const messageType = document.getElementById('messageType');
  const generatedMessage = document.getElementById('generatedMessage');
  
  if (!messageType || !generatedMessage) return;
  
  showLoading();
  
  setTimeout(() => {
    hideLoading();
    
    const campaign = appData.campaigns.find(c => c.id === selectedProspect.campaignId);
    const firstName = selectedProspect.name.split(' ')[0];
    
    const messages = {
      connection: `Hi ${firstName}, I came across your profile and was impressed by your work at ${selectedProspect.company}. As ${selectedProspect.title}, I thought you might be interested in our ${campaign?.productService || 'solution'} that helps with ${selectedProspect.analysis.painPoints[0]}. Based on your background in ${selectedProspect.analysis.interests[0]}, I believe this could be valuable for your team. Would love to connect and share some insights.`,
      'follow-up': `Hi ${firstName}, following up on my previous message about helping ${selectedProspect.company} with ${selectedProspect.analysis.painPoints[0]}. Given your expertise in ${selectedProspect.analysis.interests.join(' and ')}, I've seen similar challenges at other companies in your space. Our ${campaign?.productService || 'solution'} has helped them achieve significant improvements. Would you be open to a brief call to discuss how this might apply to your current initiatives?`,
      demo: `Hi ${firstName}, given your focus on ${selectedProspect.analysis.interests[0]} and the challenges around ${selectedProspect.analysis.painPoints[0]} that many ${selectedProspect.title}s face, I'd love to show you how our ${campaign?.productService || 'platform'} addresses these specific pain points. We've helped companies like ${selectedProspect.company} streamline their ${selectedProspect.analysis.interests[1] || 'operations'}. Would you be interested in a quick 15-minute demo to see our solution in action?`
    };
    
    generatedMessage.value = messages[messageType.value] || messages.connection;
  }, 1000);
}

function sendMessage() {
  if (!selectedProspect) return;
  
  showLoading();
  
  setTimeout(() => {
    hideLoading();
    
    // Update prospect status
    if (selectedProspect.status === 'pending') {
      selectedProspect.status = 'contacted';
      selectedProspect.lastContact = new Date().toISOString().split('T')[0];
      selectedProspect.contactAttempts = (selectedProspect.contactAttempts || 0) + 1;
      
      // Update campaign stats
      const campaign = appData.campaigns.find(c => c.id === selectedProspect.campaignId);
      if (campaign) {
        campaign.contacted++;
        if (campaign.contacted > 0) {
          campaign.responseRate = ((campaign.responded / campaign.contacted) * 100).toFixed(1);
        }
      }
    }
    
    closeMessageModal();
    showToast('Message sent successfully!');
    filterProspects();
    saveToStorage();
  }, 1500);
}

function closeMessageModal() {
  const modal = document.getElementById('messageModal');
  if (modal) {
    modal.classList.add('hidden');
  }
  selectedProspect = null;
}

// Utility functions
function getStatusClass(status) {
  switch(status) {
    case 'pending': return 'info';
    case 'contacted': return 'warning';
    case 'responded': return 'success';
    case 'active': return 'success';
    case 'paused': return 'warning';
    case 'completed': return 'info';
    default: return 'info';
  }
}

// Export functions
function exportData() {
  const dataToExport = {
    campaigns: appData.campaigns,
    prospects: appData.prospects,
    analytics: appData.analytics,
    exportDate: new Date().toISOString()
  };
  
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dataToExport, null, 2));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", `salesai-data-${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
  
  showToast('Data exported successfully!');
}

function exportAnalytics() {
  const analyticsData = {
    summary: appData.analytics,
    campaigns: appData.campaigns,
    dailyStats: appData.analytics.dailyStats,
    industryPerformance: appData.analytics.industryPerformance,
    exportDate: new Date().toISOString(),
    period: currentAnalyticsPeriod
  };
  
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(analyticsData, null, 2));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", `salesai-analytics-${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
  
  showToast('Analytics report exported successfully!');
}

// Fixed navigation handler
function handleNavigation(page) {
  console.log('Handling navigation to:', page);
  
  if ((page === 'dashboard' || page === 'campaigns' || page === 'analytics' || page === 'prospects') && !currentUser && !isDemoMode) {
    showPage('authPage');
    return;
  }
  
  showPage(page + 'Page');
  
  // Load appropriate content
  if (page === 'dashboard') loadDashboard();
  if (page === 'campaigns') loadCampaignsPage();
  if (page === 'analytics') loadAnalytics();
  if (page === 'prospects') loadProspects();
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing app');
  
  // Load data from storage
  loadFromStorage();
  
  // Ensure modals are hidden on page load
  document.querySelectorAll('.modal').forEach(modal => {
    modal.classList.add('hidden');
  });
  
  // Demo functionality - Fixed event handlers
  const watchDemoBtn = document.getElementById('watchDemoBtn');
  const exitDemoBtn = document.getElementById('exitDemoBtn');
  const signupFromDemoBtn = document.getElementById('signupFromDemoBtn');
  
  console.log('Demo buttons:', { watchDemoBtn, exitDemoBtn, signupFromDemoBtn });
  
  if (watchDemoBtn) {
    watchDemoBtn.addEventListener('click', function(e) {
      console.log('Watch demo clicked');
      e.preventDefault();
      startDemo();
    });
  }
  
  if (exitDemoBtn) {
    exitDemoBtn.addEventListener('click', function(e) {
      e.preventDefault();
      toggleDemoMode(false);
      showPage('landingPage');
    });
  }
  
  if (signupFromDemoBtn) {
    signupFromDemoBtn.addEventListener('click', function(e) {
      e.preventDefault();
      toggleDemoMode(false);
      showPage('authPage');
      setTimeout(() => {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        if (loginForm) loginForm.classList.add('hidden');
        if (signupForm) signupForm.classList.remove('hidden');
      }, 100);
    });
  }
  
  // Navigation event listeners - Fixed with proper delegation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      console.log('Nav link clicked:', link.dataset.page);
      e.preventDefault();
      handleNavigation(link.dataset.page);
    });
  });
  
  // Auth button event listeners - Fixed
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const heroSignupBtn = document.getElementById('heroSignupBtn');
  
  console.log('Auth buttons:', { loginBtn, signupBtn, heroSignupBtn });
  
  if (loginBtn) {
    loginBtn.addEventListener('click', function(e) {
      console.log('Login button clicked');
      e.preventDefault();
      showPage('authPage');
    });
  }
  
  if (signupBtn) {
    signupBtn.addEventListener('click', function(e) {
      console.log('Signup button clicked');
      e.preventDefault();
      showPage('authPage');
      setTimeout(() => {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        if (loginForm) loginForm.classList.add('hidden');
        if (signupForm) signupForm.classList.remove('hidden');
      }, 100);
    });
  }
  
  if (heroSignupBtn) {
    heroSignupBtn.addEventListener('click', function(e) {
      console.log('Hero signup button clicked');
      e.preventDefault();
      showPage('authPage');
      setTimeout(() => {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');
        if (loginForm) loginForm.classList.add('hidden');
        if (signupForm) signupForm.classList.remove('hidden');
      }, 100);
    });
  }
  
  // Auth form switching
  const switchToSignup = document.getElementById('switchToSignup');
  const switchToLogin = document.getElementById('switchToLogin');
  
  if (switchToSignup) {
    switchToSignup.addEventListener('click', function(e) {
      e.preventDefault();
      const loginForm = document.getElementById('loginForm');
      const signupForm = document.getElementById('signupForm');
      if (loginForm) loginForm.classList.add('hidden');
      if (signupForm) signupForm.classList.remove('hidden');
    });
  }
  
  if (switchToLogin) {
    switchToLogin.addEventListener('click', function(e) {
      e.preventDefault();
      const signupForm = document.getElementById('signupForm');
      const loginForm = document.getElementById('loginForm');
      if (signupForm) signupForm.classList.add('hidden');
      if (loginForm) loginForm.classList.remove('hidden');
    });
  }
  
  // Auth form submissions
  const loginForm = document.querySelector('#loginForm form');
  const signupForm = document.querySelector('#signupForm form');
  
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(e.target);
      simulateLogin(formData.get('email'), formData.get('password'));
    });
  }
  
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(e.target);
      simulateSignup(formData.get('name'), formData.get('email'), formData.get('password'));
    });
  }
  
  // Logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
  
  // Dashboard actions
  const createCampaignBtn = document.getElementById('createCampaignBtn');
  const createCampaignBtn2 = document.getElementById('createCampaignBtn2');
  const exportDataBtn = document.getElementById('exportDataBtn');
  const viewFullAnalytics = document.getElementById('viewFullAnalytics');
  
  if (createCampaignBtn) {
    createCampaignBtn.addEventListener('click', function() {
      showPage('campaignPage');
      setTimeout(() => initializeCampaignForm(), 100);
    });
  }
  
  if (createCampaignBtn2) {
    createCampaignBtn2.addEventListener('click', function() {
      showPage('campaignPage');
      setTimeout(() => initializeCampaignForm(), 100);
    });
  }
  
  if (exportDataBtn) {
    exportDataBtn.addEventListener('click', exportData);
  }
  
  if (viewFullAnalytics) {
    viewFullAnalytics.addEventListener('click', function() {
      handleNavigation('analytics');
    });
  }
  
  // Campaign form actions
  const backToCampaigns = document.getElementById('backToCampaigns');
  const cancelCampaign = document.getElementById('cancelCampaign');
  const deleteCampaignBtn = document.getElementById('deleteCampaignBtn');
  
  if (backToCampaigns) {
    backToCampaigns.addEventListener('click', function() {
      handleNavigation('campaigns');
    });
  }
  
  if (cancelCampaign) {
    cancelCampaign.addEventListener('click', function() {
      handleNavigation('campaigns');
    });
  }
  
  if (deleteCampaignBtn) {
    deleteCampaignBtn.addEventListener('click', function() {
      const campaignId = document.getElementById('campaignId').value;
      if (campaignId) {
        deleteCampaign(parseInt(campaignId));
      }
    });
  }
  
  const campaignForm = document.getElementById('campaignForm');
  if (campaignForm) {
    campaignForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(e.target);
      
      // Validate required fields
      const requiredFields = ['name', 'targetIndustry', 'companySize', 'region', 'brandVoice', 'productService'];
      const missingFields = requiredFields.filter(field => !formData.get(field));
      
      if (missingFields.length > 0 || formData.getAll('targetRoles').length === 0 || formData.getAll('outreachGoals').length === 0) {
        showToast('Please fill in all required fields', 'error');
        return;
      }
      
      saveCampaign(formData);
    });
  }
  
  // Analytics controls
  document.querySelectorAll('[data-period]').forEach(btn => {
    btn.addEventListener('click', function() {
      switchAnalyticsPeriod(btn.dataset.period);
    });
  });
  
  const exportAnalyticsBtn = document.getElementById('exportAnalyticsBtn');
  if (exportAnalyticsBtn) {
    exportAnalyticsBtn.addEventListener('click', exportAnalytics);
  }
  
  // Search functionality
  const campaignSearch = document.getElementById('campaignSearch');
  const campaignsSearch = document.getElementById('campaignsSearch');
  const prospectsSearch = document.getElementById('prospectsSearch');
  
  if (campaignSearch) {
    campaignSearch.addEventListener('input', loadCampaignsList);
  }
  
  if (campaignsSearch) {
    campaignsSearch.addEventListener('input', displayCampaigns);
  }
  
  if (prospectsSearch) {
    prospectsSearch.addEventListener('input', filterProspects);
  }
  
  // Campaign filters
  const campaignsStatusFilter = document.getElementById('campaignsStatusFilter');
  if (campaignsStatusFilter) {
    campaignsStatusFilter.addEventListener('change', displayCampaigns);
  }
  
  // Prospects page actions
  const addProspectBtn = document.getElementById('addProspectBtn');
  const generateMessagesBtn = document.getElementById('generateMessagesBtn');
  
  if (addProspectBtn) {
    addProspectBtn.addEventListener('click', function() {
      showToast('Add prospect functionality would allow importing prospects from LinkedIn or CSV files');
    });
  }
  
  if (generateMessagesBtn) {
    generateMessagesBtn.addEventListener('click', function() {
      showToast('Bulk message generation would create personalized messages for all selected prospects');
    });
  }
  
  // Message composer actions
  const closeMessageModalBtn = document.getElementById('closeMessageModal');
  const messageType = document.getElementById('messageType');
  const regenerateBtn = document.getElementById('regenerateBtn');
  const sendMessageBtn = document.getElementById('sendMessageBtn');
  
  if (closeMessageModalBtn) {
    closeMessageModalBtn.addEventListener('click', closeMessageModal);
  }
  
  if (messageType) {
    messageType.addEventListener('change', generateMessage);
  }
  
  if (regenerateBtn) {
    regenerateBtn.addEventListener('click', generateMessage);
  }
  
  if (sendMessageBtn) {
    sendMessageBtn.addEventListener('click', sendMessage);
  }
  
  // Filter prospects
  const campaignFilter = document.getElementById('campaignFilter');
  const statusFilter = document.getElementById('statusFilter');
  const engagementFilter = document.getElementById('engagementFilter');
  
  if (campaignFilter) {
    campaignFilter.addEventListener('change', filterProspects);
  }
  
  if (statusFilter) {
    statusFilter.addEventListener('change', filterProspects);
  }
  
  if (engagementFilter) {
    engagementFilter.addEventListener('change', filterProspects);
  }
  
  // Confirmation modal actions
  const cancelConfirmBtn = document.getElementById('cancelConfirmBtn');
  const confirmActionBtn = document.getElementById('confirmActionBtn');
  const closeConfirmModalBtn = document.getElementById('closeConfirmModal');
  
  if (cancelConfirmBtn) {
    cancelConfirmBtn.addEventListener('click', hideConfirmModal);
  }
  
  if (closeConfirmModalBtn) {
    closeConfirmModalBtn.addEventListener('click', hideConfirmModal);
  }
  
  if (confirmActionBtn) {
    confirmActionBtn.addEventListener('click', function() {
      if (confirmCallback) {
        confirmCallback();
      }
    });
  }
  
  // Toast close
  const toastClose = document.querySelector('.toast-close');
  if (toastClose) {
    toastClose.addEventListener('click', function() {
      const toast = document.getElementById('toast');
      if (toast) toast.classList.add('hidden');
    });
  }
  
  // Modal close on backdrop click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === e.currentTarget) {
        if (modal.id === 'messageModal') {
          closeMessageModal();
        } else if (modal.id === 'confirmModal') {
          hideConfirmModal();
        }
      }
    });
  });
  
  // ESC key to close modals
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const messageModal = document.getElementById('messageModal');
      const confirmModal = document.getElementById('confirmModal');
      
      if (messageModal && !messageModal.classList.contains('hidden')) {
        closeMessageModal();
      } else if (confirmModal && !confirmModal.classList.contains('hidden')) {
        hideConfirmModal();
      }
    }
  });
  
  // Initialize app
  updateNavigation();
  
  // Auto-load dashboard if user is logged in
  if (currentUser) {
    showPage('dashboardPage');
    loadDashboard();
  }
  
  console.log('App initialization complete');
});

// Make functions available globally for onclick handlers
window.openMessageComposer = openMessageComposer;
window.viewProfile = viewProfile;
window.editCampaign = editCampaign;
window.deleteCampaign = deleteCampaign;
window.deleteProspect = deleteProspect;
window.toggleCampaignStatus = toggleCampaignStatus;