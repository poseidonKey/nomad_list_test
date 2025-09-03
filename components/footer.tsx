"use client"

import { Github, Globe, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-br from-blue-700/40 via-indigo-800/40 to-blue-950/50 text-foreground">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_50%_at_50%_100%,rgba(59,130,246,0.25)_0%,transparent_60%)]" />
      <div className="container mx-auto px-4 py-14 relative">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-sm">
            <h3 className="text-2xl font-semibold tracking-tight">Nomad List</h3>
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
              디지털 노마드에게 꼭 필요한 도시 데이터와 생활 인사이트를 제공합니다.
              비용, 인터넷 속도, 안전, 커뮤니티 등 핵심 지표로 비교해 보세요.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 flex-1">
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">상품</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a className="hover:text-foreground transition-colors" href="#cities-section">도시 탐색</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">비교 차트</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">즐겨찾기</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">가격 플랜</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">리소스</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a className="hover:text-foreground transition-colors" href="#">가이드</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">블로그</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">릴리스 노트</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">도움말 센터</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">커뮤니티</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a className="hover:text-foreground transition-colors" href="#">포럼</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">도시 모임</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">기여하기</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">피드백</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">회사</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a className="hover:text-foreground transition-colors" href="#">소개</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">채용</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">문의</a></li>
                <li><a className="hover:text-foreground transition-colors" href="#">미디어 키트</a></li>
              </ul>
            </div>
          </div>

        <div className="mt-12 flex items-center gap-6">
            <span className="text-sm text-muted-foreground">우리를 팔로우하세요</span>
            <div className="flex items-center gap-4">
              <a aria-label="Twitter" href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter className="h-5 w-5" /></a>
              <a aria-label="GitHub" href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Github className="h-5 w-5" /></a>
              <a aria-label="Website" href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Globe className="h-5 w-5" /></a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Nomad List. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">이용약관</a>
            <span aria-hidden>·</span>
            <a href="#" className="hover:text-foreground transition-colors">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
