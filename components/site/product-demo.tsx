import { BrandMark } from "@/components/site/brand-mark";

export function ProductDemo({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`demo-stage ${large ? "demo-stage-large" : ""}`}
      role="img"
      aria-label="Animated illustration of the Veltrith Chrome extension highlighting one social post and offering comment, like, or skip decisions."
    >
      <div className="demo-browser" aria-hidden="true">
        <div className="demo-browser-bar">
          <span className="demo-browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="demo-browser-url">social feed</span>
          <span className="demo-browser-chip">Veltrith on</span>
        </div>
        <div className="demo-browser-body">
          <div className="demo-row">
            <span className="demo-avatar" />
            <span className="demo-lines">
              <i />
              <i />
            </span>
          </div>
          <div className="demo-row">
            <span className="demo-avatar" />
            <span className="demo-lines">
              <i />
              <i />
            </span>
          </div>
          <div className="demo-row demo-row-active">
            <span className="demo-avatar demo-avatar-active" />
            <span className="demo-lines">
              <i />
              <i />
              <i />
            </span>
            <span className="demo-row-scan" />
          </div>
          <div className="demo-row">
            <span className="demo-avatar" />
            <span className="demo-lines">
              <i />
              <i />
            </span>
          </div>
        </div>
      </div>

      <div className="demo-popup" aria-hidden="true">
        <div className="demo-popup-head">
          <span className="demo-popup-mark"><BrandMark title="Veltrith" /></span>
          <span className="demo-popup-name">Veltrith</span>
          <span className="demo-popup-live">signal</span>
        </div>
        <p className="demo-popup-kicker">One reply ready</p>
        <p className="demo-popup-title">This post is worth a second look.</p>
        <div className="demo-decisions">
          <span className="demo-decision demo-decision-comment">Comment</span>
          <span className="demo-decision demo-decision-like">Like</span>
          <span className="demo-decision demo-decision-skip">Skip</span>
        </div>
        <div className="demo-popup-foot">
          <span>Auto · limits on</span>
          <span>Review ready</span>
        </div>
      </div>

      <p className="demo-caption" aria-hidden="true">
        Animated illustration · not a live feed
      </p>
    </div>
  );
}
