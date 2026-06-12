import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const DEMO_CREDENTIALS = {
  username: 'admin',
  password: 'Candy!123'
};
const AUTH_STORAGE_KEY = 'personal-homepage-demo-authenticated';
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000;
const LOGIN_SUCCESS_REDIRECT_URL = 'https://acrobat-forum-male-citations.trycloudflare.com';

const skills = [
  { name: '前端体验设计', level: 85, note: '关注清晰的信息层级、响应式布局与可访问的交互细节。' },
  { name: '内容组织', level: 76, note: '擅长把背景、能力与项目成果整理成易浏览的页面结构。' },
  { name: '协作沟通', level: 68, note: '重视需求澄清、进度同步与稳定交付，适合跨角色协作。' }
];

const projects = [
  {
    name: '作品集页面整理',
    type: '内容与界面优化',
    description: '围绕个人介绍、能力展示与项目摘要进行结构梳理，让访问者快速理解重点信息。',
    stack: 'React / Vite / CSS',
    link: '#'
  },
  {
    name: '静态站点发布流程',
    type: '前端工程实践',
    description: '使用静态构建与自动化部署流程交付公开页面，并保留本地检查与构建验证步骤。',
    stack: 'GitHub / Cloudflare Pages',
    link: '#'
  }
];

function LoginGate({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) {
      localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      setError('');
      onLogin();
      window.location.assign(LOGIN_SUCCESS_REDIRECT_URL);
      return;
    }

    setError('演示账号或密码不正确，请确认输入后重试。');
  }

  return (
    <main className="login-page" aria-label="演示登录门禁">
      <section className="login-shell">
        <div className="login-copy">
          <p className="eyebrow">Demo Login</p>
          <h1>欢迎访问个人主页</h1>
          <p className="lead">请输入预设演示凭据后进入站点。该登录页仅用于前端演示与页面门禁体验。</p>
        </div>

        <form className="login-card" onSubmit={handleSubmit}>
          <div>
            <h2>登录</h2>
            <p>请输入已配置的演示登录凭据。页面不会展示具体账号或密码。</p>
          </div>

          <label>
            <span>用户名</span>
            <input
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="请输入用户名"
            />
          </label>

          <label>
            <span>密码</span>
            <input
              autoComplete="current-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="请输入密码"
            />
          </label>

          {error ? <p className="form-error" role="alert">{error}</p> : null}

          <button className="button primary" type="submit">进入主页</button>
          <p className="login-footnote">登录状态仅保存在当前浏览器 localStorage。登录成功将跳转到演示目标地址。</p>
        </form>
      </section>
    </main>
  );
}

function Homepage({ onLogout }) {
  return (
    <main id="top">
      <header className="site-header">
        <nav className="nav container" aria-label="主导航">
          <a className="brand" href="#top">个人主页</a>
          <div className="nav-links">
            <a href="#about">个人介绍</a>
            <a href="#skills">技能展示</a>
            <a href="#projects">项目经历</a>
            <a href="#contact">联系方式</a>
            <button className="logout-button" type="button" onClick={onLogout}>退出登录</button>
          </div>
        </nav>
      </header>

      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Personal Homepage</p>
            <h1>你好，我是<span>个人主页</span></h1>
            <p className="lead">这里是一份面向公开展示的简洁个人主页，用于介绍方向、能力与近期作品。</p>
            <div className="actions" aria-label="主要行动入口">
              <a className="button primary" href="#projects">查看项目</a>
              <a className="button secondary" href="#contact">联系我</a>
            </div>
          </div>

          <aside className="hero-card" aria-label="个人摘要">
            <div className="avatar" aria-hidden="true">头像</div>
            <dl className="summary-list">
              <div><dt>定位</dt><dd>前端与内容体验</dd></div>
              <div><dt>城市</dt><dd>远程协作友好</dd></div>
              <div><dt>状态</dt><dd>欢迎交流</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section section-soft" id="about">
        <div className="container section-title">
          <p>ABOUT</p>
          <h2>个人介绍</h2>
          <span>用克制文字展示背景、亮点与价值主张，避免暴露真实个人隐私。</span>
        </div>
        <div className="container card intro-card">
          <p>这是一个公开演示版个人主页，重点呈现页面结构、视觉风格与信息组织方式。内容采用通用表达，不包含真实个人敏感信息。</p>
          <ul className="meta-list">
            <li><strong>所在地：</strong>远程协作友好</li>
            <li><strong>方向：</strong>前端与内容体验</li>
            <li><strong>状态：</strong>开放交流</li>
          </ul>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="container section-title">
          <p>SKILLS</p>
          <h2>技能展示</h2>
          <span>统一卡片组件呈现能力类别、关键词与熟练度概览。</span>
        </div>
        <div className="container grid three">
          {skills.map((skill) => (
            <article className="card skill-card" key={skill.name}>
              <div>
                <h3>{skill.name}</h3>
                <p>{skill.note}</p>
              </div>
              <div className="meter" aria-label={`${skill.name} 熟练度 ${skill.level}%`}>
                <span style={{ width: `${skill.level}%` }} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-soft" id="projects">
        <div className="container section-title">
          <p>PROJECTS</p>
          <h2>项目经历</h2>
          <span>项目卡片以标题、描述、技术栈和链接入口构成，方便快速浏览。</span>
        </div>
        <div className="container project-list">
          {projects.map((project) => (
            <article className="card project-card" key={project.name}>
              <div>
                <p className="tag">{project.type}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <div className="project-footer">
                <span>{project.stack}</span>
                <a href={project.link} aria-label={`${project.name} 详情入口`}>了解更多 →</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container contact-panel">
          <div>
            <p className="eyebrow">CONTACT</p>
            <h2>联系方式</h2>
            <p>欢迎通过公开联系方式交流页面体验、内容呈现或协作想法。</p>
          </div>
          <div className="contact-links" aria-label="联系方式列表">
            <a href="mailto:email@example.com">email@example.com</a>
            <a href="tel:+8600000000000">+86 000 0000 0000</a>
            <a href="#">社交主页</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">© 2026 个人主页. All rights reserved.</div>
      </footer>
    </main>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem(AUTH_STORAGE_KEY) === 'true');
  const inactivityTimerRef = useRef(null);

  function handleLogout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setIsAuthenticated(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  useEffect(() => {
    if (!isAuthenticated) {
      return undefined;
    }

    const resetInactivityTimer = () => {
      window.clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = window.setTimeout(handleLogout, INACTIVITY_TIMEOUT_MS);
    };
    const activityEvents = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'touchmove'];

    resetInactivityTimer();
    activityEvents.forEach((eventName) => {
      window.addEventListener(eventName, resetInactivityTimer, { passive: true });
    });

    return () => {
      window.clearTimeout(inactivityTimerRef.current);
      activityEvents.forEach((eventName) => {
        window.removeEventListener(eventName, resetInactivityTimer);
      });
    };
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <LoginGate onLogin={() => setIsAuthenticated(true)} />;
  }

  return <Homepage onLogout={handleLogout} />;
}

createRoot(document.getElementById('root')).render(<App />);

