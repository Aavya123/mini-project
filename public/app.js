

const STORAGE_KEY = 'skillbridge_cs_v7'; // Version bump for Multi-User Profile Creation & Switching

const INITIAL_DATA = {
  currentUserId: 'user_alex',
  users: [
    {
      id: 'user_alex',
      username: 'alex_chen',
      name: 'Alex Chen',
      avatar: '👨‍💻',
      major: 'Stanford University • Senior, CS & AI',
      bio: 'Passionate about Full-Stack web development, Machine Learning algorithms, and system design. Eager to learn conversational French, acoustic guitar, and DevOps!',
      github: 'alexchen',
      discord: 'alex_chen#1234',
      karma: 14,
      offers: [
        { id: 'cs_100', title: 'Full-Stack Web Dev (React, Node.js)', category: 'Web & Full-Stack', level: 'Advanced' }
      ],
      seeks: [
        { id: 'cs_110', title: 'Docker, Kubernetes & AWS DevOps', category: 'DevOps & Cloud', level: 'Beginner' }
      ]
    },
    {
      id: 'stu_dev',
      username: 'dev_patel',
      name: 'Dev Patel',
      avatar: '🤖',
      major: 'Graduate, Computer Science (AI Track)',
      bio: 'AI researcher specializing in PyTorch, LLMs, and computer vision. Looking to build Next.js Web applications!',
      github: 'devpatel_ai',
      discord: 'dev_patel#5555',
      karma: 18,
      offers: [
        { id: 'cs_101', title: 'PyTorch Deep Learning & Neural Networks', category: 'AI & Machine Learning', level: 'Advanced' }
      ],
      seeks: [
        { id: 'cs_100', title: 'React / Next.js Web Dev', category: 'Web & Full-Stack', level: 'Intermediate' }
      ]
    },
    {
      id: 'stu_sofia',
      username: 'sofia_r',
      name: 'Sofia Rodriguez',
      avatar: '👩‍🎨',
      major: 'Senior, CS & Interactive Media',
      bio: 'Creative coder building Three.js 3D web applications and GLSL shaders. Want to learn SQL & Python data science.',
      github: 'sofiar_webgl',
      discord: 'sofia_r#8888',
      karma: 15,
      offers: [
        { id: 'cs_102', title: 'Three.js & WebGL Interactive 3D Graphics', category: 'Game Dev & 3D', level: 'Advanced' }
      ],
      seeks: [
        { id: 'cs_103', title: 'PostgreSQL & Data Analysis', category: 'Data & Databases', level: 'Beginner' }
      ]
    }
  ],
  workshops: [
    {
      id: 'ws_1',
      title: 'Build Your First AI Agent with LangChain & OpenAI API',
      hostName: 'Dev Patel',
      username: 'dev_patel',
      avatar: '🤖',
      category: 'AI & Machine Learning',
      date: '2026-09-08',
      time: '18:00',
      duration: '120 mins (Bootcamp)',
      seatsFilled: 24,
      totalSeats: 30,
      isRSVP: false,
      tags: ['LangChain', 'AI Agents', 'OpenAI', 'Python'],
      description: 'Hands-on live coding workshop! Build an autonomous AI research assistant using LangChain tools, vector embeddings, and Python.'
    },
    {
      id: 'ws_2',
      title: 'Full-Stack Next.js 14 App Router & Prisma ORM Crash Course',
      hostName: 'Alex Chen',
      username: 'alex_chen',
      avatar: '👨‍💻',
      category: 'Web & Full-Stack',
      date: '2026-09-09',
      time: '17:00',
      duration: '90 mins',
      seatsFilled: 32,
      totalSeats: 40,
      isRSVP: true,
      tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      description: 'Learn Server Components, Server Actions, authentication with NextAuth, and database modeling with Prisma ORM.'
    },
    {
      id: 'ws_3',
      title: 'Dockerize Any Microservice & Deploy to AWS EC2 in 60 Mins',
      hostName: 'Carlos Mendez',
      username: 'carlos_m',
      avatar: '☁️',
      category: 'DevOps & Cloud',
      date: '2026-09-10',
      time: '19:00',
      duration: '60 mins',
      seatsFilled: 18,
      totalSeats: 25,
      isRSVP: false,
      tags: ['Docker', 'AWS', 'DevOps', 'EC2'],
      description: 'Step-by-step live lab on writing Dockerfiles, multi-stage builds, Docker Compose, and deploying containers to AWS Cloud.'
    }
  ],
  skills: [
    {
      id: 'cs_100',
      studentId: 'user_alex',
      studentName: 'Alex Chen',
      username: 'alex_chen',
      avatar: '👨‍💻',
      major: 'Senior, CS & AI',
      type: 'offer',
      title: 'Full-Stack Web Development (React, Node.js, Express & REST APIs)',
      category: 'Web & Full-Stack',
      level: 'Advanced',
      mode: 'Online',
      reciprocal: 'Seeking Docker & Kubernetes DevOps tutoring',
      description: 'Learn component state management, custom React hooks, Node.js backend controllers, middleware, and database integration.',
      tags: ['React', 'Node.js', 'Web', 'JavaScript', 'Full-Stack'],
      rating: 4.98,
      reviewsCount: 24
    },
    {
      id: 'cs_101',
      studentId: 'stu_dev',
      studentName: 'Dev Patel',
      username: 'dev_patel',
      avatar: '🤖',
      major: 'Graduate, Computer Science (AI Track)',
      type: 'offer',
      title: 'PyTorch Deep Learning & Neural Networks (LLMs, Computer Vision)',
      category: 'AI & Machine Learning',
      level: 'Advanced',
      mode: 'Online',
      reciprocal: 'Seeking React/Next.js Web Dev practice',
      description: 'Master deep learning architecture, CNNs, Transformers, fine-tuning Hugging Face models, and training custom PyTorch neural networks.',
      tags: ['PyTorch', 'Deep Learning', 'AI', 'Transformers', 'Python'],
      rating: 5.0,
      reviewsCount: 34
    },
    {
      id: 'cs_102',
      studentId: 'stu_sofia',
      studentName: 'Sofia Rodriguez',
      username: 'sofia_r',
      avatar: '👩‍🎨',
      major: 'Senior, CS & Interactive Media',
      type: 'offer',
      title: 'Three.js & WebGL Interactive 3D Graphics for Web',
      category: 'Game Dev & 3D',
      level: 'Advanced',
      mode: 'Hybrid',
      reciprocal: 'Looking for Python data pipelines or SQL optimization',
      description: 'Create immersive 3D web applications, custom GLSL shaders, camera animations, and physics in Three.js and WebGL.',
      tags: ['Three.js', 'WebGL', 'JavaScript', '3D Graphics', 'Canvas'],
      rating: 4.96,
      reviewsCount: 28
    },
    {
      id: 'cs_110',
      studentId: 'user_alex',
      studentName: 'Alex Chen',
      username: 'alex_chen',
      avatar: '👨‍💻',
      major: 'Senior, CS & AI',
      type: 'seek',
      title: 'Seeking Tutor for Docker, Kubernetes & Production AWS Deployment',
      category: 'DevOps & Cloud',
      level: 'Beginner',
      mode: 'Online',
      reciprocal: 'Offering Full-Stack React & Node.js tutoring in exchange!',
      description: 'I need guidance setting up multi-container Docker Compose files, Kubernetes manifests, and deploying to AWS EC2.',
      tags: ['Docker', 'Kubernetes', 'AWS', 'DevOps'],
      rating: 5.0,
      reviewsCount: 12
    }
  ],
  requests: [
    {
      id: 'req_301',
      senderName: '@carlos_m',
      senderAvatar: '☁️',
      type: 'incoming',
      topic: 'Full-Stack React 🔀 Docker Containerization & AWS',
      date: '2026-09-04',
      time: '14:00',
      duration: '45 mins',
      format: 'Online Virtual Studio',
      message: 'Hey! I can help you containerize your app with Docker in exchange for React hooks & state tutoring!',
      status: 'pending'
    }
  ]
};

class SkillBridgeApp {
  constructor() {
    this.state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || INITIAL_DATA;
    this.activeView = 'marketplace';
    this.activeCategory = 'all';
    this.activeRequestsTab = 'incoming';
    this.selectedRating = 5;
    this.createAvatarSelected = '👨‍💻';
    this.editAvatarSelected = '👨‍💻';
    
    // Timer State
    this.timerSeconds = 45 * 60;
    this.timerInterval = null;
    this.timerRunning = false;
    
    // Whiteboard state
    this.isDrawing = false;
    this.lastX = 0;
    this.lastY = 0;

    this.init();
  }

  getCurrentUser() {
    return this.state.users.find(u => u.id === this.state.currentUserId) || this.state.users[0];
  }

  init() {
    this.saveState();
    this.renderUserProfileSelector();
    this.renderUserHeader();
    this.renderMarketplace();
    this.renderWorkshops();
    this.renderSmartMatches();
    this.renderRequests();
    this.renderProfile();
    this.initWhiteboard();
    this.loadSavedScratchpad();
  }

  saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  }

  // --- Multi-User Profile Creation & Account Switching ---
  renderUserProfileSelector() {
    const selector = document.getElementById('user-profile-selector');
    if (!selector) return;

    selector.innerHTML = this.state.users.map(u => `
      <option value="${u.id}" ${u.id === this.state.currentUserId ? 'selected' : ''}>
        ${u.avatar} @${u.username} (${u.name})
      </option>
    `).join('');
  }

  switchUser(userId) {
    const user = this.state.users.find(u => u.id === userId);
    if (!user) return;

    this.state.currentUserId = user.id;
    this.saveState();
    this.renderUserHeader();
    this.renderProfile();
    this.renderMarketplace();
    this.renderRequests();
    this.showToast(`Switched active profile to @${user.username} (${user.name})`);
  }

  selectCreateAvatar(element, emoji) {
    document.querySelectorAll('#create-avatar-picker .avatar-opt').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    this.createAvatarSelected = emoji;
  }

  handleCreateProfile(event) {
    event.preventDefault();
    const rawUsername = document.getElementById('create-username').value.trim();
    const cleanUsername = rawUsername.replace(/^@/, '');
    const name = document.getElementById('create-name').value.trim();
    const major = document.getElementById('create-major').value.trim();
    const bio = document.getElementById('create-bio').value.trim();
    const github = document.getElementById('create-github').value.trim();
    const discord = document.getElementById('create-discord').value.trim();

    if (this.state.users.some(u => u.username.toLowerCase() === cleanUsername.toLowerCase())) {
      alert(`Username @${cleanUsername} is already taken! Please choose a unique username.`);
      return;
    }

    const newUser = {
      id: `user_${Date.now()}`,
      username: cleanUsername,
      name,
      avatar: this.createAvatarSelected,
      major,
      bio,
      github,
      discord,
      karma: 10,
      offers: [],
      seeks: []
    };

    this.state.users.push(newUser);
    this.state.currentUserId = newUser.id;

    this.saveState();
    this.closeModal('create-profile-modal');
    event.target.reset();

    this.renderUserProfileSelector();
    this.renderUserHeader();
    this.renderProfile();
    this.renderMarketplace();
    this.switchView('profile');
    this.showToast(`🎉 Profile created! Welcome @${cleanUsername}!`);
  }

  openEditProfileModal() {
    const u = this.getCurrentUser();
    document.getElementById('edit-username').value = u.username || '';
    document.getElementById('edit-name').value = u.name || '';
    document.getElementById('edit-major').value = u.major || '';
    document.getElementById('edit-bio').value = u.bio || '';
    document.getElementById('edit-github').value = u.github || '';
    document.getElementById('edit-discord').value = u.discord || '';

    this.editAvatarSelected = u.avatar || '👨‍💻';
    document.querySelectorAll('#edit-avatar-picker .avatar-opt').forEach(opt => {
      opt.classList.toggle('selected', opt.textContent.trim() === this.editAvatarSelected);
    });

    this.openModal('edit-profile-modal');
  }

  selectEditAvatar(element, emoji) {
    document.querySelectorAll('#edit-avatar-picker .avatar-opt').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    this.editAvatarSelected = emoji;
  }

  handleSaveProfile(event) {
    event.preventDefault();
    const u = this.getCurrentUser();
    const rawUsername = document.getElementById('edit-username').value.trim();
    const cleanUsername = rawUsername.replace(/^@/, '');
    const name = document.getElementById('edit-name').value.trim();
    const major = document.getElementById('edit-major').value.trim();
    const bio = document.getElementById('edit-bio').value.trim();
    const github = document.getElementById('edit-github').value.trim();
    const discord = document.getElementById('edit-discord').value.trim();

    if (!cleanUsername || !name) {
      alert('Username and full name are required.');
      return;
    }

    const usernameTaken = this.state.users.some(user =>
      user.id !== u.id && user.username.toLowerCase() === cleanUsername.toLowerCase()
    );
    if (usernameTaken) {
      alert(`Username @${cleanUsername} is already taken. Please choose another username.`);
      return;
    }

    u.username = cleanUsername;
    u.name = name;
    u.avatar = this.editAvatarSelected;
    u.major = major;
    u.bio = bio;
    u.github = github;
    u.discord = discord;

    this.state.skills.forEach(skill => {
      if (skill.studentId === u.id) {
        skill.username = cleanUsername;
        skill.studentName = name;
        skill.avatar = this.editAvatarSelected;
      }
    });

    this.saveState();
    this.closeModal('edit-profile-modal');
    this.renderUserProfileSelector();
    this.renderUserHeader();
    this.renderProfile();
    this.renderMarketplace();
    this.showToast(`Profile updated! Username set to @${cleanUsername}`);
  }

  switchView(viewId) {
    this.activeView = viewId;
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
    
    const targetSection = document.getElementById(`view-${viewId}`);
    if (targetSection) targetSection.classList.add('active');
    
    const targetNavBtn = document.querySelector(`.nav-btn[data-view="${viewId}"]`);
    if (targetNavBtn) targetNavBtn.classList.add('active');

    const heroBanner = document.getElementById('hero-banner');
    if (heroBanner) {
      heroBanner.style.display = viewId === 'marketplace' ? 'block' : 'none';
    }

    if (viewId === 'workshops') this.renderWorkshops();
    if (viewId === 'matchmaker') this.renderSmartMatches();
    if (viewId === 'requests') this.renderRequests();
    if (viewId === 'profile') this.renderProfile();
    if (viewId === 'workspace') this.initWhiteboardCanvasSize();
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderUserHeader() {
    const u = this.getCurrentUser();
    const headerAvatar = document.getElementById('header-user-avatar');
    const userKarma = document.getElementById('user-karma');
    const profileKarma = document.getElementById('profile-karma-val');
    const requestsCount = document.getElementById('requests-count');

    if (headerAvatar) headerAvatar.textContent = u.avatar;
    if (userKarma) userKarma.textContent = u.karma;
    if (profileKarma) profileKarma.textContent = u.karma;
    if (requestsCount) {
      requestsCount.textContent = this.state.requests.filter(r => r.status === 'pending').length;
    }
    
    const wsCountEl = document.getElementById('workshops-count');
    if (wsCountEl && this.state.workshops) {
      wsCountEl.textContent = `${this.state.workshops.length} Live`;
    }
  }

  // --- Workshops Engine ---
  getHackathonType(workshop) {
    if (workshop.hackathonType) return workshop.hackathonType;
    if (workshop.category === 'AI & Machine Learning') return 'AI & Machine Learning';
    if (workshop.category === 'Web & Full-Stack') return 'Web & Full-Stack';
    if (workshop.category === 'DevOps & Cloud') return 'DevOps & Cloud';
    return workshop.category || 'Open Innovation';
  }

  filterHackathons() {
    this.renderWorkshops();
  }

  getUserSkills(userId) {
    const user = this.state.users.find(item => item.id === userId);
    const listedSkills = this.state.skills
      .filter(skill => skill.studentId === userId && skill.type === 'offer')
      .map(skill => skill.title);
    const profileSkills = user && user.offers ? user.offers.map(skill => skill.title || skill) : [];
    return [...new Set([...listedSkills, ...profileSkills])];
  }

  openTeamBuilder(workshopId) {
    const workshop = this.state.workshops.find(item => item.id === workshopId);
    if (!workshop) return;
    this.selectedHackathonId = workshopId;
    const title = document.getElementById('team-builder-title');
    if (title) title.textContent = `Build Your Team: ${workshop.title}`;
    this.renderTeamBuilder();
    this.openModal('team-builder-modal');
  }

  renderTeamBuilder() {
    const container = document.getElementById('team-builder-content');
    const workshop = this.state.workshops.find(item => item.id === this.selectedHackathonId);
    if (!container || !workshop) return;

    const currentUser = this.getCurrentUser();
    const candidates = this.state.users
      .filter(user => user.id !== currentUser.id)
      .map(user => {
        const skills = this.getUserSkills(user.id);
        const haystack = `${skills.join(' ')} ${user.major || ''}`.toLowerCase();
        const matches = (workshop.tags || []).filter(tag => haystack.includes(tag.toLowerCase()));
        return { user, skills, matches };
      })
      .sort((a, b) => b.matches.length - a.matches.length);

    const requests = this.state.hackathonRequests || [];
    const selectedIds = requests
      .filter(request => request.hackathonId === workshop.id && request.status !== 'declined')
      .map(request => request.userId);
    const selectedUsers = this.state.users.filter(user => selectedIds.includes(user.id));
    const teamMembers = [currentUser, ...selectedUsers];
    const allSkills = [...new Set(teamMembers.flatMap(user => this.getUserSkills(user.id)))];

    container.innerHTML = `
      <div class="reciprocal-box">
        <strong>🏆 ${this.getHackathonType(workshop)} Hackathon</strong><br>
        Required focus: ${(workshop.tags || []).join(', ')}
      </div>
      <div class="profile-section-card" style="margin: 18px 0;">
        <div class="card-title-row"><h3>🧩 Your Team Skills In One Frame</h3><span>${teamMembers.length} member${teamMembers.length === 1 ? '' : 's'}</span></div>
        <div class="card-tags">
          ${teamMembers.map(user => `<span class="tag">${user.avatar} @${user.username}: ${this.getUserSkills(user.id).join(', ') || 'Skills not added yet'}</span>`).join('')}
        </div>
        <p style="margin-top: 12px;"><strong>Combined coverage:</strong> ${allSkills.join(' • ') || 'Add skills to your profile'}</p>
      </div>
      <h3>Find People With Complementary Skills</h3>
      <div class="skills-grid" style="margin-top: 14px;">
        ${candidates.map(({ user, skills, matches }) => {
          const request = requests.find(item => item.hackathonId === workshop.id && item.userId === user.id && item.senderId === currentUser.id);
          const button = request ? '<button class="btn btn-sm btn-outline" disabled>✅ Request Sent</button>' : `<button class="btn btn-sm btn-primary" onclick="app.sendHackathonRequest('${user.id}')">✉️ Invite To Team</button>`;
          return `<div class="skill-card">
            <div class="card-header-student"><div class="student-avatar">${user.avatar}</div><div class="student-info"><h4>${user.name}</h4><p>@${user.username} • ${user.major || 'Student'}</p></div></div>
            <p class="card-desc">${skills.join(' • ') || 'No teaching skills listed yet'}</p>
            <div class="card-tags">${matches.length ? matches.map(match => `<span class="tag">🎯 ${match}</span>`).join('') : '<span class="tag">Open to collaborate</span>'}</div>
            <div class="card-footer"><span>${matches.length} matching skill${matches.length === 1 ? '' : 's'}</span>${button}</div>
          </div>`;
        }).join('')}
      </div>`;
  }

  sendHackathonRequest(userId) {
    const workshop = this.state.workshops.find(item => item.id === this.selectedHackathonId);
    const currentUser = this.getCurrentUser();
    if (!workshop || !currentUser || userId === currentUser.id) return;
    if (!this.state.hackathonRequests) this.state.hackathonRequests = [];
    const alreadySent = this.state.hackathonRequests.some(request =>
      request.hackathonId === workshop.id && request.userId === userId && request.senderId === currentUser.id
    );
    if (alreadySent) return;

    this.state.hackathonRequests.push({
      id: `hack_req_${Date.now()}`,
      hackathonId: workshop.id,
      senderId: currentUser.id,
      userId,
      status: 'pending',
      createdAt: new Date().toISOString()
    });
    this.saveState();
    this.renderTeamBuilder();
    this.showToast('Hackathon team request sent!');
  }

  clearHackathonSearch() {
    const input = document.getElementById('hackathon-search');
    const typeFilter = document.getElementById('hackathon-type-filter');
    if (input) input.value = '';
    if (typeFilter) typeFilter.value = 'all';
    this.renderWorkshops();
  }

  renderWorkshops() {
    const grid = document.getElementById('workshops-grid');
    if (!grid || !this.state.workshops) return;

    const searchInput = document.getElementById('hackathon-search');
    const typeFilter = document.getElementById('hackathon-type-filter');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const selectedType = typeFilter ? typeFilter.value : 'all';
    const events = this.state.workshops.filter(ws => {
      const hackathonType = this.getHackathonType(ws);
      const searchableText = [
        ws.title, ws.description, ws.hostName, ws.category, hackathonType, ...(ws.tags || [])
      ].join(' ').toLowerCase();
      return (!query || searchableText.includes(query)) &&
        (selectedType === 'all' || hackathonType === selectedType);
    });

    const clearButton = document.getElementById('hackathon-search-clear');
    if (clearButton) clearButton.style.display = query || selectedType !== 'all' ? 'block' : 'none';

    if (events.length === 0) {
      grid.innerHTML = '<div class="empty-state"><h3>No hackathons found</h3><p>Try another search term or choose a different hackathon type.</p></div>';
      return;
    }

    grid.innerHTML = events.map(ws => `
      <div class="skill-card">
        <div class="skill-card-type-bar type-bar-offer"></div>
        
        <div class="card-header-student">
          <div class="student-avatar">${ws.avatar}</div>
          <div class="student-info">
            <h4>${ws.hostName}</h4>
            <p>@${ws.username} • Hackathon Host</p>
          </div>
          <span class="card-badge-type badge-offer">
            🏆 ${this.getHackathonType(ws)} Hackathon
          </span>
        </div>

        <h3 class="card-title">${ws.title}</h3>
        <p class="card-desc">${ws.description}</p>

        <div class="reciprocal-box" style="background: rgba(16, 185, 129, 0.08); border-color: rgba(16, 185, 129, 0.3);">
          <strong>📅 Date & Time:</strong> ${ws.date} at ${ws.time} (${ws.duration})<br>
          <strong>🎟️ Seats Reserved:</strong> ${ws.seatsFilled} / ${ws.totalSeats} seats filled
        </div>

        <div class="card-tags">
              <span class="tag" style="background: rgba(6, 182, 212, 0.15); color: var(--primary);">📁 ${this.getHackathonType(ws)}</span>
          ${ws.tags.map(t => `<span class="tag">#${t}</span>`).join('')}
        </div>

        <div class="card-footer">
          <div class="rating-display">
            ⭐ 4.95 <span style="font-weight:400; color:var(--text-sub);">(Group Lab)</span>
          </div>

          <div class="card-actions">
              <button class="btn btn-sm btn-primary" onclick="app.openTeamBuilder('${ws.id}')">👥 Find Teammates</button>
            <button class="btn btn-sm ${ws.isRSVP ? 'btn-outline' : 'btn-success'}" onclick="app.toggleRSVP('${ws.id}')">
              ${ws.isRSVP ? '✅ Reserved (Cancel)' : '🎟️ RSVP Seat (+1 Karma)'}
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  toggleRSVP(workshopId) {
    const ws = this.state.workshops.find(w => w.id === workshopId);
    if (!ws) return;
    const u = this.getCurrentUser();

    if (ws.isRSVP) {
      ws.isRSVP = false;
      ws.seatsFilled = Math.max(0, ws.seatsFilled - 1);
      this.showToast(`Canceled RSVP for "${ws.title}"`);
    } else {
      if (ws.seatsFilled >= ws.totalSeats) {
        alert('Sorry, this workshop is fully booked!');
        return;
      }
      ws.isRSVP = true;
      ws.seatsFilled++;
      u.karma += 1;
      this.showToast(`🎉 Reserved your seat! +1 Karma credit awarded.`);
    }

    this.saveState();
    this.renderUserHeader();
    this.renderWorkshops();
  }

  handleHostWorkshop(event) {
    event.preventDefault();
    const u = this.getCurrentUser();
    const title = document.getElementById('ws-title').value.trim();
    const category = document.getElementById('ws-category').value;
    const duration = document.getElementById('ws-duration').value;
    const date = document.getElementById('ws-date').value;
    const time = document.getElementById('ws-time').value;
    const totalSeats = parseInt(document.getElementById('ws-seats').value, 10) || 30;
    const description = document.getElementById('ws-description').value.trim();

    const newWorkshop = {
      id: `ws_${Date.now()}`,
      title,
      hostName: u.name,
      username: u.username,
      avatar: u.avatar,
      category,
      date,
      time,
      duration,
      seatsFilled: 1,
      totalSeats,
      isRSVP: true,
      tags: [category, 'Live Bootcamp'],
      description
    };

    this.state.workshops.unshift(newWorkshop);
    u.karma += 2;

    this.saveState();
    this.closeModal('host-workshop-modal');
    event.target.reset();
    this.renderUserHeader();
    this.renderWorkshops();
    this.switchView('workshops');
    this.showToast('🎉 Published your Live CS Workshop! +2 Karma awarded.');
  }

  setCategory(category) {
    this.activeCategory = category;
    document.querySelectorAll('.category-pills .pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
    this.filterMarketplace();
  }

  clearSearch() {
    const input = document.getElementById('search-input');
    if (input) input.value = '';
    const clearBtn = document.getElementById('search-clear');
    if (clearBtn) clearBtn.style.display = 'none';
    this.filterMarketplace();
  }

  filterMarketplace() {
    const queryInput = document.getElementById('search-input');
    const typeFilterInput = document.getElementById('filter-type');
    const modeFilterInput = document.getElementById('filter-mode');
    const levelFilterInput = document.getElementById('filter-level');

    const query = queryInput ? queryInput.value.toLowerCase().trim() : '';
    const typeFilter = typeFilterInput ? typeFilterInput.value.toLowerCase() : 'all';
    const modeFilter = modeFilterInput ? modeFilterInput.value.toLowerCase() : 'all';
    const levelFilter = levelFilterInput ? levelFilterInput.value.toLowerCase() : 'all';

    const clearBtn = document.getElementById('search-clear');
    if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';

    const filtered = this.state.skills.filter(item => {
      const matchQuery = !query || 
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.studentName.toLowerCase().includes(query) ||
        (item.username && item.username.toLowerCase().includes(query)) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(query)));

      let matchCat = this.activeCategory === 'all';
      if (!matchCat && item.category) {
        const catA = item.category.toLowerCase();
        const catB = this.activeCategory.toLowerCase();
        matchCat = catA === catB || catA.includes(catB) || catB.includes(catA) ||
                   (catB.includes('web') && (catA.includes('web') || catA.includes('programming'))) ||
                   (catB.includes('ai') && (catA.includes('ai') || catA.includes('machine'))) ||
                   (catB.includes('data') && (catA.includes('data') || catA.includes('sql')));
      }

      const itemType = (item.type || 'offer').toLowerCase();
      const itemMode = (item.mode || 'online').toLowerCase();
      const itemLevel = (item.level || 'intermediate').toLowerCase();

      const matchType = typeFilter === 'all' || itemType === typeFilter;
      const matchMode = modeFilter === 'all' || itemMode === modeFilter;
      const matchLevel = levelFilter === 'all' || itemLevel === levelFilter;

      return matchQuery && matchCat && matchType && matchMode && matchLevel;
    });

    this.renderSkillsGrid(filtered);
  }

  renderSkillsGrid(skillsList) {
    const grid = document.getElementById('skills-grid');
    if (!skillsList || skillsList.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted); background: var(--bg-card); border-radius: var(--radius-lg); border: 1px dashed var(--border-color);">
          <div style="font-size: 3rem; margin-bottom: 10px;">🔍</div>
          <h3>No CS skills match your selected option filters</h3>
          <p style="margin-bottom: 16px;">Try changing dropdown options or selecting another category!</p>
          <button class="btn btn-sm btn-outline" onclick="app.resetAllFilters()">🔄 Reset All Option Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = skillsList.map(skill => `
      <div class="skill-card">
        <div class="skill-card-type-bar ${skill.type === 'offer' ? 'type-bar-offer' : 'type-bar-seek'}"></div>
        
        <div class="card-header-student">
          <div class="student-avatar">${skill.avatar}</div>
          <div class="student-info">
            <h4>${skill.studentName}</h4>
            <p>@${skill.username || 'student'} • ${skill.major}</p>
          </div>
          <span class="card-badge-type ${skill.type === 'offer' ? 'badge-offer' : 'badge-seek'}">
            ${skill.type === 'offer' ? '🟢 Offering' : '🔵 Seeking'}
          </span>
        </div>

        <h3 class="card-title">${skill.title}</h3>
        <p class="card-desc">${skill.description}</p>

        ${skill.reciprocal ? `
          <div class="reciprocal-box">
            <strong>🔄 Reciprocal:</strong> ${skill.reciprocal}
          </div>
        ` : ''}

        <div class="card-tags">
          <span class="tag" style="background: rgba(6, 182, 212, 0.15); color: var(--primary);">📁 ${skill.category}</span>
          <span class="tag">📍 ${skill.mode}</span>
          <span class="tag">⚡ ${skill.level}</span>
          ${skill.tags.map(t => `<span class="tag">#${t}</span>`).join('')}
        </div>

        <div class="card-footer">
          <div class="rating-display">
            ⭐ ${skill.rating} <span style="font-weight:400; color:var(--text-sub);">(${skill.reviewsCount})</span>
          </div>

          <div class="card-actions">
            <button class="btn btn-sm btn-outline" onclick="app.openChatModal('@${skill.username || 'student'}', '${skill.avatar}')">💬 Chat</button>
            <button class="btn btn-sm btn-primary" onclick="app.openProposeModal('${skill.id}')">🚀 Request Swap</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  resetAllFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('filter-type').value = 'all';
    document.getElementById('filter-mode').value = 'all';
    document.getElementById('filter-level').value = 'all';
    this.setCategory('all');
  }

  renderMarketplace() {
    this.filterMarketplace();
  }

  renderSmartMatches() {
    const container = document.getElementById('matcher-container');
    const u = this.getCurrentUser();
    const userOffersStr = (u.offers || []).map(o => o.title.toLowerCase()).join(' ');

    const matches = this.state.skills
      .filter(skill => skill.studentId !== u.id)
      .map(skill => {
        let score = 55;
        if (skill.type === 'offer') {
          if (skill.category.includes('DevOps') || skill.title.toLowerCase().includes('docker')) score += 40;
          if (skill.title.toLowerCase().includes('french')) score += 35;
        }
        if (skill.reciprocal) {
          if (skill.reciprocal.toLowerCase().includes('react') && userOffersStr.includes('react')) score += 40;
          if (skill.reciprocal.toLowerCase().includes('python') && userOffersStr.includes('python')) score += 35;
        }
        return { skill, score: Math.min(score, 98) };
      })
      .filter(m => m.score >= 60)
      .sort((a, b) => b.score - a.score);

    document.getElementById('match-badge').textContent = `${matches.length} Matches`;

    if (matches.length === 0) {
      container.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);"><h3>No reciprocal matches calculated yet</h3></div>`;
      return;
    }

    container.innerHTML = matches.map(({ skill, score }) => `
      <div class="matcher-card">
        <div class="match-score-badge">✨ ${score}% Reciprocal Match</div>

        <div class="card-header-student">
          <div class="student-avatar">${skill.avatar}</div>
          <div class="student-info">
            <h4>${skill.studentName} (@${skill.username})</h4>
            <p>${skill.major}</p>
          </div>
        </div>

        <div class="match-flow">
          <div class="flow-side">
            <span>YOU TEACH</span>
            <strong>CS Coding & Development</strong>
          </div>
          <div class="flow-arrow">⇄</div>
          <div class="flow-side">
            <span>@${skill.username.toUpperCase()} TEACHES</span>
            <strong>${skill.title}</strong>
          </div>
        </div>

        <p class="card-desc">${skill.description}</p>

        <div style="display: flex; gap: 10px; margin-top: 18px;">
          <button class="btn btn-outline btn-block" onclick="app.openChatModal('@${skill.username}', '${skill.avatar}')">💬 Discuss Details</button>
          <button class="btn btn-success btn-block" onclick="app.openProposeModal('${skill.id}')">⚡ One-Click Proposal</button>
        </div>
      </div>
    `).join('');
  }

  setRequestsTab(tab) {
    this.activeRequestsTab = tab;
    document.querySelectorAll('.subtab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`tab-${tab}`).classList.add('active');
    this.renderRequests();
  }

  renderRequests() {
    const listContainer = document.getElementById('requests-list');
    const filtered = this.state.requests.filter(req => {
      if (this.activeRequestsTab === 'incoming') return req.type === 'incoming' && req.status === 'pending';
      if (this.activeRequestsTab === 'outgoing') return req.type === 'outgoing' && req.status === 'pending';
      if (this.activeRequestsTab === 'accepted') return req.status === 'accepted';
      if (this.activeRequestsTab === 'completed') return req.status === 'completed';
      return true;
    });

    document.getElementById('count-incoming').textContent = this.state.requests.filter(r => r.type === 'incoming' && r.status === 'pending').length;
    document.getElementById('count-outgoing').textContent = this.state.requests.filter(r => r.type === 'outgoing' && r.status === 'pending').length;
    document.getElementById('count-accepted').textContent = this.state.requests.filter(r => r.status === 'accepted').length;

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div style="text-align: center; padding: 50px 20px; color: var(--text-muted); background: var(--bg-card); border-radius: var(--radius-lg);">
          <div style="font-size: 2.5rem; margin-bottom: 8px;">📬</div>
          <h4>No ${this.activeRequestsTab} requests found</h4>
        </div>
      `;
      return;
    }

    listContainer.innerHTML = filtered.map(req => `
      <div class="request-card">
        <div class="req-left">
          <div class="student-avatar">${req.senderAvatar || '👨‍🎓'}</div>
          <div class="req-details">
            <h4>${req.topic}</h4>
            <p><strong>With:</strong> ${req.senderName} • "${req.message}"</p>
            <div class="req-meta">
              <span>📅 ${req.date} at ${req.time}</span>
              <span>⏳ ${req.duration}</span>
              <span>📍 ${req.format}</span>
            </div>
          </div>
        </div>

        <div class="req-actions">
          ${req.status === 'pending' && req.type === 'incoming' ? `
            <button class="btn btn-sm btn-outline" onclick="app.updateRequestStatus('${req.id}', 'declined')">Decline</button>
            <button class="btn btn-sm btn-success" onclick="app.updateRequestStatus('${req.id}', 'accepted')">Accept Request</button>
          ` : ''}

          ${req.status === 'pending' && req.type === 'outgoing' ? `
            <span class="badge-tag level-intermediate">Pending Acceptance</span>
          ` : ''}

          ${req.status === 'accepted' ? `
            <button class="btn btn-sm btn-primary" onclick="app.launchWorkspace('${req.topic}', '${req.senderName}')">🚀 Enter Workspace Studio</button>
          ` : ''}

          ${req.status === 'completed' ? `
            <span class="badge-tag level-expert">✅ Session Completed (+1 Karma)</span>
          ` : ''}
        </div>
      </div>
    `).join('');
  }

  updateRequestStatus(reqId, newStatus) {
    const req = this.state.requests.find(r => r.id === reqId);
    if (req) {
      req.status = newStatus;
      this.saveState();
      this.renderRequests();
      this.renderUserHeader();
      this.showToast(`Request ${newStatus}!`);
    }
  }

  openModal(modalId) { document.getElementById(modalId).classList.add('active'); }
  closeModal(modalId) { document.getElementById(modalId).classList.remove('active'); }

  handlePostSkill(event) {
    event.preventDefault();
    const u = this.getCurrentUser();
    const type = document.querySelector('input[name="post_type"]:checked').value;
    const title = document.getElementById('post-title').value.trim();
    const category = document.getElementById('post-category').value;
    const level = document.getElementById('post-level').value;
    const mode = document.getElementById('post-mode').value;
    const reciprocal = document.getElementById('post-reciprocal').value.trim();
    const description = document.getElementById('post-description').value.trim();
    const tagsStr = document.getElementById('post-tags').value.trim();
    const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()) : [category];

    const newSkill = {
      id: `cs_${Date.now()}`,
      studentId: u.id,
      studentName: u.name,
      username: u.username,
      avatar: u.avatar,
      major: u.major,
      type, title, category, level, mode, reciprocal, description, tags,
      rating: 5.0, reviewsCount: 1
    };

    this.state.skills.unshift(newSkill);
    if (!u.offers) u.offers = [];
    if (!u.seeks) u.seeks = [];

    if (type === 'offer') {
      u.offers.push({ id: newSkill.id, title, category, level });
    } else {
      u.seeks.push({ id: newSkill.id, title, category, level });
    }

    this.saveState();
    this.closeModal('post-skill-modal');
    event.target.reset();
    this.renderMarketplace();
    this.renderProfile();
    this.showToast('CS Skill listing published successfully!');
  }

  openProposeModal(skillId) {
    const skill = this.state.skills.find(s => s.id === skillId);
    if (!skill) return;

    document.getElementById('propose-target-id').value = skill.id;
    document.getElementById('proposal-recipient-info').innerHTML = `
      <strong>Partner:</strong> ${skill.studentName} (@${skill.username}) • ${skill.major}<br>
      <small style="color:var(--text-muted)">CS Field: ${skill.title}</small>
    `;
    document.getElementById('propose-topic').value = `${skill.title} 🔀 ${skill.reciprocal || 'Code Swap'}`;
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('propose-date').value = tomorrow.toISOString().split('T')[0];
    document.getElementById('propose-time').value = '15:00';
    this.openModal('propose-modal');
  }

  handleProposeExchange(event) {
    event.preventDefault();
    const u = this.getCurrentUser();
    const skillId = document.getElementById('propose-target-id').value;
    const skill = this.state.skills.find(s => s.id === skillId);

    const newRequest = {
      id: `req_${Date.now()}`,
      senderName: skill ? `@${skill.username}` : 'CS Partner',
      senderAvatar: skill ? skill.avatar : '👨‍💻',
      type: 'outgoing',
      topic: document.getElementById('propose-topic').value,
      date: document.getElementById('propose-date').value,
      time: document.getElementById('propose-time').value,
      duration: document.getElementById('propose-duration').value,
      format: document.getElementById('propose-format').value,
      message: document.getElementById('propose-message').value,
      status: 'pending'
    };

    this.state.requests.unshift(newRequest);
    this.saveState();
    this.closeModal('propose-modal');
    this.showToast('Proposal sent! Track it under Requests & Sessions.');
    this.switchView('requests');
    this.setRequestsTab('outgoing');
  }

  openChatModal(name, avatar) {
    const u = this.getCurrentUser();
    document.getElementById('chat-modal-name').textContent = name;
    document.getElementById('chat-modal-avatar').textContent = avatar;
    const messagesBox = document.getElementById('direct-chat-messages');
    messagesBox.innerHTML = `
      <div class="chat-msg system"><span>Direct conversation with ${name}</span></div>
      <div class="chat-msg partner"><strong>${name}:</strong> Hey @${u.username}! Saw your CS exchange post. How can I help?</div>
    `;
    this.openModal('chat-modal');
  }

  sendDirectMessage() {
    const input = document.getElementById('direct-chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    const messagesBox = document.getElementById('direct-chat-messages');
    messagesBox.innerHTML += `<div class="chat-msg me"><strong>You:</strong> ${msg}</div>`;
    input.value = '';
    messagesBox.scrollTop = messagesBox.scrollHeight;

    setTimeout(() => {
      const name = document.getElementById('chat-modal-name').textContent;
      messagesBox.innerHTML += `<div class="chat-msg partner"><strong>${name}:</strong> That sounds awesome! Send over a proposal and let's start coding!</div>`;
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }, 1200);
  }

  launchWorkspace(topic, partnerName) {
    const u = this.getCurrentUser();
    document.getElementById('ws-session-title').textContent = topic;
    document.getElementById('ws-partner-tag').textContent = `Partner: ${partnerName}`;
    document.getElementById('ws-partner-name').textContent = partnerName;
    document.getElementById('ws-local-name').textContent = `You (@${u.username})`;
    document.getElementById('ws-local-avatar').textContent = u.avatar;
    this.switchView('workspace');
    this.showToast('Entered Virtual Workspace Studio!');
  }

  switchStudioTab(tab) {
    document.querySelectorAll('.studio-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.studio-tab-content').forEach(c => c.classList.remove('active'));
    document.getElementById(`stab-${tab}`).classList.add('active');
    document.getElementById(`studio-${tab}-container`).classList.add('active');
    if (tab === 'whiteboard') this.initWhiteboardCanvasSize();
  }

  clearScratchpad() {
    document.getElementById('workspace-scratchpad').value = '';
    localStorage.removeItem('ws_scratchpad');
  }

  loadSavedScratchpad() {
    const textarea = document.getElementById('workspace-scratchpad');
    if (!textarea) return;
    const u = this.getCurrentUser();
    const saved = localStorage.getItem('ws_scratchpad');
    if (saved) {
      textarea.value = saved;
    } else {
      textarea.value = `# 📝 Collaborative Computer Science Code Editor & Notes\n\n---\n## Topic: PyTorch Deep Learning 🔀 Full-Stack React Web Dev\n\n### 🤖 PyTorch Neural Network Setup (@dev_patel):\n\`\`\`python\nimport torch\nimport torch.nn as nn\n\nclass ImageClassifier(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.conv1 = nn.Conv2d(3, 32, kernel_size=3, padding=1)\n        self.relu = nn.ReLU()\n        self.fc = nn.Linear(32 * 32 * 32, 10)\n        \n    def forward(self, x):\n        return self.fc(self.relu(self.conv1(x)))\n\`\`\`\n\n---\n### 🌐 React Async Data Fetching (@${u.username}):\n\`\`\`javascript\nimport { useState, useEffect } from 'react';\n\nexport function ModelStatus() {\n  const [status, setStatus] = useState('Loading...');\n  \n  useEffect(() => {\n    fetch('/api/skills')\n      .then(res => res.json())\n      .then(data => setStatus('Ready! ' + data.length + ' CS skills loaded.'));\n  }, []);\n  \n  return <div className="status">{status}</div>;\n}\n\`\`\`\n`;
    }
    textarea.addEventListener('input', () => {
      localStorage.setItem('ws_scratchpad', textarea.value);
    });
  }

  toggleTimer() {
    const btn = document.getElementById('btn-timer-toggle');
    if (this.timerRunning) {
      clearInterval(this.timerInterval);
      this.timerRunning = false;
      btn.textContent = '▶';
    } else {
      this.timerRunning = true;
      btn.textContent = '⏸';
      this.timerInterval = setInterval(() => {
        if (this.timerSeconds > 0) {
          this.timerSeconds--;
          this.updateTimerDisplay();
        } else {
          clearInterval(this.timerInterval);
          this.timerRunning = false;
          alert('Session timer complete! Time to swap roles or finish!');
        }
      }, 1000);
    }
  }

  resetTimer() {
    clearInterval(this.timerInterval);
    this.timerRunning = false;
    this.timerSeconds = 45 * 60;
    document.getElementById('btn-timer-toggle').textContent = '▶';
    this.updateTimerDisplay();
  }

  updateTimerDisplay() {
    const mins = Math.floor(this.timerSeconds / 60);
    const secs = this.timerSeconds % 60;
    document.getElementById('timer-display').textContent = 
      `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  initWhiteboard() {
    const canvas = document.getElementById('whiteboard-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const startDraw = (e) => {
      this.isDrawing = true;
      const rect = canvas.getBoundingClientRect();
      this.lastX = e.clientX - rect.left;
      this.lastY = e.clientY - rect.top;
    };

    const draw = (e) => {
      if (!this.isDrawing) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ctx.strokeStyle = document.getElementById('wb-color').value;
      ctx.lineWidth = document.getElementById('wb-size').value;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(this.lastX, this.lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
      this.lastX = x;
      this.lastY = y;
    };

    const stopDraw = () => { this.isDrawing = false; };
    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);
  }

  initWhiteboardCanvasSize() {
    const canvas = document.getElementById('whiteboard-canvas');
    if (canvas && canvas.parentElement) {
      canvas.width = canvas.parentElement.clientWidth || 650;
      canvas.height = 380;
    }
  }

  clearWhiteboard() {
    const canvas = document.getElementById('whiteboard-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  toggleMedia(type) {
    if (type === 'mic') {
      const btn = document.getElementById('btn-toggle-mic');
      const status = document.getElementById('mic-status');
      const isMuted = btn.classList.contains('active');
      btn.classList.toggle('active');
      btn.textContent = isMuted ? '🎙️ Unmute Mic' : '🎙️ Mute Mic';
      status.textContent = isMuted ? '🎙️ Off' : '🎙️ On';
    } else {
      const btn = document.getElementById('btn-toggle-cam');
      const status = document.getElementById('cam-status');
      const isHidden = btn.classList.contains('active');
      btn.classList.toggle('active');
      btn.textContent = isHidden ? '📹 Show Cam' : '📹 Hide Cam';
      status.textContent = isHidden ? '📹 Off' : '📹 On';
    }
  }

  sendSessionMessage() {
    const input = document.getElementById('session-chat-input');
    const msg = input.value.trim();
    if (!msg) return;
    const messagesBox = document.getElementById('session-chat-messages');
    messagesBox.innerHTML += `<div class="chat-msg me"><strong>You:</strong> ${msg}</div>`;
    input.value = '';
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  openFinishSessionModal() { this.openModal('finish-modal'); }

  setRating(rating) {
    this.selectedRating = rating;
    const stars = document.querySelectorAll('#star-selector span');
    stars.forEach((star, index) => {
      star.classList.toggle('selected', index < rating);
    });
  }

  handleFinishSession(event) {
    event.preventDefault();
    const u = this.getCurrentUser();
    u.karma += 1;
    const activeReq = this.state.requests.find(r => r.status === 'accepted');
    if (activeReq) activeReq.status = 'completed';

    this.saveState();
    this.closeModal('finish-modal');
    this.renderUserHeader();
    this.switchView('requests');
    this.setRequestsTab('completed');
    this.showToast('🎉 Code session finalized! +1 Karma credit awarded.');
  }

  renderProfile() {
    const u = this.getCurrentUser();
    const profileDisplayName = document.getElementById('profile-display-name');
    const profileUsername = document.getElementById('profile-username-tag');
    const profileMajor = document.getElementById('profile-major-tag');
    const profileBio = document.getElementById('profile-bio');
    const profileAvatar = document.getElementById('profile-avatar-icon');
    const profileKarma = document.getElementById('profile-karma-val');

    if (profileDisplayName) profileDisplayName.textContent = u.name || 'Student Engineer';
    if (profileUsername) profileUsername.textContent = `@${u.username || 'student'}`;
    const profileName = document.getElementById('profile-name');
    if (profileName) profileName.textContent = `@${u.username || 'student'}`;
    if (profileMajor) profileMajor.textContent = u.major || 'Computer Science';
    if (profileBio) profileBio.textContent = u.bio || '';
    if (profileAvatar) profileAvatar.textContent = u.avatar || '👨‍💻';
    if (profileKarma) profileKarma.textContent = u.karma;

      const univEl = document.getElementById('profile-univ-text');
      if (univEl) univEl.textContent = u.major || 'Computer Science';

    const ghEl = document.getElementById('profile-github-text');
    if (ghEl) ghEl.textContent = `🐙 GitHub: github.com/${u.github || 'username'}`;

    const dcEl = document.getElementById('profile-discord-text');
    if (dcEl) dcEl.textContent = `💬 Discord: ${u.discord || 'username#0000'}`;

    const userOffers = (u.offers && u.offers.length > 0) ? u.offers : this.state.skills.filter(s => s.studentId === u.id && s.type === 'offer');
    const userSeeks = (u.seeks && u.seeks.length > 0) ? u.seeks : this.state.skills.filter(s => s.studentId === u.id && s.type === 'seek');

    const offersList = document.getElementById('my-offers-list');
    offersList.innerHTML = userOffers.length > 0 ? userOffers.map(o => `
      <div class="my-skill-item">
        <div>
          <strong>${o.title}</strong>
          <div style="font-size:0.75rem; color:var(--text-muted);">${o.category || 'CS Skill'} • ${o.level || 'Advanced'}</div>
        </div>
        <span class="badge-tag level-expert">Active CS Tutor</span>
      </div>
    `).join('') : '<div style="color:var(--text-muted); padding:10px;">No skills offered yet. Click "+ Add New" above!</div>';

    const seeksList = document.getElementById('my-seeks-list');
    seeksList.innerHTML = userSeeks.length > 0 ? userSeeks.map(s => `
      <div class="my-skill-item">
        <div>
          <strong>${s.title ? s.title : String(s)}</strong>
          <div style="font-size:0.75rem; color:var(--text-muted);">${s.category || 'Tech'} • ${s.level || 'Intermediate'}</div>
        </div>
        <span class="badge-tag level-intermediate">Seeking Help</span>
      </div>
    `).join('') : '<div style="color:var(--text-muted); padding:10px;">No skills sought yet. Click "+ Add New" above!</div>';
  }

  showToast(message) {
    const container = document.getElementById('toast');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }
}

let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new SkillBridgeApp();
  window.app = app;
});