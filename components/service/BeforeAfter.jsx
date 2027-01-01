/** @jsxImportSource @/lib/wording */
"use client";

import { useState } from "react";
import { Icon } from "@/components/Phone";
import { Logo, Pic } from "@/components/service/Pieces";

/** An old and a new website on top of each other. The slider moves the line between them. */
export function BeforeAfter() {
  const [at, setAt] = useState(50);
  return (
    <div className="sv-slide" style={{ "--at": `${at}%` }}>
      <p className="sv-bar">
        <i />
        <i />
        <i />
        yourcompany.com
      </p>
      <div className="both">
        <div className="new1">
          <p className="nav2">
            <Logo />
            <strong>Your Company</strong>
            <span>Services</span>
            <span>Reviews</span>
            <b>
              <Icon n="phone" s={16} /> (555) 010-0142
            </b>
          </p>
          <div className="hero2">
            <Pic n="house" at="60% 60%" />
            <div>
              <strong>Fixed right. Today.</strong>
              <p>4.9 ★★★★★ from 128 neighbors</p>
              <b>Call now</b>
            </div>
          </div>
        </div>
        <div className="old1" aria-hidden="true">
          <p className="ttl">~ Welcome To Our Website ~</p>
          <p className="lnk">Home | About | History | Gallery | Links | Contact Us</p>
          <div>
            <Pic n="old" at="50% 55%" />
            <p>
              We are a full service plumbing company offering a full range of plumbing services for all of your
              plumbing needs. Our company was founded with a commitment to excellence and customer satisfaction.
              Please click on the links above to learn more about our company and our services. For more
              information please send a fax.
            </p>
          </div>
          <p className="cnt">This page is best viewed on a computer</p>
        </div>
        <i className="bar3" aria-hidden="true">
          <Icon n="back" s={18} />
          <Icon n="next" s={18} />
        </i>
        <input
          type="range"
          min="2"
          max="98"
          value={at}
          onChange={(event) => setAt(Number(event.target.value))}
          aria-label="Move between the old and the new website"
        />
      </div>
    </div>
  );
}
