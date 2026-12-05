"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import SplitText from "@/components/SplitText";
import { Logo } from "@/components/site/logo";
import { usePrefersReducedMotion } from "@/components/site/motion";
import { extensionInstallUrl } from "@/lib/site";

type Platform = "li" | "x";
type Phase = "idle" | "reading" | "ready" | "posted";

const replies: Record<Platform, string> = {
  li: "Congrats on the growth, Priya! Hiring for how people learn is a smart lens. How do you test for it in interviews?",
  x: "Shipping in public like this is underrated. What one decision saved you the most time this month?",
};

const contexts: Record<Platform, string> = {
  li: "Priya Nair · team growth post",
  x: "@rohanbuilds · build in public post",
};

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function MarketingHero() {
  const reduce = usePrefersReducedMotion();
  const [platform, setPlatform] = useState<Platform>("li");
  const [phase, setPhase] = useState<Phase>("idle");
  const [reply, setReply] = useState("");
  const [comment, setComment] = useState("");
  const [typing, setTyping] = useState(false);

  const screenRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const extRef = useRef<HTMLDivElement>(null);
  const insertRef = useRef<HTMLDivElement>(null);
  const liInputRef = useRef<HTMLDivElement>(null);
  const liSendRef = useRef<HTMLDivElement>(null);
  const xInputRef = useRef<HTMLDivElement>(null);
  const xSendRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef(1);
  const typeStateRef = useRef({ chars: 0 });

  useEffect(() => {
    const screen = screenRef.current;
    const stage = stageRef.current;
    if (!screen || !stage) return;

    const fit = () => {
      const scale = screen.clientWidth / 800;
      scaleRef.current = scale;
      stage.style.transform = `scale(${scale})`;
    };

    const observer = new ResizeObserver(fit);
    observer.observe(screen);
    fit();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduce) return;

    let cancelled = false;
    const cursor = cursorRef.current;
    const typeState = typeStateRef.current;

    const moveTo = (node: HTMLElement | null, dx = 0.5, dy = 0.5) => {
      const stage = stageRef.current;
      if (!cursor || !stage || !node) return;
      const target = node.getBoundingClientRect();
      const origin = stage.getBoundingClientRect();
      const x = (target.left - origin.left + target.width * dx) / scaleRef.current;
      const y = (target.top - origin.top + target.height * dy) / scaleRef.current;
      cursor.style.transform = `translate(${x}px, ${y}px)`;
    };

    const tap = async () => {
      if (!cursor) return;
      cursor.classList.add("tap");
      await wait(160);
      cursor.classList.remove("tap");
      await wait(120);
    };

    const typeInto = (text: string) => {
      typeState.chars = 0;
      setComment("");
      setTyping(true);
      gsap.to(typeState, {
        chars: text.length,
        duration: Math.max(1, text.length * 0.024),
        ease: "none",
        onUpdate: () => setComment(text.slice(0, Math.floor(typeState.chars))),
        onComplete: () => {
          setComment(text);
          setTyping(false);
        },
      });
    };

    const play = async (key: Platform) => {
      if (cancelled) return;
      setPlatform(key);
      setReply("");
      setComment("");
      setPhase("idle");
      setTyping(false);
      await wait(900);
      if (cancelled) return;

      moveTo(extRef.current);
      await tap();
      setPhase("reading");
      await wait(1500);
      if (cancelled) return;

      setReply(replies[key]);
      setPhase("ready");
      await wait(1700);
      if (cancelled) return;

      moveTo(insertRef.current);
      await tap();
      setPhase("idle");
      await wait(450);
      if (cancelled) return;

      const input = key === "li" ? liInputRef.current : xInputRef.current;
      const send = key === "li" ? liSendRef.current : xSendRef.current;
      moveTo(input, 0.3, 0.5);
      await tap();
      typeInto(replies[key]);
      await wait(Math.max(1, replies[key].length * 0.024) * 1000 + 250);
      if (cancelled) return;

      moveTo(send);
      await tap();
      setComment("");
      setPhase("posted");
      await wait(2800);
      if (cancelled) return;

      setPhase("idle");
      await wait(600);
    };

    const loop = async () => {
      while (!cancelled) {
        await play("li");
        if (cancelled) return;
        await play("x");
      }
    };

    void loop();
    return () => {
      cancelled = true;
      gsap.killTweensOf(typeState);
    };
  }, [reduce]);

  const activePlatform = reduce ? "li" : platform;
  const activePhase = reduce ? "ready" : phase;
  const activeReply = reduce ? replies.li : reply;
  const activeComment = reduce ? "" : comment;
  const activeTyping = reduce ? false : typing;
  const extActive = activePhase === "reading" || activePhase === "ready";
  const popupOpen = extActive;
  const toastOpen = activePhase === "posted";

  return (
    <section className="marketing-hero" aria-labelledby="hero-title">
      <div className="hero">
        <div>
          <p className="site-kicker">Chrome extension for LinkedIn and X</p>
          <h1 id="hero-title">
            <SplitText
              tag="span"
              text="Replies that sound like you."
              splitType="words"
              effect="rise"
              trigger="view"
              duration={0.75}
              staggerFrom="start"
            />
          </h1>
          <p className="lede">
            Veltrith scans visible posts on LinkedIn and X, sends the post text through a local helper to a hosted model, and stages a reply you can review, edit and send. Auto mode can post when enabled.
          </p>
          <div className="row">
            <Link href={extensionInstallUrl} className="cta">
              Add to Chrome
            </Link>
            <Link href="/how-it-works" className="cta alt">
              See how it works
            </Link>
          </div>
        </div>

        <div className="laptop" data-feed-laptop="true" aria-label="A laptop showing Veltrith drafting replies on LinkedIn and X">
          <div className="lid">
            <div className="screen" ref={screenRef} data-feed-platform={activePlatform}>
              <div className="stage" ref={stageRef} aria-hidden="true">
                <div className="bar">
                  <div className="tabs">
                    <span className={`tab ${activePlatform === "li" ? "on" : ""}`}>in LinkedIn</span>
                    <span className={`tab ${activePlatform === "x" ? "on" : ""}`}>X Home</span>
                  </div>
                  <div className="url">{activePlatform === "li" ? "linkedin.com/feed" : "x.com/home"}</div>
                  <div className={`ext ${extActive ? "on" : ""}`} ref={extRef}>
                    <Logo variant="mark" fixed size={18} />
                  </div>
                </div>

                <div className={`view li ${activePlatform === "li" ? "on" : ""}`}>
                  <div className="top">
                    <div className="lgo">in</div>
                    <div className="srch" />
                  </div>
                  <div className="col side-left">
                    <div className="sk sk-60" />
                    <div className="sk" />
                    <div className="sk sk-80" />
                  </div>
                  <div className="col side-right">
                    <div className="sk sk-50" />
                    <div className="sk" />
                    <div className="sk" />
                    <div className="sk sk-70" />
                  </div>
                  <div className="col post">
                    <div className="hd">
                      <div className="av av-pn">PN</div>
                      <div>
                        <div className="nm">Priya Nair</div>
                        <div className="sub">Head of Talent at Northwind · 3h</div>
                      </div>
                    </div>
                    <div className="tx">
                      We just grew the team from 12 to 30 in six months. Biggest lesson: hire for how people learn, not what they already know.
                    </div>
                    <div className="act">
                      <span>👍 Like</span>
                      <span>💬 Comment</span>
                      <span>↻ Repost</span>
                      <span>➤ Send</span>
                    </div>
                    <div className="cmt">
                      <div className="av av-am av-sm">AM</div>
                      <div
                        className={`fld ${activeTyping && activePlatform === "li" ? "typing" : ""}`}
                        data-ph="Add a comment…"
                        ref={liInputRef}
                      >
                        {activeComment}
                      </div>
                      <div className="snd" ref={liSendRef}>Post</div>
                    </div>
                    {activePhase === "posted" && activePlatform === "li" ? (
                      <div className="posted">
                        <div className="av av-am av-sm">AM</div>
                        <div className="bub">
                          <b>Alex Morgan</b> · You
                          <br />
                          {activeReply}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className={`view x ${activePlatform === "x" ? "on" : ""}`}>
                  <div className="rail">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="mid">
                    <div className="xt">
                      <span>For you</span>
                      <span className="sub">Following</span>
                    </div>
                    <div className="xp">
                      <div className="hd top">
                        <div className="av av-x">RM</div>
                        <div>
                          <div className="nm">
                            Rohan Mehta <span className="verified">✔</span> <span className="sub handle">@rohanbuilds · 2h</span>
                          </div>
                          <div className="tx x-tx">
                            Day 30 of building in public. 400 users, 3 paying, 1 very honest feedback email. Shipping the fix tonight.
                          </div>
                          <div className="act">
                            <span>💬 24</span>
                            <span>↻ 61</span>
                            <span>♡ 1.2K</span>
                            <span>📊 48K</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="xp">
                      <div className="hd top">
                        <div className="av av-am av-sm">AM</div>
                        <div
                          className={`fld x-fld ${activeTyping && activePlatform === "x" ? "typing" : ""}`}
                          data-ph="Post your reply"
                          ref={xInputRef}
                        >
                          {activeComment}
                        </div>
                        <div className="xsnd" ref={xSendRef}>Reply</div>
                      </div>
                    </div>
                    <div className="xp xp-filler">
                      <div className="hd top">
                        <div className="av av-x av-sm">JK</div>
                        <div className="xs xs-50" />
                      </div>
                      <div className="xs" />
                      <div className="xs xs-70" />
                      <div className="act">
                        <span>💬 12</span>
                        <span>↻ 8</span>
                        <span>♡ 240</span>
                      </div>
                    </div>
                    <div className="xp xp-filler">
                      <div className="hd top">
                        <div className="av av-am av-sm">SL</div>
                        <div className="xs xs-70" />
                      </div>
                      <div className="xs" />
                      <div className="xs xs-50" />
                      <div className="act">
                        <span>💬 6</span>
                        <span>↻ 3</span>
                        <span>♡ 118</span>
                      </div>
                    </div>
                    {activePhase === "posted" && activePlatform === "x" ? (
                      <div className="xp x-posted">
                        <div className="av av-am av-sm">AM</div>
                        <div>
                          <div className="nm">
                            Alex Morgan <span className="sub handle">@alexm · now</span>
                          </div>
                          <div className="tx x-reply-tx">{activeReply}</div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                  <div className="rt">
                    <div className="sp" />
                    <div className="tr">
                      <div className="xs xs-50" />
                      <div className="xs" />
                      <div className="xs xs-70" />
                      <div className="xs" />
                    </div>
                  </div>
                </div>

                <div className={`pop ${popupOpen ? "open" : ""} ${activePhase === "ready" ? "ready" : ""}`} data-feed-popup="true">
                  <div className="ph">
                    <b><Logo variant="mark" fixed size={18} /></b>
                    Veltrith
                    <small>{activePhase === "ready" ? "Draft ready" : "Reading post…"}</small>
                  </div>
                  <div className="ctx">{contexts[activePlatform]}</div>
                  <div className="chips">
                    <span className="on">Warm</span>
                    <span>Sharp</span>
                    <span>Short</span>
                  </div>
                  <div className={`rep ${activePhase === "reading" ? "shim" : ""}`}>
                    {activePhase === "reading" ? (
                      <>
                        <span />
                        <span />
                        <span className="xs-70" />
                      </>
                    ) : (
                      activeReply
                    )}
                  </div>
                  <div className="btn" ref={insertRef}>Insert reply</div>
                </div>

                <div className={`toast ${toastOpen ? "on" : ""}`}>Reply inserted. You’re back to work.</div>
                <div className="cur" ref={cursorRef} style={{ transform: "translate(520px, 300px)" }}>
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <path d="M3 2l12 8-5.2 1.2L7 16z" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="base" />
        </div>
      </div>
    </section>
  );
}
