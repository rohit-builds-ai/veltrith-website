import {
  BarChart3,
  Bell,
  Bookmark,
  BriefcaseBusiness,
  CalendarDays,
  Heart,
  Home,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  MessageSquare,
  MoreHorizontal,
  Repeat2,
  Search,
  Send,
  Share2,
  Smile,
  ThumbsUp,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/site/brand-mark";

type LaptopFrameProps = {
  url: string;
  children: ReactNode;
};

export function LaptopFrame({ url, children }: LaptopFrameProps) {
  return (
    <div className="laptop-frame" aria-hidden="true" data-feed-laptop="true">
      <div className="laptop-frame-top">
        <span className="laptop-camera" />
      </div>
      <div className="laptop-screen">
        <div className="browser-chrome">
          <span className="browser-dots">
            <i className="browser-dot" />
            <i className="browser-dot" />
            <i className="browser-dot" />
          </span>
          <span className="browser-address">{url}</span>
        </div>
        <div className="feed-viewport">{children}</div>
      </div>
    </div>
  );
}

export function VeltrithPopup({
  title = "Signal detected",
  quote = "A specific question, not a broadcast. Worth a thoughtful reply.",
  active = "Comment",
}: {
  title?: string;
  quote?: string;
  active?: string;
}) {
  return (
    <div className="feed-popup-layer" aria-hidden="true" data-feed-popup="true">
      <div className="veltrith-popup">
        <div className="vp-head">
          <span className="vp-logo"><BrandMark title="Veltrith" /></span>
          <span className="vp-name">Veltrith</span>
        </div>
        <p className="vp-kicker">Reading the room</p>
        <p className="vp-title">{title}</p>
        <div className="vp-quote">{quote}</div>
        <div className="vp-choices">
          {["Comment", "Like", "Skip"].map((choice) => (
            <span
              className={`vp-choice${choice === active ? " vp-choice-active" : ""}`}
              key={choice}
            >
              {choice}
            </span>
          ))}
        </div>
        <div className="vp-limits">
          <span>1 reply today</span>
          <span>4h quiet window</span>
        </div>
      </div>
    </div>
  );
}

export function LinkedInFeed() {
  return (
    <div className="li-app">
      <div className="li-topbar">
        <span className="li-logo">in</span>
        <span className="li-search">
          <Search size={12} /> Search
        </span>
        <span className="li-top-icons">
          <i className="li-top-icon">
            <Home size={14} />
          </i>
          <i className="li-top-icon">
            <Users size={14} />
          </i>
          <i className="li-top-icon">
            <BriefcaseBusiness size={14} />
          </i>
          <i className="li-top-icon">
            <Bell size={14} />
          </i>
          <i className="li-avatar-button" />
        </span>
      </div>
      <div className="li-layout">
        <aside className="li-left">
          <div className="li-panel">
            <div className="li-banner" />
            <div className="li-panel-body">
              <div className="li-panel-strong">Alex Morgan</div>
              <div className="li-panel-muted">Product designer · Intentional UI</div>
              <div className="li-stat-row">
                <span>Profile viewers</span>
                <strong>128</strong>
              </div>
              <div className="li-stat-row">
                <span>Post impressions</span>
                <strong>1,204</strong>
              </div>
            </div>
          </div>
          <div className="li-panel li-card-pad">
            <div className="li-panel-strong">Recent</div>
            <div className="li-panel-muted">Design systems group</div>
            <div className="li-panel-muted">Quiet UI research</div>
          </div>
        </aside>
        <main className="li-main">
          <div className="li-composer">
            <div className="li-composer-top">
              <i className="li-avatar li-avatar-blue" />
              <span className="li-composer-input">Start a post</span>
            </div>
            <div className="li-composer-actions">
              <span className="li-action-item">
                <ImageIcon size={12} /> Media
              </span>
              <span className="li-action-item">
                <CalendarDays size={12} /> Event
              </span>
              <span className="li-action-item">
                <Smile size={12} /> Write article
              </span>
            </div>
          </div>
          <div className="li-tabs">
            <span className="li-tab-active">Sort by: Top</span>
            <span>Following</span>
          </div>
          <article className="li-post li-post-highlight">
            <div className="li-context">
              <span className="li-reaction-dots">
                <i />
                <i />
                <i />
              </span>
              Maya Chen commented on this
            </div>
            <div className="li-post-head">
              <i className="li-avatar li-avatar-blue" />
              <span className="li-author">
                <span className="li-name">Maya Chen</span>
                <span className="li-headline">
                  Head of Product at Northstar · 2nd
                </span>
                <span className="li-meta">4h · Edited</span>
              </span>
              <MoreHorizontal size={13} />
            </div>
            <p className="li-body">
              The best product conversations I have here aren&apos;t broadcasts.
              They&apos;re specific replies that move the thread forward. Here&apos;s
              the checklist we use before adding a comment:
            </p>
            <div className="li-stats">
              <span className="li-reactions">
                <span className="li-reaction-dots">
                  <i />
                  <i />
                  <i />
                </span>
                128
              </span>
              <span>24 comments · 6 reposts</span>
            </div>
            <div className="li-actions">
              <span className="li-action li-action-active">
                <ThumbsUp size={12} /> Like
              </span>
              <span className="li-action">
                <MessageSquare size={12} /> Comment
              </span>
              <span className="li-action">
                <Repeat2 size={12} /> Repost
              </span>
              <span className="li-action">
                <Send size={12} /> Send
              </span>
            </div>
          </article>
          <article className="li-post">
            <div className="li-post-head">
              <i className="li-avatar" />
              <span className="li-author">
                <span className="li-name">Design Systems Weekly</span>
                <span className="li-headline">Newsletter · 18K followers</span>
                <span className="li-meta">6h</span>
              </span>
              <MoreHorizontal size={13} />
            </div>
            <p className="li-body">
              A feed should reward attention, not interrupt it. Five patterns for
              calmer product interfaces.
            </p>
          </article>
        </main>
        <aside className="li-right">
          <div className="li-panel li-card-pad">
            <div className="li-panel-strong">Add to your feed</div>
            <div className="li-panel-muted">+ Follow product leaders</div>
            <div className="li-panel-muted">+ Follow design systems</div>
          </div>
          <div className="li-panel li-card-pad">
            <div className="li-panel-strong">Today&apos;s pulse</div>
            <div className="li-panel-muted">Intentional engagement</div>
            <div className="li-card-line" />
            <div className="li-card-line" />
            <div className="li-card-line" />
          </div>
        </aside>
      </div>
    </div>
  );
}

export function XFeed() {
  return (
    <div className="x-app">
      <aside className="x-left">
        <span className="x-logo">𝕏</span>
        <span className="x-nav-item x-tab-active">
          <Home size={15} /> Home
        </span>
        <span className="x-nav-item">
          <Search size={15} /> Explore
        </span>
        <span className="x-nav-item">
          <Bell size={15} /> Notifications
        </span>
        <span className="x-nav-item">
          <MessageSquare size={15} /> Messages
        </span>
        <span className="x-nav-item">
          <SparkIcon /> Grok
        </span>
        <span className="x-nav-item">
          <Bookmark size={15} /> Bookmarks
        </span>
        <span className="x-nav-item">
          <Users size={15} /> Profile
        </span>
        <span className="x-nav-item">
          <MoreHorizontal size={15} /> More
        </span>
        <span className="x-post-button">Post</span>
        <span className="x-account">
          <i className="x-account-avatar" />
          Alex Morgan
          <MoreHorizontal size={12} />
        </span>
      </aside>
      <main className="x-main">
        <div className="x-tabs">
          <span className="x-tab x-tab-active">For you</span>
          <span className="x-tab">Following</span>
        </div>
        <div className="x-compose">
          <i className="x-avatar" />
          <span>
            <span className="x-compose-placeholder">What is happening?!</span>
            <span className="x-compose-tools">
              <ImageIcon size={12} />
              <Smile size={12} />
              <CalendarDays size={12} />
              <MapPin size={12} />
            </span>
          </span>
        </div>
        <article className="x-post x-post-highlight">
          <i className="x-avatar" />
          <span>
            <span className="x-post-head">
              <strong>Maya Chen</strong>
              <span className="x-handle">@maya.builds</span>
              <span className="x-time">· 2h</span>
              <MoreHorizontal size={12} />
            </span>
            <span className="x-text">
              A good comment is a tiny product. It has a point of view, respects
              the reader&apos;s time, and leaves room for a reply.
            </span>
            <span className="x-actions">
              <span className="x-action">
                <MessageCircle size={12} /> 412
              </span>
              <span className="x-action">
                <Repeat2 size={12} /> 2.8K
              </span>
              <span className="x-action x-action-active">
                <Heart size={12} /> 14K
              </span>
              <span className="x-action">
                <BarChart3 size={12} /> 96K
              </span>
              <Bookmark size={12} />
              <Share2 size={12} />
            </span>
          </span>
        </article>
        <article className="x-post">
          <i className="x-account-avatar" />
          <span>
            <span className="x-post-head">
              <strong>Northstar</strong>
              <span className="x-handle">@northstar</span>
              <span className="x-time">· 4h</span>
              <MoreHorizontal size={12} />
            </span>
            <span className="x-text">
              We shipped a quieter onboarding today. Fewer badges, clearer
              choices, and a shorter path to the first useful moment.
            </span>
          </span>
        </article>
      </main>
      <aside className="x-right">
        <span className="x-search">
          <Search size={12} /> Search
        </span>
        <div className="x-trend-card">
          <div className="x-trend-title">What&apos;s happening</div>
          <div className="x-trend">
            <strong>Design · Trending</strong>
            <span>Intentional interfaces</span>
          </div>
          <div className="x-trend">
            <strong>Technology · Trending</strong>
            <span>Chrome extensions</span>
          </div>
          <div className="x-trend">
            <strong>Product · Trending</strong>
            <span>Signal over volume</span>
          </div>
        </div>
        <div className="x-trend-card">
          <div className="x-trend-title">Who to follow</div>
          <div className="x-trend">
            <strong>Maya Chen</strong>
            <span>@maya.builds</span>
          </div>
          <div className="x-trend">
            <strong>Quiet UI</strong>
            <span>@quietui</span>
          </div>
        </div>
      </aside>
    </div>
  );
}

function SparkIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5 14.2 9l6.3 2.2-6.3 2.2L12 19.8 9.8 13.4 3.5 11.2 9.8 9 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkedInLaptop() {
  return (
    <div className="feed-showcase" data-feed-platform="linkedin">
      <LaptopFrame url="linkedin.com/feed">
        <LinkedInFeed />
      </LaptopFrame>
      <VeltrithPopup />
    </div>
  );
}

export function XLaptop() {
  return (
    <div className="feed-showcase" data-feed-platform="x">
      <LaptopFrame url="x.com/home">
        <XFeed />
      </LaptopFrame>
      <VeltrithPopup
        title="Context matched"
        quote="This thread is asking for lived experience. Add one useful detail, then leave."
      />
    </div>
  );
}

export function FeedShowcasePair() {
  return (
    <div className="feed-pair">
      <LinkedInLaptop />
      <XLaptop />
    </div>
  );
}
