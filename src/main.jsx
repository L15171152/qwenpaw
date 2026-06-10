import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const skills = [
  { name: '占位技能 A', level: 85, note: '可替换为真实技能说明、工具链或专业领域。' },
  { name: '占位技能 B', level: 76, note: '可替换为框架经验、项目方法或工程实践。' },
  { name: '占位技能 C', level: 68, note: '可替换为沟通协作、设计思维或业务理解。' }
];

const projects = [
  {
    name: '占位项目一',
    type: '项目类型占位符',
    description: '这里填写项目目标、个人职责和最终成果的简短说明，保持重点突出。',
    stack: '技术栈占位 / 工具占位',
    link: '#'
  },
  {
    name: '占位项目二',
    type: '项目类型占位符',
    description: '这里填写项目背景、关键挑战和可量化结果的占位内容，方便访问者快速理解。',
    stack: '技术栈占位 / 平台占位',
    link: '#'
  }
];

function App() {
  return (
    <main id="top">
      <header className="site-header">
        <nav className="nav container" aria-label="主导航">
          <a className="brand" href="#top">姓名占位符</a>
          <div className="nav-links">
            <a href="#about">个人介绍</a>
            <a href="#skills">技能展示</a>
            <a href="#projects">项目经历</a>
            <a href="#contact">联系方式</a>
          </div>
        </nav>
      </header>

      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Personal Homepage</p>
            <h1>你好，我是<span>姓名占位符</span></h1>
            <p className="lead">这里是一段简洁的个人简介占位文案，用于概括职业方向、核心优势与当前关注领域。</p>
            <div className="actions" aria-label="主要行动入口">
              <a className="button primary" href="#projects">查看项目</a>
              <a className="button secondary" href="#contact">联系我</a>
            </div>
          </div>

          <aside className="hero-card" aria-label="个人摘要">
            <div className="avatar" aria-hidden="true">头像</div>
            <dl className="summary-list">
              <div><dt>定位</dt><dd>职业方向占位符</dd></div>
              <div><dt>城市</dt><dd>城市占位符</dd></div>
              <div><dt>状态</dt><dd>开放合作占位符</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section section-soft" id="about">
        <div className="container section-title">
          <p>ABOUT</p>
          <h2>个人介绍</h2>
          <span>用克制文字展示背景、亮点与价值主张，当前全部使用占位符内容。</span>
        </div>
        <div className="container card intro-card">
          <p>这是一段个人介绍占位内容。可在这里描述教育背景、工作经历、兴趣方向、代表性成果或个人价值观。当前版本不包含任何真实个人敏感信息。</p>
          <ul className="meta-list">
            <li><strong>所在地：</strong>城市占位符</li>
            <li><strong>方向：</strong>职业方向占位符</li>
            <li><strong>状态：</strong>当前状态占位符</li>
          </ul>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="container section-title">
          <p>SKILLS</p>
          <h2>技能展示</h2>
          <span>统一卡片组件呈现技能类别、关键词与熟练度占位信息。</span>
        </div>
        <div className="container grid three">
          {skills.map((skill) => (
            <article className="card skill-card" key={skill.name}>
              <div>
                <h3>{skill.name}</h3>
                <p>{skill.note}</p>
              </div>
              <div className="meter" aria-label={`${skill.name} 熟练度占位 ${skill.level}%`}>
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
                <a href={project.link} aria-label={`${project.name} 链接占位`}>项目链接占位 →</a>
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
            <p>欢迎通过以下占位渠道联系，正式上线前请替换为真实可公开信息。</p>
          </div>
          <div className="contact-links" aria-label="联系方式列表">
            <a href="mailto:email@example.com">email@example.com</a>
            <a href="tel:+8600000000000">+86 000 0000 0000</a>
            <a href="#">社交链接占位符</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">© 2026 姓名占位符. All rights reserved.</div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
