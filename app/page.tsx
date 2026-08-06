"use client";

import { useMemo, useState } from "react";

const sections = [
  { title: "快速开始", items: ["欢迎使用", "如何查找教程", "如何下载资料"] },
  { title: "OpenClaw 教程", items: ["安装与启动", "飞书机器人配置", "常见故障排查"] },
  { title: "Codex 教程", items: ["桌面版安装", "项目与工作区", "常用操作"] },
  { title: "Claude Code 教程", items: ["安装配置", "接入第三方模型", "常见问题"] },
  { title: "模型与接口配置", items: ["模型选择说明", "API 地址配置", "额度与用量"] },
  { title: "文件与相关资料", items: ["软件下载", "模板文件", "其他附件"] },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("欢迎使用");
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return sections;
    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          `${section.title} ${item}`.toLowerCase().includes(keyword),
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [query]);

  const selectArticle = (item: string) => {
    setActive(item);
    setMenuOpen(false);
  };

  return (
    <main className={dark ? "site dark" : "site"}>
      <header className="topbar">
        <button className="menuButton" onClick={() => setMenuOpen(!menuOpen)} aria-label="打开目录">☰</button>
        <a className="brand" href="#top" aria-label="公司内部教程资料首页">
          <span className="brandMark">圆</span>
          <span>公司内部教程资料</span>
        </a>
        <div className="headerActions">
          <span className="statusDot" />
          <span className="statusText">持续更新</span>
          <button className="themeButton" onClick={() => setDark(!dark)} aria-label="切换深色模式">
            {dark ? "☀" : "☾"}
          </button>
        </div>
      </header>

      <div className="pageShell" id="top">
        <aside className={menuOpen ? "sidebar open" : "sidebar"}>
          <div className="searchBox">
            <span>⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索教程" aria-label="搜索教程" />
            <kbd>Ctrl K</kbd>
          </div>
          <nav aria-label="教程目录">
            {filtered.map((section) => (
              <section className="navSection" key={section.title}>
                <h2>{section.title}</h2>
                {section.items.map((item) => (
                  <button key={item} className={active === item ? "navItem active" : "navItem"} onClick={() => selectArticle(item)}>
                    {item}
                  </button>
                ))}
              </section>
            ))}
            {filtered.length === 0 && <p className="emptySearch">没有找到相关教程</p>}
          </nav>
          <div className="sidebarFooter">内部资料 · 请勿外传</div>
        </aside>

        <article className="content">
          <div className="breadcrumb">教程中心 <span>/</span> {active}</div>
          <div className="eyebrow">YUANYUANWU KNOWLEDGE BASE</div>
          <h1>{active}</h1>
          <p className="lead">这里是公司教程、操作指南与相关资料的统一查阅入口。内容会持续整理更新，员工可直接阅读、搜索和复制。</p>

          <div className="notice">
            <span className="noticeIcon">i</span>
            <div><strong>当前为网站第一版</strong><p>目录结构已经准备好，后续可以通过 GitHub 网页逐步添加教程、图片和附件。</p></div>
          </div>

          <h2 className="sectionTitle">开始使用</h2>
          <div className="cards">
            <button className="card" onClick={() => selectArticle("如何查找教程")}>
              <span className="cardIcon purple">⌕</span>
              <span><strong>查找教程</strong><small>使用左侧目录或搜索框快速定位内容</small></span>
              <b>→</b>
            </button>
            <button className="card" onClick={() => selectArticle("如何下载资料")}>
              <span className="cardIcon orange">↓</span>
              <span><strong>下载资料</strong><small>查看和下载文档、软件与模板文件</small></span>
              <b>→</b>
            </button>
          </div>

          <h2 className="sectionTitle">内容分类</h2>
          <div className="categoryGrid">
            {sections.slice(1).map((section, index) => (
              <button key={section.title} onClick={() => selectArticle(section.items[0])}>
                <span className={`number n${index + 1}`}>0{index + 1}</span>
                <strong>{section.title}</strong>
                <small>{section.items.length} 篇内容等待整理</small>
              </button>
            ))}
          </div>

          <footer className="contentFooter">
            <span>最后更新：2026 年 8 月</span>
            <span>如内容有误，请联系资料管理员</span>
          </footer>
        </article>
      </div>
      {menuOpen && <button className="backdrop" onClick={() => setMenuOpen(false)} aria-label="关闭目录" />}
    </main>
  );
}
