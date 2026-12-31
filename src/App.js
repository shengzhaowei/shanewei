import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './Nav';
import { EditorialHome, BlogPost } from './Editorial';
// Agent 核心与生产落地
import { PostAgentEvaluation } from './posts/agent/PostAgentEvaluation';
import { PostClaudeSubagents } from './posts/agent/PostClaudeSubagents';
import { PostErpAgent } from './posts/agent/PostErpAgent';
import { PostMiniAgent } from './posts/agent/PostMiniAgent';
import { PostMultiAgent } from './posts/agent/PostMultiAgent';
import { PostEnterpriseAgentPermissions } from './posts/agent/PostEnterpriseAgentPermissions';
import { PostMcpSecurity } from './posts/agent/PostMcpSecurity';
// 记忆、RAG 与企业知识库
import { PostContextMemory } from './posts/memory-rag/PostContextMemory';
import { PostAgentMemory } from './posts/memory-rag/PostAgentMemory';
import { PostLangchainMemory } from './posts/memory-rag/PostLangchainMemory';
import { PostBgeMilvusMemory } from './posts/memory-rag/PostBgeMilvusMemory';
import { PostKbCleaning } from './posts/memory-rag/PostKbCleaning';
import { PostCitableAnswers } from './posts/memory-rag/PostCitableAnswers';
// AI Infra 与 Harness 拆解
import { PostLearnAgentAi } from './posts/harness-infra/PostLearnAgentAi';
import { PostFiveHarnesses } from './posts/harness-infra/PostFiveHarnesses';
// SEO / GEO、AIGC 与产品复盘
import { PostCraftsailRadar } from './posts/geo-product/PostCraftsailRadar';
import { PostSeoToGeo } from './posts/geo-product/PostSeoToGeo';
import { PostCanvasphere } from './posts/geo-product/PostCanvasphere';
import { PostGeoPlaybook } from './posts/geo-product/PostGeoPlaybook';
// 电子书与 CraftSail 出海运营手册
import { ClaudeCodeBookHome, ClaudeCodeBookChapter } from './books/ClaudeCodeBook';
import { CraftsailBookHome, CraftsailBookArticle } from './craftsail-book/CraftsailBookPage';
import SpotifyRec from './Projects/SpotifyRec';
import Projecttwo from './Projects/MangaProjects';
import Interests from './More/interests';

function App() {
  return (
    <div className="w-full h-full bg-[#fffaf0] cursor lg:cursor">
      <Navigation />
      <Routes>
        <Route path="/" element={<EditorialHome />} />
        <Route path="/posts/personal-website-as-long-term-project" element={<BlogPost />} />
        <Route path="/posts/context-window-as-cache" element={<PostContextMemory />} />
        <Route path="/posts/agent-evaluation-with-fixed-evidence" element={<PostAgentEvaluation />} />
        <Route path="/posts/claude-code-subagents-code-reviewer" element={<PostClaudeSubagents />} />
        <Route path="/posts/erp-agent-chatbi" element={<PostErpAgent />} />
        <Route path="/posts/mini-agent-100-lines" element={<PostMiniAgent />} />
        <Route path="/posts/multi-agent-guide" element={<PostMultiAgent />} />
        <Route path="/posts/agent-memory-implementation" element={<PostAgentMemory />} />
        <Route path="/posts/langchain-long-short-term-memory" element={<PostLangchainMemory />} />
        <Route path="/posts/bge-m3-milvus-long-term-memory" element={<PostBgeMilvusMemory />} />
        <Route path="/posts/craftsail-radar-breakout-posts" element={<PostCraftsailRadar />} />
        <Route path="/posts/seo-to-geo-cited-by-ai" element={<PostSeoToGeo />} />
        <Route path="/posts/enterprise-agent-permissions" element={<PostEnterpriseAgentPermissions />} />
        <Route path="/posts/learnagentai-dsh-harness" element={<PostLearnAgentAi />} />
        <Route path="/posts/canvasphere-canvas-retrospective" element={<PostCanvasphere />} />
        <Route path="/posts/mcp-tool-security" element={<PostMcpSecurity />} />
        <Route path="/posts/five-harness-comparison" element={<PostFiveHarnesses />} />
        <Route path="/posts/enterprise-kb-document-cleaning" element={<PostKbCleaning />} />
        <Route path="/posts/citable-knowledge-answers" element={<PostCitableAnswers />} />
        <Route path="/posts/personal-site-geo-playbook" element={<PostGeoPlaybook />} />
        <Route path="/craftsail-book" element={<CraftsailBookHome />} />
        <Route path="/craftsail-book/:category/:slug" element={<CraftsailBookArticle />} />
        <Route path="/books/claude-code" element={<ClaudeCodeBookHome />} />
        <Route path="/books/claude-code/:chapterId" element={<ClaudeCodeBookChapter />} />
        {/* 旧文章地址改电子书后留一个跳转，之前给过的链接不会白屏 */}
        <Route path="/posts/claude-code-source-book" element={<Navigate to="/books/claude-code" replace />} />
        <Route path="/spotifyrecs" element={<SpotifyRec />} />
        <Route path="/mangaproject" element={<Projecttwo />} />
        <Route path="/interests" element={<Interests />} />
      </Routes>
    </div>
  );
}

export default App;
