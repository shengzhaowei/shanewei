import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './Nav';
import { EditorialHome, BlogPost } from './Editorial';
import { PostContextMemory } from './PostContextMemory';
import { PostAgentEvaluation } from './posts/PostAgentEvaluation';
import { PostClaudeSubagents } from './posts/PostClaudeSubagents';
import { PostErpAgent } from './posts/PostErpAgent';
import { PostMiniAgent } from './posts/PostMiniAgent';
import { PostMultiAgent } from './posts/PostMultiAgent';
import { PostAgentMemory } from './posts/PostAgentMemory';
import { PostLangchainMemory } from './posts/PostLangchainMemory';
import { PostBgeMilvusMemory } from './posts/PostBgeMilvusMemory';
import { PostCraftsailRadar } from './posts/PostCraftsailRadar';
import { PostSeoToGeo } from './posts/PostSeoToGeo';
import { PostEnterpriseAgentPermissions } from './posts/PostEnterpriseAgentPermissions';
import { PostLearnAgentAi } from './posts/PostLearnAgentAi';
import { PostCanvasphere } from './posts/PostCanvasphere';
import { PostMcpSecurity } from './posts/PostMcpSecurity';
import { PostFiveHarnesses } from './posts/PostFiveHarnesses';
import { PostKbCleaning } from './posts/PostKbCleaning';
import { PostCitableAnswers } from './posts/PostCitableAnswers';
import { PostGeoPlaybook } from './posts/PostGeoPlaybook';
import { ClaudeCodeBookHome, ClaudeCodeBookChapter } from './books/ClaudeCodeBook';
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
